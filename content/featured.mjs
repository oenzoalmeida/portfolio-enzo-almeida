export const featuredCases = [
  {
    id: 'queueflow',
    pt: {
      label: 'Atendimento em tempo real',
      summary: 'A senha emitida no totem é chamada pelo guichê e aparece no painel de atendimento.',
      diagram: ['Totem', 'Guichê', 'Painel'],
      detail: 'O painel recebe as chamadas por WebSocket. A área de operação exige login.'
    },
    en: {
      label: 'Real-time service',
      summary: 'A ticket issued at the kiosk is called at the counter and shown on the service display.',
      diagram: ['Kiosk', 'Counter', 'Display'],
      detail: 'The display receives calls over WebSocket. Staff must sign in to the operations area.'
    }
  },
  {
    id: 'ledgerflow',
    pt: {
      label: 'Regras de negócio',
      summary: 'Importa extratos CSV e OFX e cruza os movimentos do banco com os lançamentos contábeis.',
      diagram: ['CSV / OFX', 'Conciliação'],
      detail: 'A conciliação usa regras e permite revisão manual.'
    },
    en: {
      label: 'Business rules',
      summary: 'Imports CSV and OFX statements and matches bank transactions to ledger entries.',
      diagram: ['CSV / OFX', 'Reconciliation'],
      detail: 'Reconciliation uses matching rules and supports manual review.'
    }
  },
  {
    id: 'syncflow',
    pt: {
      label: 'Confiabilidade de filas',
      summary:
        'Em um teste local com dados sintéticos, a idempotência reduziu de 8 para 0 os lançamentos duplicados.',
      metric: ['8 para 0', 'lançamentos duplicados'],
      detail: 'No teste, 40 tarefas terminaram em cada execução. O resultado não garante entrega única.'
    },
    en: {
      label: 'Queue reliability',
      summary:
        'In one local test with synthetic data, idempotency reduced duplicate ledger entries from 8 to 0.',
      metric: ['8 to 0', 'duplicate ledger entries'],
      detail: 'All 40 tasks completed in each run. The result does not guarantee exactly-once delivery.'
    }
  }
];

export const featuredLabels = {
  pt: { details: 'Detalhes técnicos', secondary: 'Veja também' },
  en: { details: 'Technical details', secondary: 'Also worth a look' }
};
