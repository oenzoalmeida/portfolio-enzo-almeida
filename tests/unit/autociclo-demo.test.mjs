import assert from 'node:assert/strict';
import { test } from 'node:test';
import { baseline, entryFrom, summarize } from '../../demo/autociclo/model.js';

const form = { service: 'oil', date: '2026-06-15', km: '42500', amount: '240,01' };

test('AutoCiclo totals maintenance in cents and raises the odometer', () => {
  const entry = entryFrom(form);
  assert.deepEqual(entry, { service: 'oil', date: '2026-06-15', km: 42500, cents: 24001 });
  assert.deepEqual(summarize([...baseline, entry]), { km: 42500, cents: 42001 });
  assert.deepEqual(summarize(baseline), { km: 42000, cents: 18000 });
});

test('AutoCiclo accepts both decimal conventions and preserves the maximum odometer', () => {
  assert.equal(entryFrom({ ...form, amount: '0.5' }).cents, 50);
  assert.equal(entryFrom({ ...form, amount: '0' }).cents, 0);
  assert.equal(summarize([...baseline, entryFrom({ ...form, km: '10' })]).km, 42000);
});

test('AutoCiclo rejects out-of-scenario and malformed data', () => {
  for (const changes of [
    { service: 'unlisted' }, { date: '2026-02-30' }, { date: '2027-01-01' }, { km: '-1' },
    { km: '1.5' }, { km: '1000000' }, { amount: '1.234,50' }, { amount: '1.001' }, { amount: '' }, { amount: '-20' }
  ]) {
    assert.equal(entryFrom({ ...form, ...changes }), null);
  }
});
