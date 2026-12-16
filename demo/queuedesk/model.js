export const initialQueue = () => ({ next: 1, waiting: [], current: null, served: 0 });

export function issue(state, type) {
  if (!['normal', 'priority'].includes(type) || state.waiting.length >= 5) return state;
  const ticket = {
    code: (type === 'priority' ? 'P' : 'A') + String(state.next).padStart(3, '0'),
    type,
    phase: 'waiting'
  };
  return { ...state, next: state.next + 1, waiting: [...state.waiting, ticket] };
}

export function callNext(state) {
  if (state.current || !state.waiting.length) return state;
  const [ticket, ...waiting] = state.waiting;
  return { ...state, waiting, current: { ...ticket, phase: 'called' } };
}

export function start(state) {
  if (state.current?.phase !== 'called') return state;
  return { ...state, current: { ...state.current, phase: 'serving' } };
}

export function finish(state) {
  if (state.current?.phase !== 'serving') return state;
  return { ...state, current: null, served: state.served + 1 };
}
