import { baseline, entryFrom, summarize } from './model.js';

const locale = document.documentElement.lang;
const pt = locale === 'pt-BR';
const serviceNames = pt
  ? { oil: 'Troca de óleo', tires: 'Rodízio de pneus', brakes: 'Revisão de freios' }
  : { oil: 'Oil change', tires: 'Tire rotation', brakes: 'Brake inspection' };
const money = new Intl.NumberFormat(pt ? locale : 'en-BR', { style: 'currency', currency: 'BRL' });
const number = new Intl.NumberFormat(locale);
const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
const form = document.querySelector('#entry');
const history = document.querySelector('#history');
const result = document.querySelector('#result');
let entries = [...baseline];

function render() {
  const totals = summarize(entries);
  document.querySelector('#mileage').textContent = pt
    ? `${number.format(totals.km)} km no odômetro`
    : `${number.format(totals.km)} km on the odometer`;
  document.querySelector('#spending').textContent = money.format(totals.cents / 100);
  history.replaceChildren(...[...entries].reverse().sort((a, b) => b.date.localeCompare(a.date)).map((entry) => {
    const row = document.createElement('li');
    const name = document.createElement('strong');
    const detail = document.createElement('p');
    name.textContent = serviceNames[entry.service];
    detail.textContent = `${dateFormat.format(new Date(entry.date + 'T00:00:00Z'))} · ${number.format(entry.km)} km · ${money.format(entry.cents / 100)}`;
    row.append(name, detail);
    return row;
  }));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const entry = entryFrom(Object.fromEntries(new FormData(form)));
  if (!entry) {
    result.textContent = pt ? 'Confira a data, a quilometragem e o valor.' : 'Check the date, odometer and service cost.';
    return;
  }
  entries.push(entry);
  render();
  result.textContent = pt
    ? `${serviceNames[entry.service]}: registro e gasto de ${money.format(entry.cents / 100)} adicionados ao histórico.`
    : `${serviceNames[entry.service]}: record and ${money.format(entry.cents / 100)} cost added to the history.`;
});

document.querySelector('#reset-example').addEventListener('click', () => {
  form.reset();
  entries = [...baseline];
  render();
  result.textContent = pt ? 'Exemplo restaurado.' : 'Example reset.';
});
document.querySelector('#fields').disabled = false;
render();
