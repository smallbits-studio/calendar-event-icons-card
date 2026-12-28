const TEXTS = {
  en: {
    today: 'Today', tomorrow: 'Tomorrow', allDay: 'All day', until: 'until {time}', free: 'Nothing planned', next: 'Next', inMinutes: 'in {m} min', inHours: 'in {h} h {m} min',
    earlier: 'Earlier days', later: 'Later days', calendar: 'Calendar', place: 'Place', close: 'Close', failed: 'Not loaded: {names}', untitled: 'No title', empty: 'No events in these days',
    entities: 'Calendars', title: 'Title', view: 'View', week: 'Columns', list: 'List', days: 'Number of days', start: 'First day', startToday: 'Today', startWeek: 'First day of the week',
    show_next: 'Show the next event with a countdown', show_legend: 'Show the calendar names', show_navigation: 'Show the arrows', animated: 'Moving icons', rules: 'Own words for icons',
    rulesHelp: 'One line per icon, such as "dog: [rex, puppy school]". The names of the icons are on the preview page of calendar-event-icons.',
    noEntities: 'Please choose at least one calendar', yamlOnly: 'Calendars with their own name or colour can only be edited in YAML',
  },
  de: {
    today: 'Heute', tomorrow: 'Morgen', allDay: 'Ganztägig', until: 'bis {time}', free: 'Nichts geplant', next: 'Als Nächstes', inMinutes: 'in {m} Min.', inHours: 'in {h} Std. {m} Min.',
    earlier: 'Frühere Tage', later: 'Spätere Tage', calendar: 'Kalender', place: 'Ort', close: 'Schließen', failed: 'Nicht geladen: {names}', untitled: 'Ohne Titel', empty: 'Keine Termine in diesen Tagen',
    entities: 'Kalender', title: 'Titel', view: 'Ansicht', week: 'Spalten', list: 'Liste', days: 'Anzahl Tage', start: 'Erster Tag', startToday: 'Heute', startWeek: 'Wochenanfang',
    show_next: 'Nächsten Termin mit Countdown anzeigen', show_legend: 'Namen der Kalender anzeigen', show_navigation: 'Pfeile anzeigen', animated: 'Bewegte Icons', rules: 'Eigene Wörter für Icons',
    rulesHelp: 'Pro Icon eine Zeile, zum Beispiel "dog: [rex, welpenschule]". Die Namen der Icons stehen auf der Vorschauseite von calendar-event-icons.',
    noEntities: 'Bitte mindestens einen Kalender auswählen', yamlOnly: 'Kalender mit eigenem Namen oder eigener Farbe lassen sich nur in YAML bearbeiten',
  },
};
export const TEXT_KEYS = Object.fromEntries(Object.entries(TEXTS).map(([language, texts]) => [language, Object.keys(texts)]));

/* translator('de-AT')('until', { time: '9:00' }) */
export const translator = language => {
  const texts = TEXTS[String(language || 'en').slice(0, 2).toLowerCase()] || TEXTS.en;
  return (key, values = {}) => texts[key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
};
