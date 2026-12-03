import assert from 'node:assert/strict';
import test from 'node:test';
import { titles, characters, quiz, timeline, news, videos } from '../src/data.mjs';
import { regions, timeLeft } from '../src/settings.mjs';

const ids = new Set(titles.map(title => title.id));

test('catalogue records have stable IDs and every connection has a destination and explanation', () => {
  assert.equal(ids.size, titles.length);
  for (const t of titles) {
    assert.match(t.id, /^[a-z0-9-]+$/);
    assert.ok(['Essential', 'Recommended', 'Context'].includes(t.priority), t.name);
    assert.ok(t.minutes > 0 || t.minutes === null, t.name);
    assert.ok(t.source.startsWith('https://'), t.name);
    assert.ok(t.summary && t.why && t.spoiler, t.name);
    assert.ok(t.connections.length > 0, t.name);
    assert.equal(new Set(t.connections.map(edge => edge.id)).size, t.connections.length, t.name);
    for (const edge of t.connections) {
      assert.ok(ids.has(edge.id), edge.id);
      assert.notEqual(edge.id, t.id);
      assert.ok(edge.reason.trim().length > 12, t.name);
    }
  }
});

test('archive and quiz resolve their links to sources and related films', () => {
  for (const character of characters) {
    assert.ok(character.source.startsWith('https://'), character.name);
    for (const id of character.appearances ?? []) assert.ok(ids.has(id), id);
  }
  for (const event of timeline) if (event.titleId) assert.ok(ids.has(event.titleId), event.name);
  for (const item of [...news, ...videos]) {
    assert.ok(item.url.startsWith('https://'), item.name);
    assert.ok(!Number.isNaN(Date.parse(item.date)), item.name);
  }
  for (const question of quiz) {
    assert.ok(question.options[question.answer], question.question);
    assert.equal(new Set(question.options).size, question.options.length);
    assert.ok(question.source.startsWith('https://'));
  }
});

test('regional release-day cutoffs and post-release display use exact timezone instants', () => {
  const expected = { IN: '2026-12-16T18:30:00Z', US: '2026-12-18T05:00:00Z', GB: '2026-12-16T00:00:00Z' };
  for (const [key, zone] of Object.entries(regions)) {
    const instant = Date.parse(expected[key]);
    assert.equal(Date.parse(zone.target), instant);
    assert.deepEqual(timeLeft(zone.target, instant - 1000), { released: false, values: [0, 0, 0, 1] });
    assert.deepEqual(timeLeft(zone.target, instant), { released: true, values: [0, 0, 0, 0] });
    assert.deepEqual(timeLeft(zone.target, instant + 86400000), { released: true, values: [0, 0, 0, 0] });
  }
});
