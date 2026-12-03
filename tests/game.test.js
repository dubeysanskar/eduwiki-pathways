import test from 'node:test';
import assert from 'node:assert/strict';
import { GAMES, levelOf, rightAnswer, starsFor, streakOf, tidy } from '../lib/game.js';

test('every game accepts its own shown answer and refuses nonsense', () => {
  for (const [k, g] of Object.entries(GAMES)) for (const r of g.rounds) {
    const good = r.type === 'cmd' ? r.show : r.type === 'pick' ? r.right : r.items;
    assert.ok(rightAnswer(r, good), `${k}: ${r.ask}`);
    for (const bad of ['', 'rm -rf /', null, [], ['x']]) assert.equal(rightAnswer(r, bad), false, `${k}: ${r.ask}`);
    if (r.type === 'pick') r.wrong.forEach((w) => assert.equal(rightAnswer(r, w), false));
    if (r.type === 'order') assert.equal(rightAnswer(r, [...r.items].reverse()), false);
    if (r.type === 'cmd') assert.ok(rightAnswer(r, `$  ${r.show} `));
  }
});
test('levels rise and stop at the top', () => {
  assert.equal(levelOf(0).number, 1);
  assert.equal(levelOf(60).name, 'Explorer');
  assert.equal(levelOf(99999).next, null);
});
test('streak counts days in a row', () => {
  const now = Date.parse('2026-12-03T10:00:00Z');
  assert.equal(streakOf(['2026-12-03', '2026-12-02', '2026-11-30'], now), 2);
  assert.equal(streakOf(['2026-12-02'], now), 1);
  assert.equal(streakOf(['2026-12-01'], now), 0);
});
test('stars', () => assert.deepEqual([0, 1, 2, 9].map(starsFor), [3, 2, 2, 1]));
test('tidy', () => assert.equal(tidy(' $ Git   Status '), 'git status'));
