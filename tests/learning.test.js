import test from 'node:test';
import assert from 'node:assert/strict';
import { creditSeconds, lessonDone, grade, youtubeId, safePath, slugify } from '../lib/learning.js';

test('watch time cannot be faked by a big claim', () => {
  assert.equal(creditSeconds(10, 10000), 10);
  assert.equal(creditSeconds(9999, 10000), 20);
  assert.equal(creditSeconds(9999, 3600e3), 60);
  for (const bad of [-5, NaN, 'x', Infinity]) assert.equal(creditSeconds(bad, 10000), 0);
});
test('a lesson is done at 80 percent', () => {
  assert.equal(lessonDone(79, 100), false);
  assert.equal(lessonDone(80, 100), true);
});
test('blank answers are not counted as option 0', () => {
  assert.equal(grade([0, 1, 2], ['', null, undefined]).score, 0);
  assert.equal(grade([0, 1, 2], ['0', '1', '0']).percent, 66);
});
test('reads YouTube links and rejects other sites', () => {
  for (const s of ['dWBvRgt4aFs', 'https://youtu.be/dWBvRgt4aFs?t=3', 'https://www.youtube.com/watch?v=dWBvRgt4aFs&list=x', 'https://www.youtube.com/watch/dWBvRgt4aFs', 'https://m.youtube.com/shorts/dWBvRgt4aFs'])
    assert.equal(youtubeId(s), 'dWBvRgt4aFs');
  for (const s of ['https://evil.com/watch?v=dWBvRgt4aFs', 'https://youtube.com.evil.com/embed/dWBvRgt4aFs', 'javascript:alert(1)', ''])
    assert.equal(youtubeId(s), null);
});
test('next links stay on this site', () => {
  assert.equal(safePath('/courses?x=1'), '/courses?x=1');
  for (const p of ['//evil.com', '/\\evil.com', 'https://evil.com', null, '/a b']) assert.equal(safePath(p), '/dashboard');
});
test('slugs', () => assert.equal(slugify('  Git & Gerrit! '), 'git-gerrit'));
