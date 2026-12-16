import { apply, canAdd, exportJson, start } from './notebook.js';

const en = document.documentElement.lang === 'en';
const labels = en
  ? { entry: 'Entry', empty: 'No sample entries.', one: '1 sample entry.', many: 'sample entries.', exported: 'Fictional JSON downloaded.' }
  : { entry: 'Registro', empty: 'Nenhum registro de exemplo.', one: '1 registro de exemplo.', many: 'registros de exemplo.', exported: 'JSON fictício baixado.' };
const $ = (id) => document.getElementById(id);
const chart = $('chart');
const chartNS = 'http://www.w3.org/2000/svg';
let entries = start();

function element(name, attributes) {
  const node = document.createElementNS(chartNS, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  return node;
}

function render() {
  $('entries').replaceChildren(...entries.map((value, i) => {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = labels.entry + ' ' + (i + 1);
    const cell = document.createElement('td');
    cell.textContent = String(value);
    row.append(heading, cell);
    return row;
  }));
  chart.replaceChildren(element('line', { x1: 16, y1: 104, x2: 344, y2: 104, class: 'baseline' }),
    ...entries.map((value, i) => {
      const height = value * 1.5;
      return element('rect', { x: 32 + i * 78, y: 104 - height, width: 53, height, rx: 5, class: 'bar' });
    }));
  chart.toggleAttribute('hidden', entries.length === 0);
  $('add').disabled = !canAdd(entries);
  $('remove').disabled = entries.length === 0;
  $('export').disabled = entries.length === 0;
  $('status').textContent = entries.length === 0 ? labels.empty
    : entries.length === 1 ? labels.one : entries.length + ' ' + labels.many;
}

for (const action of ['add', 'remove', 'reset']) {
  $(action).addEventListener('click', () => {
    entries = apply(entries, action);
    render();
    if ($(action).disabled) $(action === 'add' ? 'remove' : 'add').focus();
  });
}
$('export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([exportJson(entries)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mountrack-demo.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $('status').textContent = labels.exported;
});
$('controls').hidden = false;
render();
