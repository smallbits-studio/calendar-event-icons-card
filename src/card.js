import { icons } from './icons.js';
import { DAY_MS, eventsOn, firstDay, firstWeekday, isPast, isRunning, midnight, nextEvent, parseEvent } from './events.js';
import { configForm, readConfig } from './config.js';
import { translator } from './texts.js';
import { STYLES } from './styles.js';

const TYPE = 'calendar-event-icons-card';
const REFRESH_MS = 5 * 60000;
const TICK_MS = 30000;
const BACK_TO_TODAY_MS = 3 * 60000;
const NEXT_WITHIN_MS = 12 * 3600000;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const colored = calendar => `style="--c: ${esc(String(calendar.color).replace(/[;{}]/g, ''))}"`;

class CalendarEventIconsCard extends HTMLElement {
  static getConfigForm() {
    return configForm(translator(document.querySelector('home-assistant')?.hass?.locale?.language || navigator.language));
  }

  static getStubConfig(hass) {
    return { entities: Object.keys(hass.states).filter(id => id.startsWith('calendar.')).slice(0, 3) };
  }

  setConfig(raw) {
    const config = readConfig(raw);
    icons.matchIcon('', { rules: config.rules });   // unknown icon names are reported right away
    this._config = config;
    this._page = 0;
    this._events = null;
    this._failed = [];
    if (!this.shadowRoot) this._build();
    this._shown = null;
    if (this._hass) this._load();
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    const changed = !old || this._config.calendars.some(({ entity }) => old.states[entity]?.last_updated !== hass.states[entity]?.last_updated);
    if (changed) this._load();
    else if (old.locale !== hass.locale || old.themes !== hass.themes) this._render();
  }

  connectedCallback() {
    clearInterval(this._timer);
    this._timer = setInterval(() => this._tick(), TICK_MS);
    if (this._loadedAt) this._tick();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    clearTimeout(this._back);
  }

  getCardSize() { return this._config?.view === 'list' ? 6 : 7; }

  getGridOptions() { return { columns: this._config?.view === 'list' ? 12 : 'full', rows: 'auto', min_columns: 3 }; }

  _build() {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${icons.CSS}${STYLES}</style><ha-card><div class="top"></div><div class="upcoming"></div><div class="days"></div><p class="error" role="status"></p><dialog></dialog></ha-card>`;
    root.querySelector('ha-card').addEventListener('click', e => this._click(e));
  }

  get _language() { return this._hass?.locale?.language || navigator.language; }

  _date(date, options) { return date.toLocaleDateString(this._language, options); }

  get _clock() {
    const format = this._hass?.locale?.time_format;
    const hour12 = { 12: true, 24: false }[format];
    return new Intl.DateTimeFormat(format === 'system' ? undefined : this._language, { hour: 'numeric', minute: '2-digit', ...(hour12 === undefined ? {} : { hour12 }) });
  }

  _time(date) { return this._clock.format(date); }

  /* "9:00 - 10:00 AM"; over midnight the language would add both dates, so each time stands alone there. */
  _span({ start, end }) {
    if (end <= start) return this._time(start);
    return midnight(start).getTime() === midnight(end).getTime() ? this._clock.formatRange(start, end) : `${this._time(start)} – ${this._time(end)}`;
  }

  _first() {
    const { days, start } = this._config;
    return firstDay(new Date(), { days, start, page: this._page, weekday: firstWeekday(this._hass.locale?.first_weekday, this._language) });
  }

  _tick() {
    if (!this._hass || !this._config) return;
    const stale = Date.now() - this._loadedAt > REFRESH_MS || this._loadedDay !== midnight(new Date()).getTime();
    if (stale) this._load();
    else this._render();
  }

  /* An answer that was overtaken by a newer request is dropped. */
  async _load() {
    const run = this._run = (this._run || 0) + 1;
    const { calendars, days } = this._config;
    const from = this._first();
    const query = `?start=${encodeURIComponent(from.toISOString())}&end=${encodeURIComponent(midnight(from, days).toISOString())}`;
    this._loadedAt = Date.now();
    this._loadedDay = midnight(new Date()).getTime();
    const answers = await Promise.allSettled(calendars.map(c => this._hass.callApi('GET', `calendars/${c.entity}${query}`)));
    if (run !== this._run) return;
    this._failed = calendars.filter((_, i) => answers[i].status === 'rejected');
    this._events = answers.flatMap((a, i) => (a.status === 'fulfilled' ? a.value.map(raw => parseEvent(raw, calendars[i])) : []));
    this._render();
  }

  _render() {
    if (!this._events) return;
    const t = translator(this._language), now = new Date(), first = this._first();
    const { days, view } = this._config;
    const part = name => this.shadowRoot.querySelector(name);
    this._lists = Array.from({ length: days }, (_, i) => midnight(first, i)).map(day => ({ day, events: eventsOn(this._events, day) }));
    const shown = this._lists.map((entry, i) => this._day(entry, i, now, t)).join('') || `<p class="free">${t('empty')}</p>`;
    const html = [this._top(first, t), this._upcoming(now, t), shown];
    part('ha-card').classList.toggle('light', this._hass.themes?.darkMode === false);
    part('ha-card').lang = this._language;
    part('.error').textContent = this._failed.length ? t('failed', { names: this._failed.map(c => this._name(c)).join(', ') }) : '';
    if (html.join('') === this._shown) return;   // nothing new: the movements go on without a jump
    this._shown = html.join('');
    part('.days').className = `days ${view === 'list' ? 'list' : 'columns'}`;
    part('.days').style.setProperty('--columns', Math.min(days, 7));
    ['.top', '.upcoming', '.days'].forEach((name, i) => { part(name).innerHTML = html[i]; });
  }

  _name(calendar) { return calendar.name || this._hass.states[calendar.entity]?.attributes.friendly_name || calendar.entity; }

  _icon(event) {
    const { rules, animated } = this._config;
    return icons.iconSvg(icons.matchIcon(event.title, { rules }), { css: false, animated });
  }

  _top(first, t) {
    const { title, days, calendars, show_navigation: arrows, show_legend: legend } = this._config;
    const last = midnight(first, days - 1);
    const month = date => this._date(date, { month: 'long' });
    const months = month(first) === month(last) ? month(first) : `${month(first)} / ${month(last)}`;
    return `<h2>${title ? esc(title) : `${esc(months)} <small>${last.getFullYear()}</small>`}</h2>
      ${arrows ? `<div class="nav"><button data-go="-1" aria-label="${t('earlier')}">‹</button><button data-go="0">${t('today')}</button><button data-go="1" aria-label="${t('later')}">›</button></div>` : ''}
      ${legend ? `<div class="legend">${calendars.map(c => `<span ${colored(c)}><i></i>${esc(this._name(c))}</span>`).join('')}</div>` : ''}`;
  }

  _upcoming(now, t) {
    const event = this._config.show_next && this._page === 0 && nextEvent(this._events, now, NEXT_WITHIN_MS);
    if (!event) return '';
    const minutes = Math.max(1, Math.round((event.start - now) / 60000));
    const until = minutes < 60 ? t('inMinutes', { m: minutes }) : t('inHours', { h: Math.floor(minutes / 60), m: minutes % 60 });
    return `<div class="next" ${colored(event.calendar)}>${this._icon(event)}<div>${t('next')}<br><b>${esc(event.title || t('untitled'))}</b> · ${esc(this._time(event.start))}</div><b>${until}</b></div>`;
  }

  /* The list leaves out days without events, the columns keep them. */
  _day({ day, events }, index, now, t) {
    if (!events.length && this._config.view === 'list') return '';
    const distance = Math.round((day - midnight(now)) / DAY_MS);
    const weekday = esc(this._date(day, { weekday: 'long' }));
    const special = { 0: t('today'), 1: t('tomorrow') }[distance];
    const names = ['day', distance === 0 && 'today', [0, 6].includes(day.getDay()) && 'weekend'].filter(Boolean).join(' ');
    return `<section class="${names}"><div class="date"><b>${day.getDate()}</b><span>${special ? `${special}<small>${weekday}</small>` : weekday}</span></div>
      <div>${events.map((e, i) => this._event(e, day, `${index}.${i}`, now, t)).join('') || `<p class="free">${t('free')}</p>`}</div></section>`;
  }

  _when(event, day, t) {
    if (event.allDay) return t('allDay');
    const next = midnight(day, 1);
    if (event.start < day) return event.end >= next ? t('allDay') : t('until', { time: this._time(event.end) });
    return this._span(event);
  }

  _event(event, day, id, now, t) {
    const running = isRunning(event, now) && midnight(now).getTime() === day.getTime();
    const names = ['event', running && 'running', isPast(event, now) && 'past'].filter(Boolean).join(' ');
    const done = running ? Math.round((now - event.start) / (event.end - event.start) * 100) : 0;
    return `<button class="${names}" data-event="${id}" ${colored(event.calendar)}><div class="row">${this._icon(event)}<span class="time">${esc(this._when(event, day, t))}</span></div>
      <div class="name">${esc(event.title || t('untitled'))}</div>${running ? `<div class="bar"><i style="width: ${done}%"></i></div>` : ''}</button>`;
  }

  _click(e) {
    const dialog = this.shadowRoot.querySelector('dialog');
    if (e.target === dialog || e.target.closest('.close')) { dialog.close(); return; }
    const go = e.target.closest('[data-go]'), tile = e.target.closest('[data-event]');
    if (go) this._go(Number(go.dataset.go));
    if (tile) {
      const [day, event] = tile.dataset.event.split('.').map(Number);
      this._open(dialog, this._lists[day].events[event]);
    }
  }

  _go(step) {
    this._page = step === 0 ? 0 : this._page + step;
    clearTimeout(this._back);
    if (this._page !== 0) this._back = setTimeout(() => this._go(0), BACK_TO_TODAY_MS);
    this._load();
  }

  _open(dialog, event) {
    const t = translator(this._language);
    const full = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const last = event.allDay ? midnight(event.end, -1) : event.end;
    const range = midnight(last) > midnight(event.start) ? ` – ${this._date(last, full)}` : '';
    const time = event.allDay ? t('allDay') : this._span(event);
    dialog.style.setProperty('--c', event.calendar.color);
    dialog.innerHTML = `<div class="row">${this._icon(event)}<h3>${esc(event.title || t('untitled'))}</h3></div><p>${esc(this._date(event.start, full) + range)}<br>${esc(time)}</p>
      <p>${t('calendar')}: ${esc(this._name(event.calendar))}</p>${event.location ? `<p>${t('place')}: ${esc(event.location)}</p>` : ''}${event.description ? `<p>${esc(event.description)}</p>` : ''}
      <button class="close">${t('close')}</button>`;
    dialog.showModal();
  }
}

if (!customElements.get(TYPE)) customElements.define(TYPE, CalendarEventIconsCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(card => card.type === TYPE)) {
  window.customCards.push({
    type: TYPE, name: 'Calendar Event Icons Card', preview: true, documentationURL: 'https://github.com/smallbits-studio/calendar-event-icons-card',
    description: 'Calendar with a moving icon for every event, picked from its title. / Kalender mit passendem, bewegtem Icon für jeden Termin.',
    getEntitySuggestion: (_hass, entityId) => (entityId.startsWith('calendar.') ? { config: { type: `custom:${TYPE}`, entities: [entityId] } } : null),
  });
}
