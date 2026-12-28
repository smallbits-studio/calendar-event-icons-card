const COLORS = ['#4fc3f7', '#ffb74d', '#81c784', '#f06292', '#ba68c8', '#fff176', '#4db6ac', '#ff8a65'];
const MAX_DAYS = 31;
const VIEWS = ['week', 'list'];
const STARTS = ['today', 'week'];
export const DEFAULTS = { view: 'week', days: 7, start: 'today', show_next: true, show_legend: true, show_navigation: true, animated: true };

const oneOf = (config, key, allowed) => {
  if (!allowed.includes(config[key])) throw new Error(`"${key}" must be one of: ${allowed.join(', ')}`);
};

/* Checks the settings and fills in what is missing. Error messages are shown by Home Assistant in place of the card. */
export const readConfig = raw => {
  if (!Array.isArray(raw?.entities) || !raw.entities.length) throw new Error('"entities" is missing: list at least one calendar');
  const config = { ...DEFAULTS, ...raw };
  oneOf(config, 'view', VIEWS);
  oneOf(config, 'start', STARTS);
  if (!Number.isInteger(config.days) || config.days < 1 || config.days > MAX_DAYS) throw new Error(`"days" must be a whole number from 1 to ${MAX_DAYS}`);
  const calendars = raw.entities.map((item, i) => {
    const calendar = typeof item === 'string' ? { entity: item } : { ...item };
    if (!/^calendar\.\w+$/.test(calendar.entity || '')) throw new Error(`"${calendar.entity ?? item}" is not a calendar`);
    return { ...calendar, color: calendar.color || COLORS[i % COLORS.length] };
  });
  return { ...config, calendars, rules: config.rules || undefined };
};

/* Settings by click. Calendars with their own name or colour are objects, the form only knows a list of entities. */
export const configForm = t => ({
  schema: [
    { name: 'entities', required: true, selector: { entity: { multiple: true, filter: { domain: 'calendar' } } } },
    { name: 'title', selector: { text: {} } },
    { type: 'grid', name: '', schema: [
      { name: 'view', selector: { select: { mode: 'dropdown', options: [{ value: 'week', label: t('week') }, { value: 'list', label: t('list') }] } } },
      { name: 'days', selector: { number: { min: 1, max: MAX_DAYS, mode: 'box' } } },
      { name: 'start', selector: { select: { mode: 'dropdown', options: [{ value: 'today', label: t('startToday') }, { value: 'week', label: t('startWeek') }] } } },
      ...['show_next', 'show_legend', 'show_navigation', 'animated'].map(name => ({ name, selector: { boolean: {} } })),
    ] },
    { name: 'rules', selector: { object: {} } },
  ],
  computeLabel: field => (field.name ? t(field.name) : undefined),
  computeHelper: field => (field.name === 'rules' ? t('rulesHelp') : undefined),
  assertConfig: config => {
    if ((config.entities || []).some(e => typeof e !== 'string')) throw new Error(t('yamlOnly'));
  },
});
