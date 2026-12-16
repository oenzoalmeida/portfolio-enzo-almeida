import test from 'node:test';
import assert from 'node:assert/strict';
import { estimate } from '../../demo/energylab/estimate.js';

test('calcula os exemplos documentados em kWh', () => {
  assert.equal(estimate(60, 4, 30), 7.2);
  assert.equal(estimate(9, 4, 30), 1.08);
  assert.equal(estimate(2000, 0.5, 28), 28);
  assert.equal(estimate(0, 4, 30), 0);
  assert.equal(estimate(500, 0, 30), 0);
});

test('rejeita valores inválidos e aceita os limites do cenário', () => {
  for (const values of [[NaN, 4, 30], [60, Infinity, 30], ['60', 4, 30], [-1, 4, 30],
    [10001, 4, 30], [60, -1, 30], [60, 24.01, 30], [60, 4, 0], [60, 4, 367], [60, 4, 3.5]]) {
    assert.equal(estimate(...values), null);
  }
  assert.equal(estimate(10000, 24, 366), 87840);
});
