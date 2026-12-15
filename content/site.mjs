// Configuracao centralizada do site, identidade profissional, experiencia,
// competencias tecnicas com evidencias praticas e dicionario de traducoes (PT-BR / EN).

export const siteConfig = {
  baseUrl: 'https://portfolio-enzo-almeida.pages.dev',
  faviconHref:
    'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTYiIGZpbGw9IiMwYjE0MjMiLz48dGV4dCB4PSIxMiIgeT0iNDUiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmb250LXdlaWdodD0iOTAwIiBmb250LXNpemU9IjQzIiBmaWxsPSIjYzVkMGZmIj5lPC90ZXh0PjxjaXJjbGUgY3g9IjQ5IiBjeT0iNDQiIHI9IjYiIGZpbGw9IiM5ZGU3ZDMiLz48L3N2Zz4=',
  themeColor: '#080d18',
  siteName: 'Enzo Almeida',
  author: {
    name: 'Enzo Almeida',
    email: 'enzoalmeida.dev@gmail.com',
    github: 'https://github.com/oenzoalmeida',
    linkedin: 'https://www.linkedin.com/in/enzolara/',
    organization: 'Zé Registra'
  },
  resumes: {
    pt: {
      profile: '/assets/perfil-profissional-enzo-almeida.pdf',
      profileFile: 'perfil-profissional-enzo-almeida.pdf',
      resume: '/assets/curriculo-enzo-almeida.pdf',
      resumeFile: 'curriculo-enzo-almeida.pdf'
    },
    en: {
      profile: '/assets/professional-profile-enzo-almeida.pdf',
      profileFile: 'professional-profile-enzo-almeida.pdf',
      resume: '/assets/curriculo-enzo-almeida-en.pdf',
      resumeFile: 'curriculo-enzo-almeida-en.pdf'
    }
  }
};

export const projectGroups = [
  {
    id: 'authorial',
    title: { pt: 'Projetos autorais', en: 'Independent projects' }
  },
  {
    id: 'personal',
    title: { pt: 'Uso pessoal e familiar', en: 'Personal and family projects' }
  },
  {
    id: 'academic',
    title: { pt: 'Faculdade', en: 'Academic projects' }
  }
];

export const featuredProjectIds = ['pentefino', 'queueflow', 'syncflow', 'ledgerflow', 'autociclo'];

export function getFeaturedProjects(projects) {
  const projectsById = new Map(projects.map((project) => [project.id, project]));
  return featuredProjectIds.flatMap((id) => (projectsById.has(id) ? [projectsById.get(id)] : []));
}

export const categories = [
  { id: 'all', label: { pt: 'Todos', en: 'All' } },
  { id: 'backend', label: { pt: 'Backend', en: 'Backend' } },
  { id: 'web', label: { pt: 'Web', en: 'Web' } },
  { id: 'ia', label: { pt: 'IA', en: 'AI' } }
];

export const availabilities = [
  { id: 'all', label: { pt: 'Todos', en: 'All' } },
  { id: 'open-source', label: { pt: 'Código aberto', en: 'Open source' } },
  { id: 'demo', label: { pt: 'Demo online', en: 'Live demo' } },
  { id: 'private', label: { pt: 'Privado', en: 'Private' } }
];

export const experienceSteps = [
  {
    id: 'ze-registra',
    period: { pt: 'ATUALMENTE', en: 'CURRENT' },
    title: {
      pt: 'Desenvolvedor de Software Júnior · Zé Registra',
      en: 'Junior Software Developer · Zé Registra'
    },
    description: {
      pt: 'Desenvolvimento e manutenção de sistemas internos, novas funcionalidades, correção de bugs, testes e melhorias de usabilidade. Tecnologias que fazem parte da minha atuação incluem Java, Spring Boot, JavaScript, React e PostgreSQL.',
      en: 'Development and maintenance of internal systems, new features, bug fixes, testing and usability improvements. My work involves Java, Spring Boot, JavaScript, React and PostgreSQL.'
    }
  },
  {
    id: 'freelancer',
    period: { pt: 'DESDE 2025', en: 'SINCE 2025' },
    title: { pt: 'Projetos freelancer', en: 'Freelance projects' },
    description: {
      pt: 'Experiência em desenvolvimento de aplicações web em projetos independentes, iniciada em 2025.',
      en: 'Experience in independent web application development, beginning in 2025.'
    }
  },
  {
    id: 'unip',
    period: { pt: 'DESDE 2024', en: 'SINCE 2024' },
    title: { pt: 'Ciência da Computação · UNIP', en: 'Computer Science · UNIP' },
    description: { pt: 'Graduação em andamento.', en: 'Degree in progress.' }
  },
  {
    id: 'negocio-familiar',
    period: { pt: 'INÍCIO DA TRAJETÓRIA', en: 'EARLY CAREER' },
    title: {
      pt: 'Tecnologia na operação de um negócio familiar',
      en: 'Technology in a family business'
    },
    description: {
      pt: 'Uso de ferramentas digitais para organizar atividades e resolver problemas operacionais no setor alimentício.',
      en: 'Use of digital tools to organize activities and address operational problems in the food industry.'
    }
  }
];

export const skillGroups = [
  {
    id: 'backend',
    title: { pt: 'Backend e APIs', en: 'Backend and APIs' },
    evidence: {
      pt: 'APIs REST, comunicação em tempo real com WebSocket/STOMP, filas assíncronas em banco, autenticação por papéis e testes automatizados de regras de negócio.',
      en: 'REST APIs, real-time WebSocket/STOMP messaging, database-backed async queues, role-based authentication and automated business-rule tests.'
    },
    items: ['Java', 'Spring Boot', 'Python', 'Django', 'Node.js', 'FastAPI', 'WebSocket']
  },
  {
    id: 'frontend',
    title: { pt: 'Frontend', en: 'Frontend' },
    evidence: {
      pt: 'Interfaces responsivas, validação compartilhada entre cliente e servidor, painéis operacionais, acessibilidade por teclado e renderização híbrida.',
      en: 'Responsive interfaces, shared client/server validation, operational dashboards, keyboard accessibility and server-side rendering.'
    },
    items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML', 'CSS', 'Thymeleaf']
  },
  {
    id: 'data',
    title: { pt: 'Dados e infraestrutura', en: 'Data and infrastructure' },
    evidence: {
      pt: 'Modelagem relacional e documental, migrações versionadas com Flyway, isolamento por conta com Row Level Security e transações com controle de concorrência.',
      en: 'Relational and document modeling, versioned Flyway migrations, account isolation with Row Level Security and concurrency-safe transactions.'
    },
    items: ['PostgreSQL', 'Supabase', 'MongoDB', 'Firestore', 'Flyway', 'PWA']
  },
  {
    id: 'ai',
    title: { pt: 'IA e visão computacional', en: 'AI and computer vision' },
    evidence: {
      pt: 'Detecção de objetos em CPU com OpenCV/YOLOX-s, revisão assistida de PDFs com Gemini, validação estruturada de respostas e supervisão humana obrigatória.',
      en: 'CPU object detection with OpenCV/YOLOX-s, Gemini-assisted PDF review, structured response validation and mandatory human review.'
    },
    items: ['Gemini', 'OpenCV', 'YOLOX']
  }
];

export const translations = {
  pt: {
    langAttr: 'pt-BR',
    ogLocale: 'pt_BR',
    altLang: 'en',
    altLangAttr: 'en',
    altSwitchLabel: 'EN',
    homeUrl: '/',
    altHomeUrl: '/en/',
    casePrefix: '/projetos/',
    altCasePrefix: '/en/projetos/',
    skipLink: 'Pular para o conteúdo',
    navAria: 'Navegação principal',
    brandAria: 'Enzo Almeida, página inicial',
    menuOpen: 'Menu',
    menuClose: 'Fechar',
    searchTrigger: 'Buscar',
    searchTriggerAria: 'Abrir busca global (Ctrl+K)',
    nav: {
      projects: 'Projetos',
      experience: 'Experiência',
      skills: 'Tecnologias',
      resume: 'Currículo profissional',
      contact: 'Contato ↗'
    },
    homeMeta: {
      title: 'Enzo Almeida | Desenvolvedor Full Stack',
      description:
        'Desenvolvedor de Software Júnior na Zé Registra e estudante de Ciência da Computação. Portfólio de projetos pessoais em desenvolvimento Full Stack e backend.',
      ogImageAlt: 'Enzo Almeida, Desenvolvedor Full Stack',
      jobTitle: 'Desenvolvedor de Software Júnior'
    },
    hero: {
      eyebrow: 'Ribeirão Preto, SP',
      role: 'Desenvolvedor Full Stack',
      lead: 'Desenvolvo sistemas web e APIs, com foco em backend, integração de sistemas e aplicações que resolvem necessidades operacionais.',
      intro:
        'Atuo na Zé Registra como desenvolvedor de software júnior e estudo Ciência da Computação na UNIP.',
      ctaProjects: 'Conhecer meus projetos ↓',
      ctaProfile: 'Perfil profissional ↓',
      ctaResume: 'Currículo profissional ↓',
      photoAlt: 'Retrato profissional de Enzo Almeida'
    },
    projectsSection: {
      eyebrow: 'PORTFÓLIO',
      title: 'Projetos',
      featuredTitle: 'Destaques',
      academicComplement: 'Projeto acadêmico complementar',
      description:
        'Projetos autorais, de uso pessoal e familiar e da faculdade. Os estudos de caso mostram as soluções implementadas e as decisões técnicas de cada sistema.',
      controlsAria: 'Busca e filtros de projetos',
      searchLabel: 'Buscar projetos por nome ou tecnologia',
      searchPlaceholder: 'Buscar por nome ou tecnologia (ex.: Java, React, Python)...',
      categoryAria: 'Filtrar por categoria',
      categoryLabel: 'Categoria',
      availabilityAria: 'Filtrar por disponibilidade',
      availabilityLabel: 'Acesso',
      clearFilters: 'Limpar filtros',
      viewProject: 'Ver projeto ↗',
      sourceCode: 'Código no GitHub ↗',
      emptyTitle: 'Nenhum projeto encontrado',
      emptyDescription: 'Nenhum projeto corresponde à combinação atual de busca e filtros.',
      coverAriaPrefix: 'Ver projeto: '
    },
    experienceSection: {
      eyebrow: 'TRAJETÓRIA',
      title: 'Experiência profissional',
      description:
        'Comecei a trabalhar aos 16 anos em um negócio familiar do setor alimentício, onde usei ferramentas digitais para melhorar atividades da operação. Atualmente desenvolvo software profissionalmente e mantenho projetos próprios.'
    },
    skillsSection: {
      eyebrow: 'COMPETÊNCIAS',
      title: 'Competências técnicas',
      description:
        'Tecnologias aplicadas em projetos reais, conectadas à arquitetura, regras de negócio e testes documentados. Selecione uma tecnologia para filtrar os projetos correspondentes e consultar evidências práticas.',
      evidenceTitle: 'Evidências práticas por tecnologia',
      evidenceDefault:
        'Selecione uma tecnologia acima para ver os projetos onde ela foi aplicada, com acesso direto aos respectivos estudos de caso.',
      projectSingular: 'projeto',
      projectPlural: 'projetos',
      viewFiltered: 'Filtrar projetos com esta tecnologia ↓'
    },
    contactSection: {
      eyebrow: 'CANAIS PROFISSIONAIS',
      title: 'Contato profissional',
      description:
        'Meus canais de contato profissional e troca de experiências sobre tecnologia e desenvolvimento de software.',
      linkedinAria: 'Abrir LinkedIn para encontrar Enzo Almeida',
      profileBtn: 'Perfil profissional ↓',
      resumeBtn: 'Currículo profissional ↓'
    },
    footer: {
      contact: 'Contato'
    },
    caseStudy: {
      backToProjects: '← Todos os projetos',
      backToCategoryPrefix: 'Categoria: ',
      breadcrumbAria: 'Trilha de navegação',
      breadcrumbHome: 'Início',
      breadcrumbProjects: 'Projetos',
      asideTitle: 'Conheça o projeto',
      tocAria: 'Seções do estudo de caso',
      tocTitle: 'Neste estudo de caso',
      evidenceHeading: 'Evidências documentadas',
      relatedHeading: 'Projetos relacionados',
      relatedIntro: 'Outros estudos de caso com categoria ou tecnologias em comum.',
      pagerAria: 'Navegação entre estudos de caso',
      prevLabel: '← Estudo anterior',
      nextLabel: 'Próximo estudo →',
      archFlowAria: 'Fluxo simplificado da arquitetura',
      simplifiedFlowAria: 'Fluxo de funcionamento',
      galleryZoomHint: 'Ampliar captura',
      galleryIllustrativeBadge: 'Representação ilustrativa',
      galleryRealBadge: 'Captura real',
      headings: [
        'Disponibilidade',
        'Contexto e problema',
        'Fluxo de funcionamento',
        'Regras de negócio',
        'Desafios técnicos e soluções',
        'Segurança e privacidade',
        'Testes e evidências',
        'Aprendizados',
        'Situação atual'
      ],
      availLabels: ['Código-fonte', 'Demonstração', 'Estudo de caso', 'Situação'],
      appLabel: 'Aplicação',
      challengeLabel: 'Desafio',
      solutionLabel: 'Solução'
    },
    notFound: {
      title: 'Página não encontrada | Enzo Almeida',
      description: 'O endereço solicitado não existe no portfólio de Enzo Almeida.',
      eyebrow: 'ERRO 404',
      heading: 'Página não encontrada',
      lead: 'O endereço acessado não existe ou foi movido. Use os atalhos abaixo ou a busca global (Ctrl+K) para localizar projetos e estudos de caso.',
      backHome: 'Voltar para o início',
      viewProjects: 'Ver os 15 projetos',
      englishHome: 'English version',
      openSearch: 'Buscar no portfólio (Ctrl+K)',
      featuredHeading: 'Acessos rápidos'
    }
  },
  en: {
    langAttr: 'en',
    ogLocale: 'en_US',
    altLang: 'pt',
    altLangAttr: 'pt-BR',
    altSwitchLabel: 'PT',
    homeUrl: '/en/',
    altHomeUrl: '/',
    casePrefix: '/en/projetos/',
    altCasePrefix: '/projetos/',
    skipLink: 'Skip to content',
    navAria: 'Main navigation',
    brandAria: 'Enzo Almeida, home page',
    menuOpen: 'Menu',
    menuClose: 'Close',
    searchTrigger: 'Search',
    searchTriggerAria: 'Open global search (Ctrl+K)',
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Technologies',
      resume: 'Professional Resume',
      contact: 'Contact ↗'
    },
    homeMeta: {
      title: 'Enzo Almeida | Full Stack Developer',
      description:
        'Junior Software Developer at Zé Registra and Computer Science student. Personal portfolio focused on full stack and backend development.',
      ogImageAlt: 'Enzo Almeida, Full Stack Developer',
      jobTitle: 'Junior Software Developer'
    },
    hero: {
      eyebrow: 'Ribeirão Preto, Brazil',
      role: 'Full Stack Developer',
      lead: 'I develop web applications and APIs, focusing on backend development, system integration and operational needs.',
      intro: 'I work as a junior software developer at Zé Registra and study Computer Science at UNIP.',
      ctaProjects: 'Explore my projects ↓',
      ctaProfile: 'Professional Profile ↓',
      ctaResume: 'Professional Resume ↓',
      photoAlt: 'Professional portrait of Enzo Almeida'
    },
    projectsSection: {
      eyebrow: 'PORTFOLIO',
      title: 'Projects',
      featuredTitle: 'Highlights',
      academicComplement: 'Additional academic project',
      description:
        'Independent, personal and family, and academic projects. The case studies describe the solutions and technical decisions behind each system.',
      controlsAria: 'Project search and filters',
      searchLabel: 'Search projects by name or technology',
      searchPlaceholder: 'Search by name or technology (e.g. Java, React, Python)...',
      categoryAria: 'Filter by category',
      categoryLabel: 'Category',
      availabilityAria: 'Filter by availability',
      availabilityLabel: 'Access',
      clearFilters: 'Clear filters',
      viewProject: 'View project ↗',
      sourceCode: 'Code on GitHub ↗',
      emptyTitle: 'No projects found',
      emptyDescription: 'No projects match the current search and filter combination.',
      coverAriaPrefix: 'View project: '
    },
    experienceSection: {
      eyebrow: 'CAREER',
      title: 'Professional experience',
      description:
        'I started working at 16 in a family food business, where I used digital tools to improve daily operations. I now develop software professionally and maintain personal projects.'
    },
    skillsSection: {
      eyebrow: 'SKILLS',
      title: 'Technical skills',
      description:
        'Technologies applied across real projects, linked to documented architecture, business rules and tests. Select a technology to filter matching projects and review practical evidence.',
      evidenceTitle: 'Practical evidence by technology',
      evidenceDefault:
        'Select a technology above to inspect the projects where it was applied, with direct links to each case study.',
      projectSingular: 'project',
      projectPlural: 'projects',
      viewFiltered: 'Filter projects using this technology ↓'
    },
    contactSection: {
      eyebrow: 'PROFESSIONAL CHANNELS',
      title: 'Professional contact',
      description:
        'My professional contact channels for exchanging experiences in technology and software development.',
      linkedinAria: 'Find Enzo Almeida on LinkedIn',
      profileBtn: 'Professional Profile ↓',
      resumeBtn: 'Professional Resume ↓'
    },
    footer: {
      contact: 'Contact'
    },
    caseStudy: {
      backToProjects: '← All projects',
      backToCategoryPrefix: 'Category: ',
      breadcrumbAria: 'Breadcrumb',
      breadcrumbHome: 'Home',
      breadcrumbProjects: 'Projects',
      asideTitle: 'Explore the project',
      tocAria: 'Case study sections',
      tocTitle: 'On this page',
      evidenceHeading: 'Documented evidence',
      relatedHeading: 'Related projects',
      relatedIntro: 'Other case studies sharing category or technologies.',
      pagerAria: 'Navigate between case studies',
      prevLabel: '← Previous case study',
      nextLabel: 'Next case study →',
      archFlowAria: 'Simplified architecture flow',
      simplifiedFlowAria: 'Simplified flow',
      galleryZoomHint: 'Enlarge screenshot',
      galleryIllustrativeBadge: 'Illustrative representation',
      galleryRealBadge: 'Real screenshot',
      headings: [
        'Availability',
        'Context and problem',
        'How it works',
        'Business rules',
        'Technical challenges and solutions',
        'Security and privacy',
        'Tests and evidence',
        'Lessons learned',
        'Current status'
      ],
      availLabels: ['Source code', 'Demo', 'Case study', 'Status'],
      appLabel: 'Application',
      challengeLabel: 'Challenge',
      solutionLabel: 'Solution'
    },
    notFound: {
      title: 'Page not found | Enzo Almeida',
      description: 'The requested URL does not exist on Enzo Almeida portfolio.',
      eyebrow: 'ERROR 404',
      heading: 'Page not found',
      lead: 'The requested page does not exist or has moved. Use the links below or global search (Ctrl+K) to locate projects and case studies.',
      backHome: 'Back to home',
      viewProjects: 'Browse all 15 projects',
      englishHome: 'Versão em português',
      openSearch: 'Search portfolio (Ctrl+K)',
      featuredHeading: 'Quick links'
    }
  }
};
