import { callNext, finish, initialQueue, issue, start } from './model.js';

const byId = (id) => document.getElementById(id);
const en = document.documentElement.lang === 'en';
const t = en ? {
  normal: 'Standard', priority: 'Priority', empty: 'No ticket called',
  called: 'Called', serving: 'Being served', none: 'Nobody is waiting.',
  issued: (code) => 'Ticket ' + code + ' issued.',
  call: (code) => 'Ticket ' + code + ' called to Counter 01.',
  start: (code) => 'Service started for ' + code + '.',
  finish: (code) => 'Service completed for ' + code + '.',
  reset: 'The demo was reset.'
} : {
  normal: 'Normal', priority: 'Prioritário', empty: 'Nenhuma senha chamada',
  called: 'Chamada', serving: 'Em atendimento', none: 'Ninguém aguardando.',
  issued: (code) => 'Senha ' + code + ' emitida.',
  call: (code) => 'Senha ' + code + ' chamada no Guichê 01.',
  start: (code) => 'Atendimento iniciado para ' + code + '.',
  finish: (code) => 'Atendimento finalizado para ' + code + '.',
  reset: 'A demonstração foi reiniciada.'
};
let state = initialQueue();
let lastIssued = null;

function render(message) {
  const { current, waiting, served } = state;
  byId('current').textContent = current ? current.code : t.empty;
  byId('phase').textContent = current ? t[current.phase] : '';
  byId('waiting').textContent = waiting.length;
  byId('served').textContent = served;
  byId('last-issued').textContent = lastIssued ?? '∅';
  const items = waiting.map(({ code, type }) => {
    const item = document.createElement('li');
    item.textContent = code + ' · ' + t[type];
    return item;
  });
  byId('waiting-list').replaceChildren(...items);
  byId('waiting-empty').hidden = waiting.length > 0;
  byId('issue').disabled = waiting.length >= 5;
  byId('call').disabled = Boolean(current) || !waiting.length;
  byId('start').disabled = current?.phase !== 'called';
  byId('finish').disabled = current?.phase !== 'serving';
  if (message) byId('activity').textContent = message;
}

function nextFocus() {
  if (!byId('call').disabled) byId('call').focus();
  else if (!byId('issue').disabled) byId('issue').focus();
}

byId('ticket-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const next = issue(state, new FormData(event.currentTarget).get('type'));
  if (next === state) return;
  state = next;
  lastIssued = state.waiting.at(-1).code;
  render(t.issued(lastIssued));
  if (byId('issue').disabled && !byId('call').disabled) byId('call').focus();
});
byId('call').addEventListener('click', () => {
  state = callNext(state);
  render(t.call(state.current.code));
  byId('start').focus();
});
byId('start').addEventListener('click', () => {
  state = start(state);
  render(t.start(state.current.code));
  byId('finish').focus();
});
byId('finish').addEventListener('click', () => {
  const code = state.current.code;
  state = finish(state);
  render(t.finish(code));
  nextFocus();
});
byId('reset').addEventListener('click', () => {
  state = initialQueue();
  lastIssued = null;
  byId('ticket-form').reset();
  render(t.reset);
  byId('issue').focus();
});
byId('reset').disabled = false;
render();
