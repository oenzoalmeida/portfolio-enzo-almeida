export const serviceIds = Object.freeze(['oil', 'tires', 'brakes']);
export const baseline = Object.freeze([
  Object.freeze({ service: 'tires', date: '2026-05-10', km: 42000, cents: 18000 })
]);

export function entryFrom({ service, date, km, amount }) {
  if (!serviceIds.includes(service)) return null;
  if (!/^2026-\d{2}-\d{2}$/.test(date)) return null;
  const stamp = new Date(date + 'T00:00:00Z');
  if (!Number.isFinite(stamp.valueOf()) || stamp.toISOString().slice(0, 10) !== date) return null;
  if (!/^\d{1,6}$/.test(km)) return null;
  const price = amount.trim().match(/^(\d{1,6})(?:[.,](\d{1,2}))?$/);
  if (!price) return null;
  return { service, date, km: Number(km), cents: Number(price[1]) * 100 + Number((price[2] || '').padEnd(2, '0')) };
}

export function summarize(history) {
  return {
    km: Math.max(0, ...history.map((entry) => entry.km)),
    cents: history.reduce((total, entry) => total + entry.cents, 0)
  };
}
