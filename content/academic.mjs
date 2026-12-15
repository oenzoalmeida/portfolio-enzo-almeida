// Semester references for selected portfolio work, separate from project dates.
export const academicLabels = {
  pt: {
    eyebrow: 'Formação',
    title: 'Cronologia acadêmica',
    note: 'Os semestres indicam a referência dos temas, não a data de criação ou de entrega dos projetos. Apenas os enunciados de 2026 foram confirmados nos documentos da faculdade.',
    demo: 'Abrir demonstração',
    view: 'Ver estudo de caso'
  },
  en: {
    eyebrow: 'Education',
    title: 'Academic timeline',
    note: 'Semesters indicate the reference period for each topic, not when a project was created or submitted. Only the 2026 briefs were confirmed in the university documents.',
    demo: 'Open demo (Portuguese)',
    view: 'View case study'
  }
};

export const academicSemesters = [
  {
    period: '2024/1',
    demoPath: '/academico/guia-descarte-eletronicos/',
    title: { pt: 'Descarte correto de eletrônicos', en: 'Electronics disposal' },
    description: {
      pt: 'Guia em HTML e CSS para descartar eletrônicos de forma responsável.',
      en: 'An HTML and CSS guide to responsible electronics disposal.'
    }
  },
  {
    period: '2024/2',
    demoPath: '/academico/selo-digital/',
    title: { pt: 'Criptografia e controle de acesso', en: 'Cryptography and access control' },
    description: {
      pt: 'Selo Digital: proteção de registros de acesso em um cenário fictício.',
      en: 'Selo Digital: protection of access records in a fictional scenario.'
    }
  },
  {
    period: '2025/1',
    projectId: 'consumo-energia',
    title: { pt: 'Consumo de energia residencial', en: 'Household electricity consumption' },
    description: {
      pt: 'EnergyLab: estimativa do consumo de aparelhos conforme a potência e o tempo de uso.',
      en: 'EnergyLab: estimates appliance consumption from power and time in use.'
    }
  },
  {
    period: '2025/2',
    projectId: 'sistema-estoque',
    title: { pt: 'Estruturas de dados', en: 'Data structures' },
    description: {
      pt: 'StockOpt: sistema de estoque que serve de base para comparar filas por chegada e por prioridade.',
      en: 'StockOpt: an inventory system used as the basis for comparing arrival-order and priority queues.'
    }
  },
  {
    period: '2026/1',
    projectId: 'tls-lab',
    title: { pt: 'Segurança em Redes', en: 'Network security' },
    description: {
      pt: 'TLS Lab: comparação entre HTTP e HTTPS em laboratório local.',
      en: 'TLS Lab: compares HTTP and HTTPS in a local lab.'
    }
  },
  {
    period: '2026/2',
    projectId: 'conferevision',
    title: { pt: 'Processamento de Imagens', en: 'Image processing' },
    description: {
      pt: 'ConfereVision: detecção de objetos em imagens e vídeos com Python e OpenCV.',
      en: 'ConfereVision: object detection in images and videos with Python and OpenCV.'
    }
  }
];
