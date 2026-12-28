/* Everything about events and days that needs no page: plain functions, see test/events.test.js. */
export const DAY_MS = 86400000;
const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

export const midnight = (date, offset = 0) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);

/* Answer of Home Assistant -> what the card needs. Days without a time come as { date: '2027-01-31' }, the end is the day after. */
export const parseEvent = (raw, calendar) => {
  const at = value => (value.date ? new Date(`${value.date}T00:00:00`) : new Date(value.dateTime));
  return { calendar, title: (raw.summary || '').trim(), start: at(raw.start), end: at(raw.end), allDay: Boolean(raw.start.date),
    location: raw.location || '', description: raw.description || '' };
};

export const eventsOn = (events, day) => {
  const next = midnight(day, 1);
  return events.filter(e => e.start < next && (e.end > day || e.start >= day))
    .sort((a, b) => (b.allDay - a.allDay) || (a.start - b.start) || a.title.localeCompare(b.title));
};

export const isPast = (event, now) => event.end <= now && event.start < now;
export const isRunning = (event, now) => !event.allDay && event.start <= now && event.end > now;

/* The next event with a time that begins within the given span. */
export const nextEvent = (events, now, within) => events
  .filter(e => !e.allDay && e.start > now && e.start - now < within)
  .sort((a, b) => a.start - b.start)[0];

/* 0 = Sunday. "language" asks the browser which day the week begins with. */
export const firstWeekday = (setting, language) => {
  const named = WEEKDAYS.indexOf(setting);
  if (named >= 0) return named;
  try {
    const locale = new Intl.Locale(language);
    return (locale.getWeekInfo?.() ?? locale.weekInfo).firstDay % 7;
  } catch {
    return 1;
  }
};

/* First day shown: today, or the first day of this week; page = how many times the arrows were used. */
export const firstDay = (now, { days, start, page, weekday }) => {
  const back = start === 'week' ? (now.getDay() - weekday + 7) % 7 : 0;
  return midnight(now, page * days - back);
};
