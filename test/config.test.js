import test from 'node:test';
import assert from 'node:assert/strict';
import { configForm, readConfig } from '../src/config.js';
import { TEXT_KEYS, translator } from '../src/texts.js';

test('calendars as text or with name and colour', () => {
  const { calendars, days, view } = readConfig({ entities: ['calendar.a', { entity: 'calendar.b', name: 'B', color: 'red' }] });
  assert.deepEqual([days, view, calendars.map(c => c.entity), calendars[1].name, calendars[1].color], [7, 'week', ['calendar.a', 'calendar.b'], 'B', 'red']);
  assert.match(calendars[0].color, /^#/);
});
test('the settings passed in are not changed', () => {
  const raw = Object.freeze({ entities: Object.freeze(['calendar.a']) });
  assert.deepEqual(readConfig(raw).entities, ['calendar.a']);
});
for (const [name, raw] of Object.entries({
  'no settings': undefined, 'no calendars': {}, 'empty list': { entities: [] }, 'other entity': { entities: ['light.a'] }, 'path in the name': { entities: ['calendar.a/../b'] },
  'unknown view': { entities: ['calendar.a'], view: 'x' }, 'too many days': { entities: ['calendar.a'], days: 99 }, 'days as text': { entities: ['calendar.a'], days: 'x' }, 'unknown start': { entities: ['calendar.a'], start: 'x' },
})) test(`mistake is reported: ${name}`, () => assert.throws(() => readConfig(raw), Error));

test('both languages have the same texts', () => assert.deepEqual(TEXT_KEYS.de, TEXT_KEYS.en));
test('texts', () => {
  assert.equal(translator('de-AT')('until', { time: '9:00' }), 'bis 9:00');
  assert.equal(translator('fr')('today'), 'Today');
  assert.equal(translator(undefined)('today'), 'Today');
});
test('the form has a label for every field and refuses calendars with own colours', () => {
  const form = configForm(translator('en'));
  for (const field of form.schema.flatMap(f => f.schema || [f])) assert.ok(form.computeLabel(field), field.name);
  assert.throws(() => form.assertConfig({ entities: [{ entity: 'calendar.a' }] }));
  assert.doesNotThrow(() => form.assertConfig({ entities: ['calendar.a'] }));
});
