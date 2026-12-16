// Os destaques apontam para capturas e evidências já documentadas em cada caso.
export const caseOpenings = {
  queueflow: {
    shot: '/assets/projects/queueflow/02-dashboard.png',
    pt: [
      'Totem, guichê e painel público precisam mostrar a mesma fila sem recarregar a tela.',
      'Implementei a emissão e a chamada de senhas, com eventos WebSocket e separação entre telas públicas e funções de atendimento.',
      'Veja o painel na captura abaixo e acompanhe o fluxo de uma senha nas evidências.'
    ],
    en: [
      'The kiosk, service desk and public display need to show the same queue without reloading.',
      'I implemented ticket issuance and calling, with WebSocket events and separate access for public screens and staff functions.',
      'See the dashboard below and follow a ticket through the documented flow.'
    ]
  },
  ledgerflow: {
    shot: '/assets/projects/ledgerflow/2-conciliacao-1440.png',
    pt: [
      'Conferir se os movimentos do banco correspondem aos lançamentos do razão.',
      'Implementei a importação de CSV e OFX e a conciliação por regras. A interface explica o motivo de cada sugestão, e a confirmação é manual.',
      'A tela abaixo mostra os critérios usados numa conciliação com dados sintéticos.'
    ],
    en: [
      'Check whether bank transactions match entries in the ledger.',
      'I implemented CSV and OFX imports and rules-based reconciliation. The interface explains why it suggested a match, and a person confirms it.',
      'The screen below shows the matching criteria using synthetic data.'
    ]
  },
  syncflow: {
    shot: '/assets/projects/syncflow/desktop-visao-geral.png',
    pt: [
      'Executar tarefas em segundo plano e recuperá-las após falhas, usando o PostgreSQL como única infraestrutura de fila.',
      'Implementei a fila persistente e os workers, com retentativas e recuperação de tarefas interrompidas. Documentei os limites da entrega pelo menos uma vez.',
      'A captura mostra o painel de demonstração. Nas evidências, veja o teste local que comparou efeitos duplicados com e sem idempotência.'
    ],
    en: [
      'Run background jobs and recover them after failures, with PostgreSQL as the only queue infrastructure.',
      'I implemented the persistent queue and workers, with retries and recovery of interrupted jobs. I documented the limits of at-least-once delivery.',
      'The screenshot shows the demo dashboard. The documented local test compares duplicate effects with and without idempotency.'
    ]
  }
};

export const caseOpeningLabels = {
  pt: {
    title: 'O projeto em resumo',
    fields: ['Problema', 'Minha contribuição', 'Como conferir'],
    evidence: 'Ver evidências documentadas'
  },
  en: {
    title: 'Project at a glance',
    fields: ['Problem', 'My contribution', 'How to verify it'],
    evidence: 'See documented evidence'
  }
};
