import test from 'node:test';
import assert from 'node:assert/strict';
import { eventsOn, firstDay, firstWeekday, isPast, isRunning, midnight, nextEvent, parseEvent } from '../src/events.js';

const at = (day, h = 0, m = 0) => new Date(2027, 0, day, h, m);
const timed = (title, start, end) => ({ title, start, end, allDay: false });

test('a whole day begins and ends at midnight local time', () => {
  const e = parseEvent({ summary: ' Trip ', start: { date: '2027-01-05' }, end: { date: '2027-01-07' } }, { entity: 'calendar.a' });
  assert.deepEqual([e.title, e.allDay, e.start, e.end], ['Trip', true, at(5), at(7)]);
});
test('missing title, place and description become empty text', () => {
  const e = parseEvent({ start: { dateTime: '2027-01-05T10:00:00' }, end: { dateTime: '2027-01-05T11:00:00' } }, {});
  assert.deepEqual([e.title, e.location, e.description, e.allDay], ['', '', '', false]);
});
test('events lasting several days are on each of them, not on the day after', () => {
  const trip = { title: 'Trip', start: at(5), end: at(7), allDay: true };
  assert.deepEqual([4, 5, 6, 7].map(d => eventsOn([trip], at(d)).length), [0, 1, 1, 0]);
});
test('an event without length is shown on its day only, also at midnight', () => {
  const e = timed('Alarm', at(5), at(5));
  assert.deepEqual([4, 5, 6].map(d => eventsOn([e], at(d)).length), [0, 1, 0]);
});
test('whole days first, then by time', () => {
  const list = [timed('b', at(5, 12), at(5, 13)), timed('a', at(5, 8), at(5, 9)), { title: 'c', start: at(5), end: at(6), allDay: true }];
  assert.deepEqual(eventsOn(list, at(5)).map(e => e.title), ['c', 'a', 'b']);
});
test('past, running and next', () => {
  const now = at(5, 12), old = timed('old', at(5, 8), at(5, 12)), run = timed('run', at(5, 11), at(5, 13)), soon = timed('soon', at(5, 14), at(5, 15)), late = timed('late', at(6, 12), at(6, 13));
  assert.deepEqual([old, run, soon].map(e => isPast(e, now)), [true, false, false]);
  assert.deepEqual([old, run, soon].map(e => isRunning(e, now)), [false, true, false]);
  assert.equal(nextEvent([late, soon, run], now, 12 * 3600000), soon);
  assert.equal(nextEvent([late], now, 12 * 3600000), undefined);
});
test('first weekday from the settings or the language', () => {
  assert.deepEqual([firstWeekday('sunday', 'de'), firstWeekday('monday', 'en-US'), firstWeekday('language', 'en-US'), firstWeekday('language', 'de-AT'), firstWeekday(undefined, '??')], [0, 1, 0, 1, 1]);
});
test('first day shown', () => {
  const now = at(6, 15);   // a Wednesday
  assert.deepEqual(firstDay(now, { days: 7, start: 'today', page: 0, weekday: 1 }), at(6));
  assert.deepEqual(firstDay(now, { days: 7, start: 'week', page: 0, weekday: 1 }), at(4));
  assert.deepEqual(firstDay(now, { days: 7, start: 'week', page: 1, weekday: 0 }), at(10));
  assert.deepEqual(midnight(at(31), 1), new Date(2027, 1, 1));
});
