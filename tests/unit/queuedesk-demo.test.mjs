import test from 'node:test';
import assert from 'node:assert/strict';
import { initialQueue, issue, callNext, start, finish } from '../../demo/queuedesk/model.js';

test('example tickets proceed FIFO through called, serving and completed states', () => {
  const empty = initialQueue();
  assert.equal(callNext(empty), empty);
  assert.equal(start(empty), empty);
  assert.equal(finish(empty), empty);
  const queued = issue(issue(empty, 'normal'), 'priority');
  assert.deepEqual(queued.waiting.map(({ code }) => code), ['A001', 'P002']);
  const called = callNext(queued);
  assert.equal(called.current.code, 'A001');
  assert.equal(called.current.phase, 'called');
  assert.equal(callNext(called), called);
  assert.equal(finish(called), called);
  const serving = start(called);
  assert.equal(serving.current.phase, 'serving');
  assert.equal(start(serving), serving);
  const completed = finish(serving);
  assert.equal(completed.served, 1);
  assert.equal(completed.current, null);
  assert.equal(callNext(completed).current.code, 'P002');
  assert.deepEqual(empty, initialQueue());
});

test('demo rejects unsupported types, limits its waiting list, and resets its numbering', () => {
  let state = initialQueue();
  assert.equal(issue(state, 'invalid'), state);
  for (let i = 0; i < 5; i++) state = issue(state, 'normal');
  assert.equal(state.waiting.length, 5);
  assert.equal(issue(state, 'normal'), state);
  state = issue(callNext(state), 'priority');
  assert.equal(state.waiting.at(-1).code, 'P006');
  assert.equal(issue(initialQueue(), 'priority').waiting[0].code, 'P001');
});
