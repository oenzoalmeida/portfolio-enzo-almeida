/* global document */
import { analyze } from './critical-path.js';
import { tasks } from './example.js';

const delay = document.querySelector('#delay');
const status = document.querySelector('#result-status');
const schedule = document.querySelector('#schedule');
const pt = document.documentElement.lang === 'pt-BR';
const labels = pt
  ? { design: 'Design', api: 'API', ui: 'Interface', integration: 'Integração', release: 'Publicação', documentation: 'Documentação' }
  : { design: 'Design', api: 'API', ui: 'UI', integration: 'Integration', release: 'Release', documentation: 'Documentation' };
const baseline = analyze(tasks).duration;

function update() {
  const extra = Number(delay.value);
  const result = analyze(tasks.map((t) => t.id === 'ui' ? { ...t, duration: t.duration + extra } : t));
  const slip = result.duration - baseline;
  const detail = slip > 0
    ? (pt ? 'O atraso da interface adiou a entrega.' : 'The UI delay moved the finish date.')
    : (pt ? 'O prazo original foi mantido.' : 'The original finish date still holds.');
  status.textContent = pt
    ? `Entrega prevista no dia ${result.duration}. ${detail}`
    : `Expected finish: day ${result.duration}. ${detail}`;
  schedule.replaceChildren(...result.schedule.map((t) => {
    const row = document.createElement('tr');
    const label = document.createElement('th');
    label.scope = 'row';
    label.textContent = labels[t.id];
    row.append(label);
    for (const value of [t.earliestStart, t.earliestFinish, t.slack]) {
      const cell = document.createElement('td');
      cell.textContent = String(value);
      row.append(cell);
    }
    return row;
  }));
}

delay.disabled = false;
document.querySelector('#timeline').hidden = false;
delay.addEventListener('change', update);
update();
