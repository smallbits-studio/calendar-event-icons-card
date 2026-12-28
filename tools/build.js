/* npm run build: one file with the card and the icons, dist/calendar-event-icons-card.js.
   The icons come from the project calendar-event-icons: folder next to this one, or CALENDAR_ICONS_DIR. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const library = join(process.env.CALENDAR_ICONS_DIR || join(root, '..', 'calendar-event-icons'), 'dist', 'calendar-event-icons.js');
if (!existsSync(library)) throw new Error(`Not found: ${library} (get https://github.com/smallbits-studio/calendar-event-icons first)`);
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

/* The library gets an object of its own as globalThis, so another copy on the page stays untouched. */
const icons = `const icons = (globalThis => {\n${readFileSync(library, 'utf8')}\nreturn globalThis.calendarEventIcons;\n})({});`;
const plain = name => readFileSync(join(root, 'src', name), 'utf8').replace(/^import .*\n/gm, '').replace(/^export /gm, '');
const code = [icons, ...['events.js', 'texts.js', 'config.js', 'styles.js', 'card.js'].map(plain)].join('\n');
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist', 'calendar-event-icons-card.js'), `/* calendar-event-icons-card ${version}, MIT license, https://github.com/smallbits-studio/calendar-event-icons-card */\n(() => {\n${code}\n})();\n`);
