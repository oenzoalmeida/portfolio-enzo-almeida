// The only dataset used by this demo is a fixed list of fictional values.
const sample = Object.freeze([36, 44, 40, 53]);

export function start() {
  return sample.slice(0, 3);
}

export function apply(entries, event) {
  if (event === 'add') return sample.slice(0, Math.min(sample.length, entries.length + 1));
  if (event === 'remove') return entries.slice(0, Math.max(0, entries.length - 1));
  if (event === 'reset') return start();
  throw new Error('Unknown notebook event');
}

export function canAdd(entries) {
  return entries.length < sample.length;
}

export function exportJson(entries) {
  return JSON.stringify({
    fictional: true,
    entries: entries.map((value, index) => ({ order: index + 1, value }))
  }, null, 2) + '\n';
}
