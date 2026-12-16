import assert from 'node:assert/strict';
import test from 'node:test';
import { analyze } from '../../demo/nexoplan/critical-path.js';
import { tasks } from '../../demo/nexoplan/example.js';

test('exemplo do NexoPlan absorve dois dias, mas três adiam a entrega', () => {
  for (const [extra, duration, slack] of [[0, 10, 2], [1, 10, 1], [2, 10, 0], [3, 11, 0]]) {
    const scenario = tasks.map((t) => t.id === 'ui' ? { ...t, duration: t.duration + extra } : t);
    const output = analyze(scenario);
    assert.equal(output.duration, duration);
    assert.equal(output.schedule.find((t) => t.id === 'ui').slack, slack);
  }
  assert.equal(tasks.find((t) => t.id === 'ui').duration, 2);
});
