/* global document */
import { estimate } from './estimate.js';

const controls = document.querySelector('#controls');
const fields = [...controls.querySelectorAll('input')];
const outputs = ['result-a', 'result-b', 'difference'].map((id) => document.getElementById(id));
const results = document.querySelector('#results');
const invalid = document.querySelector('#invalid');
const number = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 5 });

function render() {
  const [a, b, hours, days] = fields.map((field) => field.valueAsNumber);
  const estA = estimate(a, hours, days);
  const estB = estimate(b, hours, days);
  const valid = fields.every((field) => field.validity.valid) && estA !== null && estB !== null;
  results.hidden = !valid;
  invalid.hidden = valid;
  if (!valid) return;
  [estA, estB, Math.abs(estA - estB)].forEach((value, i) => {
    outputs[i].textContent = (value > 0 && value < 0.00001 ? '< ' + number.format(0.00001) : number.format(value)) + ' kWh';
  });
}

controls.disabled = false;
controls.addEventListener('input', render);
document.querySelector('#reset').addEventListener('click', () => {
  fields.forEach((field) => { field.value = field.defaultValue; });
  render();
  fields[0].focus();
});
render();
