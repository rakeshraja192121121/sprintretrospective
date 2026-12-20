import test from 'node:test';
import assert from 'node:assert/strict';
import { draftActions } from '../lib/retro-planner.mjs';

test('splits notes, strips bullets and ignores blanks', () => {
  assert.deepEqual(draftActions('- Improve handoffs\r\n\n* Review estimates'), [
    { note: 'Improve handoffs', action: '', owner: '', done: false },
    { note: 'Review estimates', action: '', owner: '', done: false }
  ]);
});
test('deduplicates notes without changing original casing', () => {
  assert.equal(draftActions('Review PRs\nreview prs').length, 1);
  assert.deepEqual(draftActions('  \n'), []);
});
