// Fonte unica de verdade dos projetos do portfolio (PT-BR e EN).
// A partir deste modulo, o build gera:
// - os cartoes da pagina inicial (/ e /en/);
// - as paginas individuais de estudos de caso (/projetos/<id>/ e /en/projetos/<id>/);
// - as capas padronizadas 1200x630 e imagens Open Graph;
// - o indice da busca global (Command Palette), projetos relacionados, sitemap.xml e llms.txt.
//
// Regras obrigatorias:
// - Projetos privados (isPrivate: true) nunca devem expor links de repositorio ou ambientes internos.
// - PenteFino deve manter somente informacoes tecnicas autorizadas.
// - Nao usar travessoes como pontuacao autoral nem inventar metricas, certificacoes ou resultados.

export const projects = [
  {
    "id": "pentefino",
    "name": "PenteFino",
    "group": "authorial",
    "category": "ia",
    "applicationCategory": "BusinessApplication",
    "accent": "#a78bfa",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "pentefino/interface.png",
    "appAccess": false,
    "links": {
      "repo": "https://github.com/oenzoalmeida/pentefino-publico",
      "live": "https://portfolio-enzo-almeida.pages.dev/demo/pentefino/",
      "liveKind": "demo",
      "liveLabel": { "pt": "Demonstração simulada", "en": "Simulated demo" }
    },
    "cardTags": [
      "Java",
      "Spring Boot",
      "React",
      "Gemini"
    ],
    "tags": [
      "Java",
      "Spring Boot",
      "React",
      "Gemini"
    ],
    "pt": {
      "coverSubtitle": "PDF e IA",
      "status": "Em desenvolvimento · código público",
      "tagline": "Revisão assistida de PDFs",
      "summary": "Ferramenta em desenvolvimento para identificar inconsistências em PDFs com análise assistida por IA.",
      "metaDesc": "Ferramenta em desenvolvimento para identificar inconsistências em PDFs com análise assistida por IA.",
      "ogDesc": "Projeto pessoal para apoiar a identificação de inconsistências em documentos usando processamento e IA.",
      "eyebrow": "IA & documentos · ESTUDO DE CASO",
      "lead": "Projeto pessoal para apoiar a identificação de inconsistências em documentos usando processamento e IA.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Reduzir conferências repetitivas em PDFs complexos sem perder a revisão humana."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Fluxo em desenvolvimento para envio e validação de PDFs, processamento em segundo plano por fila persistida no banco e análise assistida por Gemini, com revisão humana dos resultados."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Backend Java/Spring Boot, frontend React e PostgreSQL, com autenticação, validação de PDFs, processamento assíncrono, tratamento de falhas e validação estruturada das respostas da IA. Uma cópia revisada do código está disponível no GitHub."
          ],
          "flow": [
            "PDF",
            "Fila",
            "IA"
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Validação de PDFs com texto nativo, antes do armazenamento.",
            "Fila persistida para processamento assíncrono, com tratamento de falhas e recuperação de tarefas interrompidas.",
            "Resultados estruturados por página, categoria, severidade e recomendação, sujeitos à revisão humana.",
            "Histórico individual, consulta de status, cancelamento e exclusão."
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "items": [
            "A fila em PostgreSQL mantém a infraestrutura simples sem exigir um broker dedicado.",
            "A validação das respostas do Gemini reduz a persistência de resultados fora do formato esperado.",
            "O MVP não processa documentos que dependam de OCR. A IA não substitui a revisão humana."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "A documentação registra testes de backend com JUnit/MockMvc e de frontend com Vitest, incluindo concorrência, sessões e validação de respostas. A demonstração usa resultados preparados de um documento fictício, sem executar IA."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/pentefino/interface.png",
          "alt": "Página inicial do PenteFino, sem documentos ou dados de usuários.",
          "caption": "Página inicial do PenteFino, sem documentos ou dados de usuários."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "label": "Abrir demonstração simulada",
          "href": "/demo/pentefino/",
          "variant": "main"
        },
        {
          "type": "link",
          "label": "Código no GitHub",
          "href": "https://github.com/oenzoalmeida/pentefino-publico",
          "variant": "main"
        },
        {
          "type": "note",
          "text": "A demonstração é simulada. A aplicação real não está aberta ao público."
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Conferir PDFs longos à mão significa repetir as mesmas verificações página por página. O PenteFino automatiza a primeira passada e deixa o julgamento final com uma pessoa.",
        "flow": [
          "Cadastro e e-mail verificado",
          "Upload e validação do PDF",
          "Job na fila (PostgreSQL)",
          "Análise pelo Gemini",
          "Validação dos achados",
          "Consulta pelo dono"
        ],
        "rules": [
          "Conta individual, com e-mail verificado antes de qualquer upload.",
          "Apenas PDF com texto nativo, até 20 MB e 200 páginas. A assinatura do arquivo é verificada, não só o tipo declarado.",
          "Estados permitidos: CREATED, QUEUED, PROCESSING e COMPLETED ou FAILED. Cancelamento só antes do processamento.",
          "Severidades: INFO, LOW, MEDIUM, HIGH e CRITICAL. Cada achado traz página, evidência, recomendação e confiança.",
          "O documento original expira em 30 dias. Metadados e resultado permanecem."
        ],
        "challenges": [
          [
            "Processar em segundo plano sem um broker de mensagens.",
            "Fila em tabela do PostgreSQL com SELECT ... FOR UPDATE SKIP LOCKED, que impede dois workers de pegarem o mesmo job."
          ],
          [
            "Jobs abandonados quando o processo reinicia.",
            "Heartbeat por job e varredura periódica que marca como FAILED o que parou de responder."
          ],
          [
            "Respostas da IA fora do formato esperado.",
            "Validador estrutural descarta achados inválidos, limita confiança e página e aceita no máximo 100 por auditoria."
          ]
        ],
        "security": [
          "Cada consulta valida o dono. Recurso de outro usuário responde 404, sem revelar que existe.",
          "CSRF de ponta a ponta, rotação de sessão no login e revogação das sessões após troca de senha.",
          "Limite de requisições por IP e por conta em autenticação e criação de auditoria.",
          "Prompt com defesa contra injeção: o texto do documento é tratado como dado. A chave da IA fica fora do repositório e dos logs."
        ],
        "tests": [
          "Backend com JUnit e MockMvc, incluindo concorrência do worker e o adapter do Gemini contra um servidor HTTP local. Frontend com Vitest e Testing Library, com um fluxo completo pela interface.",
          "Na cópia pública, passaram 95 testes de backend e 33 de frontend. O teste de integração com S3 não foi executado. Nenhum teste chama a API real do Gemini."
        ],
        "learn": [
          "Uma fila em banco atende bem um MVP e permite escalar para mais instâncias sem trocar de mecanismo.",
          "Resposta de IA é entrada não confiável: precisa de validação antes de ser gravada."
        ],
        "status": "MVP funcional de ponta a ponta, em desenvolvimento. Uma cópia revisada do código pode ser consultada no GitHub. A demonstração pública é simulada. A aplicação real não está aberta ao público. Não processa PDFs sem texto nativo (sem OCR), e o Gemini real ainda precisa de ajuste fino de parsing no uso contínuo.",
        "avail": [
          "Cópia pública",
          "Não divulgada",
          "Disponível",
          "Em desenvolvimento"
        ]
      }
    },
    "en": {
      "coverSubtitle": "PDF and AI",
      "status": "In development · public code",
      "tagline": "AI-assisted PDF review",
      "summary": "A tool in development to identify inconsistencies in PDFs using AI-assisted analysis.",
      "metaDesc": "A tool in development to identify inconsistencies in PDFs using AI-assisted analysis.",
      "ogDesc": "Personal project for identifying document inconsistencies through processing and AI.",
      "eyebrow": "AI & documents · CASE STUDY",
      "lead": "Personal project for identifying document inconsistencies through processing and AI.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Reduce repetitive checks in complex PDFs while retaining human review."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Workflow in development for PDF upload and validation, background processing through a persisted database queue and Gemini-assisted analysis with human review."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Java/Spring Boot backend, React frontend and PostgreSQL, with authentication, PDF validation, asynchronous processing, failure handling and structured AI response validation. A reviewed copy of the code is available on GitHub."
          ],
          "flow": [
            "PDF",
            "Queue",
            "AI"
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Validation of PDFs containing native text before storage.",
            "Persistent queue for asynchronous processing, failure handling and recovery of interrupted jobs.",
            "Structured findings by page, category, severity and recommendation, subject to human review.",
            "Individual history, status tracking, cancellation and deletion."
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "items": [
            "A PostgreSQL queue keeps the infrastructure simple without requiring a dedicated broker.",
            "Gemini response validation reduces the persistence of findings outside the expected format.",
            "The MVP does not process documents requiring OCR. AI does not replace human review."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "Documentation records backend tests with JUnit/MockMvc and frontend tests with Vitest, including concurrency, sessions and response validation. The demo uses prepared findings from a fictional document and does not run AI."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/pentefino/interface.png",
          "alt": "PenteFino landing page, without documents or user data.",
          "caption": "PenteFino landing page, without documents or user data."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "label": "Open simulated demo",
          "href": "/demo/pentefino/en/",
          "variant": "main"
        },
        {
          "type": "link",
          "label": "Code on GitHub",
          "href": "https://github.com/oenzoalmeida/pentefino-publico",
          "variant": "main"
        },
        {
          "type": "note",
          "text": "The demo is simulated. The real application is not publicly accessible."
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Checking long PDFs by hand means repeating the same checks page after page. PenteFino automates the first pass and leaves the final judgment to a person.",
        "flow": [
          "Sign-up and verified e-mail",
          "PDF upload and validation",
          "Queued job (PostgreSQL)",
          "Gemini analysis",
          "Findings validation",
          "Owner review"
        ],
        "rules": [
          "Individual accounts, with a verified e-mail before any upload.",
          "Native-text PDFs only, up to 20 MB and 200 pages. The file signature is checked, not just the declared type.",
          "Allowed states: CREATED, QUEUED, PROCESSING, then COMPLETED or FAILED. Cancellation is possible only before processing.",
          "Severities: INFO, LOW, MEDIUM, HIGH and CRITICAL. Each finding carries page, evidence, recommendation and confidence.",
          "The original document expires after 30 days. Metadata and results remain."
        ],
        "challenges": [
          [
            "Background processing without a message broker.",
            "A PostgreSQL table used as a queue, with SELECT ... FOR UPDATE SKIP LOCKED so two workers never take the same job."
          ],
          [
            "Jobs abandoned when the process restarts.",
            "A heartbeat per job and a periodic sweep that marks unresponsive jobs as FAILED."
          ],
          [
            "AI responses outside the expected format.",
            "A structural validator discards invalid findings, bounds confidence and page, and accepts at most 100 per audit."
          ]
        ],
        "security": [
          "Every query checks ownership. Another user's resource returns 404, without revealing that it exists.",
          "End-to-end CSRF, session rotation on login and session revocation after a password change.",
          "Per-IP and per-account rate limits on authentication and audit creation.",
          "The prompt defends against injection by treating document text as data. The AI key stays out of the repository and logs."
        ],
        "tests": [
          "Backend with JUnit and MockMvc, including worker concurrency and the Gemini adapter against a local HTTP server. Frontend with Vitest and Testing Library, including a full flow through the UI.",
          "The public copy passed 95 backend and 33 frontend tests. The S3 integration test was not run. No test calls the real Gemini API."
        ],
        "learn": [
          "A database-backed queue serves an MVP well and scales to more instances without changing the mechanism.",
          "AI output is untrusted input and needs validation before it is stored."
        ],
        "status": "Working end-to-end MVP, still in development. A reviewed copy of the code is available on GitHub. The public demo is simulated. The real application is not publicly accessible. It does not process PDFs without native text (no OCR), and the live Gemini integration may still need parsing adjustments.",
        "avail": [
          "Public copy",
          "Not published",
          "Available",
          "In development"
        ]
      }
    }
  },
  {
    "id": "queueflow",
    "name": "QueueDesk",
    "group": "authorial",
    "category": "backend",
    "applicationCategory": "BusinessApplication",
    "accent": "#34d399",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "queueflow/02-dashboard.png",
    "appAccess": true,
    "links": {
      "repo": "https://github.com/oenzoalmeida/queueflow",
      "live": "https://portfolio-enzo-almeida.pages.dev/demo/queuedesk/",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Abrir demonstração de atendimento",
        "en": "Open service desk demo"
      }
    },
    "cardTags": [
      "Java",
      "Spring Boot",
      "WebSocket",
      "React"
    ],
    "tags": [
      "Java 21",
      "Spring Boot",
      "WebSocket",
      "React",
      "PostgreSQL",
      "Flyway"
    ],
    "pt": {
      "coverSubtitle": "Atendimento em tempo real",
      "status": null,
      "tagline": "Atendimento em tempo real",
      "summary": "Sistema de filas e guichês com atualização instantânea entre atendimento, totem e display público.",
      "metaDesc": "Sistema de filas e guichês com atualização instantânea entre atendimento, totem e display público.",
      "ogDesc": "Sistema de filas e guichês com atualização instantânea entre atendimento, totem e display público.",
      "eyebrow": "Backend & sistemas · ESTUDO DE CASO",
      "lead": "Sistema de filas e guichês com atualização instantânea entre atendimento, totem e display público.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Sincronizar a chamada de senhas entre diferentes telas sem exigir recarregamento e sem misturar permissões de operadores."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "API Java/Spring Boot, comunicação WebSocket com STOMP/SockJS e interface React. O sistema separa áreas administrativas, operação e pontos públicos."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Guichês, emissão de senhas no totem e chamada na tela do atendente.",
            "Painel administrativo com indicadores e configuração da operação.",
            "Display público atualizado por eventos WebSocket."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Frontend React e TypeScript; backend Java 21 e Spring Boot; persistência em PostgreSQL com Flyway; autenticação JWT; comunicação WebSocket."
          ],
          "flow": [
            "React / totem / display",
            "REST + WebSocket",
            "Spring Boot",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Decisões e aprendizados",
          "items": [
            "Eventos WebSocket mantêm os painéis atualizados enquanto REST organiza os fluxos tradicionais.",
            "Papéis distintos controlam o acesso a configuração, atendimento e páginas públicas.",
            "Migrações de banco e testes E2E ajudam a tornar o sistema reproduzível."
          ]
        },
        {
          "heading": "Escopo e limitações",
          "paragraphs": [
            "A interface e a API são servidas na mesma origem. Totem e display não coletam dados pessoais dos clientes atendidos."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Capturas documentadas geradas pela suíte E2E",
          "Migrações Flyway e autenticação por papel",
          "Demonstração com conta de atendente descrita no README"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/queueflow/02-dashboard.png",
          "alt": "Painel do QueueDesk com indicadores de atendimento e a tabela das últimas senhas",
          "caption": "Captura da interface do QueueDesk."
        },
        {
          "src": "/assets/projects/queueflow/03-totem.png",
          "alt": "Totem do QueueDesk com a escolha entre Atendimento Geral e Financeiro",
          "caption": "Captura da interface do QueueDesk."
        },
        {
          "src": "/assets/projects/queueflow/04-totem-senha.png",
          "alt": "Totem do QueueDesk exibindo a senha emitida A001 e o botão para emitir outra",
          "caption": "Captura da interface do QueueDesk."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/queuedesk/",
          "label": "Abrir demonstração de atendimento"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://queueflow-backend-oe.azurewebsites.net",
          "label": "Abrir aplicação (com login)"
        },
        {
          "type": "note",
          "text": "A demonstração usa senhas fictícias no navegador e não se conecta à aplicação real."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/queueflow",
          "label": "Código no GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Em balcões de atendimento, o cliente espera sem saber quando será chamado e o atendente chama senhas em telas separadas. O QueueDesk reúne totem, guichê, painel e display numa fila que todos veem atualizada ao mesmo tempo.",
        "flow": [
          "Totem emite a senha",
          "API grava a senha na fila",
          "Atendente chama no guichê",
          "Evento STOMP por WebSocket",
          "Display público atualiza"
        ],
        "rules": [
          "Três perfis: ADMIN configura a operação, ATTENDANT atende e as rotas de totem e display são públicas.",
          "A conta administrativa nasce por bootstrap interno do backend, sem credencial pública.",
          "A política de chamada de senhas é coberta por testes de backend."
        ],
        "challenges": [
          [
            "Manter várias telas sincronizadas sem recarregar.",
            "WebSocket com STOMP e SockJS para os eventos, e REST para os fluxos convencionais."
          ],
          [
            "Não misturar permissões de operador, administrador e público.",
            "Autorização por papel com JWT no backend e rotas públicas restritas a totem e display."
          ],
          [
            "Publicar interface e API de forma simples e consistente.",
            "Segundo o README, interface e API são servidas pela mesma origem no Azure App Service."
          ]
        ],
        "security": [
          "Senhas guardadas apenas como hash e JWT com segredo obrigatório no perfil de produção.",
          "Totem e display são públicos por desenho e não coletam dados pessoais de quem é atendido.",
          "Termos de Uso e Política de Privacidade acessíveis a partir do login."
        ],
        "tests": [
          "Backend com testes de integração e da política de chamada, rodando com ./mvnw test no CI a cada push.",
          "Frontend com Vitest e Testing Library (erros da API, rótulos de status e login). As capturas de tela do repositório saem da suíte E2E."
        ],
        "learn": [
          "Tempo real pede um desenho de eventos, não só endpoints: definir quais telas ouvem quais eventos simplificou o resto.",
          "Migrações Flyway e E2E tornam a demonstração reproduzível."
        ],
        "status": "Hospedagem conforme a documentação do repositório: publicada no Azure App Service com PostgreSQL gerenciado (Aiven). A demonstração do portfólio roda separadamente, sem conexão com o Azure.",
        "avail": [
          "Público",
          "Acesso com login",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Real-time service",
      "status": null,
      "tagline": "Real-time service queues",
      "summary": "Queue and service desk system with instant updates across service stations, kiosks and public displays.",
      "metaDesc": "Queue and service desk system with instant updates across service stations, kiosks and public displays.",
      "ogDesc": "Queue and service desk system with instant updates across service stations, kiosks and public displays.",
      "eyebrow": "Backend & systems · CASE STUDY",
      "lead": "Queue and service desk system with instant updates across service stations, kiosks and public displays.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Synchronize ticket calls across screens without requiring reloads or mixing operator permissions."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Java/Spring Boot API, WebSocket communication with STOMP/SockJS and a React interface. Administrative, operational and public areas are separated."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Service counters, ticket issuance at kiosks and calls on attendant screens.",
            "Administration dashboard with operational metrics and configuration.",
            "Public display updated through WebSocket events."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "React and TypeScript frontend, Java 21 and Spring Boot backend, PostgreSQL persistence with Flyway, JWT authentication and WebSocket communication."
          ],
          "flow": [
            "React / kiosk / display",
            "REST + WebSocket",
            "Spring Boot",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Decisions and lessons learned",
          "items": [
            "WebSocket events keep displays updated, while REST handles conventional workflows.",
            "Distinct roles govern access to configuration, service operations and public pages.",
            "Database migrations and end-to-end tests improve reproducibility."
          ]
        },
        {
          "heading": "Scope and limitations",
          "paragraphs": [
            "The interface and API share the same origin. Kiosks and displays do not collect customers' personal data."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Documented screenshots generated by the E2E suite",
          "Flyway migrations and role-based authentication",
          "Service operator demo account documented in the README"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/queueflow/02-dashboard.png",
          "alt": "QueueDesk dashboard with service indicators and a table of the latest tickets",
          "caption": "Interface screenshot from QueueDesk."
        },
        {
          "src": "/assets/projects/queueflow/03-totem.png",
          "alt": "QueueDesk kiosk with a choice between General Service and Financial",
          "caption": "Interface screenshot from QueueDesk."
        },
        {
          "src": "/assets/projects/queueflow/04-totem-senha.png",
          "alt": "QueueDesk kiosk showing issued ticket A001 and a button to issue another",
          "caption": "Interface screenshot from QueueDesk."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/queuedesk/en/",
          "label": "Open service desk demo"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://queueflow-backend-oe.azurewebsites.net",
          "label": "Open application (sign-in required)"
        },
        {
          "type": "note",
          "text": "The demo runs in your browser with fictional tickets. It never connects to the live application."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/queueflow",
          "label": "Source on GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "At service counters, customers wait without knowing when they will be called, and attendants call tickets from separate screens. QueueDesk joins kiosk, counter, dashboard and display into one queue that everyone sees updated at the same time.",
        "flow": [
          "Kiosk issues the ticket",
          "API stores it in the queue",
          "Attendant calls it at the counter",
          "STOMP event over WebSocket",
          "Public display updates"
        ],
        "rules": [
          "Three profiles: ADMIN configures operations, ATTENDANT serves, and kiosk and display routes are public.",
          "The administrator account is created by an internal backend bootstrap, with no public credential.",
          "The ticket-calling policy is covered by backend tests."
        ],
        "challenges": [
          [
            "Keeping several screens in sync without reloading.",
            "WebSocket with STOMP and SockJS for events, and REST for conventional flows."
          ],
          [
            "Not mixing operator, administrator and public permissions.",
            "Role-based authorization with JWT on the backend and public routes limited to kiosk and display."
          ],
          [
            "Publishing interface and API in a simple, consistent way.",
            "Per the README, interface and API are served from the same origin on Azure App Service."
          ]
        ],
        "security": [
          "Passwords stored only as hashes, and a mandatory JWT secret in the production profile.",
          "Kiosk and display are public by design and collect no personal data from people being served.",
          "Terms of Use and Privacy Policy are reachable from the login page."
        ],
        "tests": [
          "Backend integration tests and ticket-calling policy tests, run with ./mvnw test in CI on every push.",
          "Frontend tests with Vitest and Testing Library (API errors, status labels and login). The repository screenshots come from the E2E suite."
        ],
        "learn": [
          "Real time calls for an event design, not just endpoints: deciding which screens listen to which events simplified the rest.",
          "Flyway migrations and E2E tests make the demo reproducible."
        ],
        "status": "Hosting as documented in the repository: published on Azure App Service with managed PostgreSQL (Aiven). The portfolio demo runs separately and does not connect to Azure.",
        "avail": [
          "Public",
          "Sign-in required",
          "Available",
          "Published"
        ]
      }
    }
  },
  {
    "id": "conferevision",
    "name": "ConfereVision",
    "group": "academic",
    "category": "ia",
    "applicationCategory": "UtilitiesApplication",
    "accent": "#22d3ee",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "conferevision/entrada.png",
    "appAccess": true,
    "links": {
      "repo": "https://github.com/oenzoalmeida/ConfereVision",
      "live": "https://portfolio-enzo-almeida.pages.dev/demo/conferevision/",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Demonstração simulada",
        "en": "Simulated demo"
      }
    },
    "cardTags": [
      "Python",
      "Django",
      "OpenCV",
      "YOLOX"
    ],
    "tags": [
      "Python",
      "Django",
      "OpenCV",
      "YOLOX",
      "PostgreSQL"
    ],
    "pt": {
      "coverSubtitle": "Conferência visual",
      "status": null,
      "tagline": "Projeto acadêmico · Processamento de Imagens",
      "summary": "Conferência de kits por imagem e vídeo, comparando objetos detectados com quantidades esperadas.",
      "metaDesc": "Conferência de kits por imagem e vídeo, comparando objetos detectados com quantidades esperadas.",
      "ogDesc": "Conferência de kits por imagem e vídeo, comparando objetos detectados com quantidades esperadas.",
      "eyebrow": "PROJETO ACADÊMICO · PROCESSAMENTO DE IMAGENS · UNIP 2026/2",
      "lead": "Conferência de kits por imagem e vídeo, comparando objetos detectados com quantidades esperadas.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Ajudar a identificar faltas e excedentes em conferências visuais que costumam exigir revisão manual."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "O usuário configura a composição esperada de um kit, envia mídia e recebe uma comparação das detecções com os itens previstos."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Cadastro da composição esperada de kits.",
            "Análise de imagens e amostras de vídeo no servidor.",
            "Comparação de quantidades, histórico individual e exportação."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Python e Django com PostgreSQL; inferência no servidor usando OpenCV DNN e YOLOX-s ONNX em CPU."
          ],
          "flow": [
            "Envio de imagem ou vídeo",
            "Django",
            "OpenCV + YOLOX",
            "Comparação e revisão"
          ]
        },
        {
          "heading": "Decisões e aprendizados",
          "items": [
            "A inferência roda no servidor, sem depender de uma API de IA paga.",
            "Resultados exigem interpretação humana porque a detecção está sujeita a falsos positivos e negativos.",
            "Históricos e imagens anotadas têm isolamento por usuário."
          ]
        },
        {
          "heading": "Escopo e limitações",
          "paragraphs": [
            "A análise depende das categorias reconhecidas pelo modelo. Os resultados exigem revisão humana."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Modelo YOLOX-s documentado",
          "Fluxo de análise de imagem e vídeo",
          "Testes de visão disponíveis no repositório"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/conferevision/entrada.png",
          "alt": "Tela de entrada do ConfereVision com campos de usuário e senha",
          "caption": "Captura da interface do ConfereVision."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/conferevision/",
          "label": "Abrir demonstração simulada"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://conferevision.vercel.app",
          "label": "Abrir aplicação (com login)"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/ConfereVision",
          "label": "Código no GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Conferir à mão se um kit tem todos os itens leva tempo e falha por esquecimento. O ConfereVision compara o que a foto ou o vídeo mostra com a composição esperada do kit.",
        "flow": [
          "Cadastro do kit (item e quantidade)",
          "Envio de foto ou vídeo",
          "Detecção com YOLOX-s (OpenCV)",
          "Comparação com o esperado",
          "Faltas, excessos e histórico"
        ],
        "rules": [
          "Foto JPEG ou PNG até 16 MP e 30 MB, com correção de orientação EXIF.",
          "Vídeo até 30 MB, só os primeiros 15 segundos, com uma amostra por segundo. A aprovação exige as três últimas amostras compatíveis.",
          "Detecção com limiar de confiança 0,45 e 26 categorias disponíveis para compor um kit.",
          "Limite de análises por usuário e de tentativas de login."
        ],
        "challenges": [
          [
            "Detectar objetos sem serviço de IA pago.",
            "Modelo YOLOX-s ONNX do OpenCV Zoo rodando em CPU no servidor, baixado com verificação de SHA-256."
          ],
          [
            "Rodar inferência em hospedagem serverless.",
            "Segundo o README, função Python na Vercel com o modelo embarcado e PostgreSQL persistente no Neon."
          ],
          [
            "Não prometer mais do que o modelo entrega.",
            "Faltas e excessos são tratados como indício para revisão. O README documenta um caso em que a colher não foi detectada e outro sem nenhuma detecção."
          ]
        ],
        "security": [
          "Cada usuário só vê seus kits, análises e imagens anotadas, com verificação de titularidade no servidor.",
          "Cadastro público cria apenas usuários comuns. Recuperação de senha por código secreto rotativo.",
          "Segundo o README, a aplicação não inicia em produção sem SECRET_KEY e DATABASE_URL."
        ],
        "tests": [
          "16 testes de aplicação e segurança (python manage.py test core) e testes de visão com fluxo geométrico, segundo o README.",
          "Os exemplos do repositório são pontuais e não representam uma medida de precisão."
        ],
        "learn": [
          "A parte difícil de visão computacional em produto é comunicar a incerteza ao usuário.",
          "Separar o pipeline de detecção (vision.py, detector.py) da camada Django facilitou testar cada parte."
        ],
        "status": "Aplicação publicada e com endpoint de saúde. Não há validação de precisão para uso comercial. A detecção depende das classes reconhecidas pelo modelo.",
        "avail": [
          "Público",
          "Acesso com login",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Visual inspection",
      "status": null,
      "tagline": "Academic project · Image Processing",
      "summary": "Kit verification from images and video, comparing detected objects with expected quantities.",
      "metaDesc": "Kit verification from images and video, comparing detected objects with expected quantities.",
      "ogDesc": "Kit verification from images and video, comparing detected objects with expected quantities.",
      "eyebrow": "ACADEMIC PROJECT · IMAGE PROCESSING · UNIP 2026/2",
      "lead": "Kit verification from images and video, comparing detected objects with expected quantities.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Help identify missing and extra items in visual checks that usually require manual review."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Users configure the expected kit contents, upload media and compare detections against expected items."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Expected kit composition configuration.",
            "Server-side image and video sample analysis.",
            "Quantity comparison, individual history and export."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Python and Django with PostgreSQL; server-side inference using OpenCV DNN and YOLOX-s ONNX on CPU."
          ],
          "flow": [
            "Image or video upload",
            "Django",
            "OpenCV + YOLOX",
            "Comparison and review"
          ]
        },
        {
          "heading": "Decisions and lessons learned",
          "items": [
            "Inference runs on the server without requiring a paid AI API.",
            "Results require human interpretation because detection can produce false positives and negatives.",
            "History and annotated images are isolated by user."
          ]
        },
        {
          "heading": "Scope and limitations",
          "paragraphs": [
            "Analysis depends on the categories recognized by the model. Results require human review."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Documented YOLOX-s model",
          "Image and video analysis workflow",
          "Computer vision tests available in the repository"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/conferevision/entrada.png",
          "alt": "ConfereVision sign-in screen with username and password fields",
          "caption": "Interface screenshot from ConfereVision."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/conferevision/en/",
          "label": "Open simulated demo"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://conferevision.vercel.app",
          "label": "Open application (sign-in required)"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/ConfereVision",
          "label": "Source on GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Checking by hand whether a kit has every item takes time and fails through oversight. ConfereVision compares what a photo or video shows with the kit's expected composition.",
        "flow": [
          "Kit setup (item and quantity)",
          "Photo or video upload",
          "Detection with YOLOX-s (OpenCV)",
          "Comparison with expected",
          "Missing and extra items, history"
        ],
        "rules": [
          "JPEG or PNG photos up to 16 MP and 30 MB, with EXIF orientation fix.",
          "Video up to 30 MB, first 15 seconds only, one sample per second. Approval requires the last three samples to match.",
          "Detection with a 0.45 confidence threshold and 26 categories available to compose a kit.",
          "Per-user analysis limit and login attempt limit."
        ],
        "challenges": [
          [
            "Detecting objects without a paid AI service.",
            "A YOLOX-s ONNX model from OpenCV Zoo running on CPU on the server, downloaded with SHA-256 verification."
          ],
          [
            "Running inference on serverless hosting.",
            "Per the README, a Python function on Vercel with the embedded model and persistent PostgreSQL on Neon."
          ],
          [
            "Not promising more than the model delivers.",
            "Missing and extra items are treated as hints for review. The README documents a case where the spoon was not detected and another with no detection at all."
          ]
        ],
        "security": [
          "Each user sees only their own kits, analyses and annotated images, with ownership checks on the server.",
          "Public sign-up creates regular users only. Password recovery uses a rotating secret code.",
          "Per the README, the app refuses to start in production without SECRET_KEY and DATABASE_URL."
        ],
        "tests": [
          "16 application and security tests (python manage.py test core) and vision tests with a geometric flow, per the README.",
          "The repository examples are spot checks and do not measure accuracy."
        ],
        "learn": [
          "The hard part of computer vision in a product is communicating uncertainty to the user.",
          "Separating the detection pipeline (vision.py, detector.py) from the Django layer made each part easier to test."
        ],
        "status": "Published, with a health endpoint. Accuracy has not been validated for commercial use. Detection depends on the classes the model recognizes.",
        "avail": [
          "Public",
          "Sign-in required",
          "Available",
          "Published"
        ]
      }
    }
  },
  {
    "id": "syncflow",
    "name": "JobRelay",
    "group": "authorial",
    "category": "web",
    "applicationCategory": "BusinessApplication",
    "accent": "#f59e0b",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "syncflow/desktop-visao-geral.png",
    "appAccess": false,
    "links": {
      "repo": "https://github.com/oenzoalmeida/syncflow",
      "live": "https://syncflow-demo-oe-bzgygpc9h0hub0h5.brazilsouth-01.azurewebsites.net",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Acessar aplicação",
        "en": "Open application"
      }
    },
    "cardTags": [
      "Node.js",
      "TypeScript",
      "React",
      "PostgreSQL"
    ],
    "tags": [
      "Node.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Filas"
    ],
    "pt": {
      "coverSubtitle": "Fila de tarefas distribuída",
      "status": null,
      "tagline": "Processamento de tarefas com Postgres",
      "summary": "Plataforma distribuída de processamento de tarefas: filas com prioridades, agendamento, retentativas com backoff e workers em múltiplos processos, usando o PostgreSQL como única infraestrutura de fila.",
      "metaDesc": "JobRelay: plataforma distribuída de processamento de tarefas com Node, TypeScript, React e PostgreSQL como fila. Filas com prioridades, agendamento, retentativas, DLQ e painel responsivo. Demonstração pública.",
      "ogDesc": "Plataforma distribuída de processamento de tarefas com PostgreSQL como única infraestrutura de fila. Node,…35140 tokens truncated…n and persistence of one scenario per user."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "JavaScript web interface and Express API with PostgreSQL persistence."
          ],
          "flow": [
            "JavaScript interface",
            "Express API",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "paragraphs": [
            "Values are estimates and exclude some components of real electricity bills. The README reports temporary unavailability of demo credentials."
          ]
        },
        {
          "heading": "Project status",
          "paragraphs": [
            "Public source code."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "Documentation describes calculation, security and concurrency-control tests."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/consumo-energia/simulador.png",
          "alt": "Energy consumption simulator with consumption per appliance and a list of registered appliances (demo data)",
          "caption": "Existing documented interface."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Public source code."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/consumo-energia",
          "label": "Code on GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/energylab/en/",
          "label": "Open energy demo"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://consumo-energia-backend.vercel.app",
          "label": "Open application (sign-in required)"
        },
        {
          "type": "note",
          "text": "The portfolio demo compares energy use without signing in. The original application’s demo account remains unavailable."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "EnergyLab began in 2025 as an academic project on energy consumption. It was rebuilt in 2026: version 2.0 was recorded on GitHub on July 30, 2026. The simulator compares devices under the same usage conditions: a 60 W device used four hours a day consumes 7.2 kWh in 30 days; a 9 W device under the same assumptions consumes 1.08 kWh. These are illustrative values, not a real utility bill.",
        "flow": [
          "Appliances and tariff",
          "kWh calculation",
          "Monthly and annual cost",
          "Top consumer"
        ],
        "rules": [
          "Monthly kWh from power, hours and days of use.",
          "One scenario per account, saved per user, with optimistic versioning.",
          "The administrator lists accounts and activates or deactivates them, with no access to the simulation."
        ],
        "challenges": [
          [
            "Preventing two tabs from overwriting the scenario.",
            "Optimistic versioning on the backend, covered by tests."
          ],
          [
            "Storing passwords safely.",
            "scrypt hashes with random salt and constant-time comparison."
          ]
        ],
        "security": [
          "JWT sessions in HttpOnly, Secure, SameSite cookies, restricted CORS and parameterized queries.",
          "Permanent account deletion from the interface."
        ],
        "tests": [
          "CI runs frontend calculation tests and, on the backend with PostgreSQL 16, security, rate limiter, password change and optimistic versioning tests."
        ],
        "learn": [
          "Pure, testable calculation keeps the interface thin."
        ],
        "status": "Academic project evolved. Hosting as documented in the repository: frontend on Firebase Hosting, backend on Vercel and PostgreSQL on Neon. The repository documentation states that the demo account is temporarily unavailable.",
        "avail": [
          "Public",
          "App online, no demo account",
          "Available",
          "Published"
        ]
      }
    }
  },
  {
    "id": "calculadora-python",
    "name": "NumeriLab",
    "group": "academic",
    "category": "web",
    "applicationCategory": "UtilitiesApplication",
    "accent": "#d6c9a8",
    "isPrivate": false,
    "hasCompactAccess": false,
    "coverSource": "calculadora-python/calculadora-web.png",
    "appAccess": false,
    "links": {
      "repo": "https://github.com/oenzoalmeida/calculadora-python",
      "live": "https://oenzoa-calculadora.web.app",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Abrir NumeriLab",
        "en": "Open NumeriLab"
      }
    },
    "cardTags": [
      "Python",
      "Tkinter",
      "JavaScript"
    ],
    "tags": [
      "Python",
      "Tkinter",
      "JavaScript"
    ],
    "pt": {
      "coverSubtitle": "Cálculo científico na web e no desktop",
      "status": null,
      "tagline": "Projeto acadêmico",
      "summary": "Laboratório de cálculo científico e métodos numéricos com versão web e interface Tkinter.",
      "metaDesc": "Laboratório de cálculo científico e métodos numéricos com versão web e interface Tkinter.",
      "ogDesc": "Laboratório de cálculo científico e métodos numéricos com versão web e interface Tkinter.",
      "eyebrow": "Projeto acadêmico · ESTUDO DE CASO",
      "lead": "Laboratório de cálculo científico e métodos numéricos com versão web e interface Tkinter.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Mostrar como os métodos numéricos se comportam, além de apenas devolver um resultado."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "A calculadora original ganhou acesso aos 12 métodos no Tkinter. A versão web reúne seis módulos, da aritmética aos gráficos e experimentos."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Calculadoras básica e científica.",
            "Álgebra linear, métodos numéricos e gráficos de funções.",
            "Experimentos para comparar métodos e interpretar os resultados."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Os algoritmos numéricos têm implementações em JavaScript no navegador e em Python no repositório. Os cálculos na web não exigem conta nem servidor de aplicação."
          ],
          "flow": [
            "Métodos em Python",
            "Implementações em JavaScript",
            "Laboratório web"
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "paragraphs": [
            "Um resíduo pequeno não garante uma solução precisa quando o problema é mal condicionado. A plataforma expõe as métricas separadamente."
          ]
        },
        {
          "heading": "Situação do projeto",
          "paragraphs": [
            "Código público e laboratório web no ar. A versão desktop original está preservada no repositório."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "No experimento Hilbert 8×8, o resíduo relativo foi 4,643 × 10⁻¹⁸, enquanto o erro relativo da solução foi 1,010 × 10⁻⁸. A diferença mostra por que a validação precisa acompanhar as duas medidas."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/calculadora-python/calculadora-web.png",
          "alt": "Calculadora web com visor, teclado numérico e painel de histórico",
          "caption": "Calculadora web básica documentada no projeto."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Laboratório web publicado e versão desktop instalável pelo repositório."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/calculadora-python",
          "label": "Código no GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "https://oenzoa-calculadora.web.app",
          "label": "Abrir NumeriLab"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/calculadora-python/blob/0b0509037e9325b7c5ae2031b91be8dabd0f0af0/web/docs/EXPERIMENTOS.md#L67-L79",
          "label": "Experimento Hilbert no código publicado"
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "A calculadora original ganhou acesso aos 12 métodos no Tkinter. A versão web reúne seis módulos, da aritmética aos gráficos e experimentos.",
        "flow": [
          "Escolha do problema",
          "Cálculo no navegador",
          "Leitura das métricas",
          "Comparação entre métodos"
        ],
        "rules": [
          "Os módulos distinguem a solução calculada do resíduo do sistema.",
          "Experimentos usam parâmetros reproduzíveis e documentam seus limites."
        ],
        "challenges": [
          [
            "Distinguir resíduo de erro na solução.",
            "O caso Hilbert usa uma solução conhecida para tornar a diferença mensurável."
          ]
        ],
        "security": [
          "Cálculos executados no navegador, sem conta."
        ],
        "tests": [
          "São executadas suítes Python e JavaScript, incluindo comparações numéricas com referências independentes."
        ],
        "learn": [
          "Em sistemas mal condicionados, uma métrica isolada pode dar uma impressão errada da precisão."
        ],
        "status": "Laboratório web publicado e versão desktop instalável pelo repositório.",
        "avail": [
          "Público",
          "Disponível",
          "Disponível",
          "Concluído"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Scientific computing on web and desktop",
      "status": null,
      "tagline": "Academic project",
      "summary": "Scientific computing and numerical methods lab with a web version and a Tkinter interface.",
      "metaDesc": "Scientific computing and numerical methods lab with a web version and a Tkinter interface.",
      "ogDesc": "Scientific computing and numerical methods lab with a web version and a Tkinter interface.",
      "eyebrow": "Academic project · CASE STUDY",
      "lead": "Scientific computing and numerical methods lab with a web version and a Tkinter interface.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Show how numerical methods behave, rather than only returning a result."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "The original calculator now opens all 12 methods in Tkinter. The browser version offers six modules, from arithmetic to graphs and numerical experiments."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Basic and scientific calculators.",
            "Linear algebra, numerical methods and function plots.",
            "Experiments for comparing methods and interpreting results."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "The numerical algorithms have JavaScript implementations in the browser and Python implementations in the repository. Web calculations need neither an account nor an application server."
          ],
          "flow": [
            "Python methods",
            "JavaScript implementations",
            "Web lab"
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "paragraphs": [
            "A small residual does not guarantee an accurate solution when the problem is ill-conditioned. The lab presents these metrics separately."
          ]
        },
        {
          "heading": "Project status",
          "paragraphs": [
            "Public source code and a live web lab. The original desktop version is preserved in the repository."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "In the 8×8 Hilbert experiment, the relative residual was 4.643 × 10⁻¹⁸, while the relative solution error was 1.010 × 10⁻⁸. That difference shows why validation should track both measures."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/calculadora-python/calculadora-web.png",
          "alt": "Web calculator with display, number pad and history panel",
          "caption": "Basic web calculator documented in the project."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "The web lab is live, and the desktop edition is installable from the repository."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/calculadora-python",
          "label": "Code on GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "https://oenzoa-calculadora.web.app",
          "label": "Open NumeriLab"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/calculadora-python/blob/0b0509037e9325b7c5ae2031b91be8dabd0f0af0/web/docs/EXPERIMENTOS.md#L67-L79",
          "label": "Hilbert experiment in the published source"
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "The original calculator now opens all 12 methods in Tkinter. The browser version offers six modules, from arithmetic to graphs and numerical experiments.",
        "flow": [
          "Choose a problem",
          "Compute in the browser",
          "Read the metrics",
          "Compare methods"
        ],
        "rules": [
          "Modules distinguish the computed solution from the system residual.",
          "Experiments use reproducible parameters and document their limits."
        ],
        "challenges": [
          [
            "Distinguishing residual from solution error.",
            "The Hilbert case uses a known solution to make the difference measurable."
          ]
        ],
        "security": [
          "Calculations run in the browser without an account."
        ],
        "tests": [
          "Python and JavaScript test suites include numerical comparisons against independent references."
        ],
        "learn": [
          "For ill-conditioned systems, a single metric can give the wrong impression of accuracy."
        ],
        "status": "The web lab is live, and the desktop edition is installable from the repository.",
        "avail": [
          "Public",
          "Available",
          "Available",
          "Completed"
        ]
      }
    }
  },
  {
    "id": "tls-lab",
    "name": "TLS Lab",
    "group": "academic",
    "category": "backend",
    "applicationCategory": "EducationalApplication",
    "accent": "#a3e6c8",
    "isPrivate": true,
    "hasCompactAccess": false,
    "appAccess": false,
    "links": {
      "repo": null,
      "live": null,
      "liveLabel": null
    },
    "cardTags": [
      "Python",
      "HTTP",
      "TLS"
    ],
    "tags": [
      "Python",
      "OpenSSL",
      "HTTP",
      "TLS"
    ],
    "pt": {
      "coverSubtitle": "Segurança em redes",
      "status": "Validação local",
      "tagline": "Segurança em redes",
      "summary": "Uma comparação entre HTTP e HTTPS para mostrar o que a criptografia protege durante a comunicação.",
      "metaDesc": "Uma comparação entre HTTP e HTTPS para mostrar o que a criptografia protege durante a comunicação.",
      "ogDesc": "Uma comparação entre HTTP e HTTPS para mostrar o que a criptografia protege durante a comunicação.",
      "eyebrow": "PROJETO ACADÊMICO · SEGURANÇA EM REDES · UNIP 2026/1",
      "lead": "Uma comparação entre HTTP e HTTPS para mostrar o que a criptografia protege durante a comunicação.",
      "sections": [
        {
          "heading": "A pergunta",
          "paragraphs": [
            "Ao abrir uma página, quem observa o tráfego consegue ler o que foi enviado? O TLS Lab responde com a mesma página transmitida por HTTP e HTTPS, usando apenas uma mensagem fictícia."
          ]
        },
        {
          "heading": "O que o teste mostrou",
          "paragraphs": [
            "Em HTTP, o texto fictício aparece legível. Em HTTPS, não aparece em claro nos registros TLS. O cliente que valida o certificado recebe a mesma resposta depois de decifrá-la."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Exibir a mesma página de teste em HTTP e HTTPS.",
            "Comparar o marcador no conteúdo em claro e nos registros cifrados."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Servidor Python em duas portas. O cliente verifica o certificado antes de receber a resposta HTTPS."
          ],
          "flow": [
            "Gerar a mesma resposta",
            "Comparar HTTP e TLS 1.3",
            "Verificar a resposta no cliente"
          ]
        },
        {
          "heading": "Como foi verificado",
          "paragraphs": [
            "O servidor Python entregou a mesma página pelos dois protocolos. O OpenSSL negociou TLS 1.3 em memória para comparar os bytes. Quatro testes locais passaram, incluindo a rejeição de um certificado sem confiança ou com identidade incorreta."
          ]
        },
        {
          "heading": "O que falta validar",
          "paragraphs": [
            "O laboratório roda localmente. A captura entre duas máquinas isoladas com Kali e Wireshark está prevista, mas ainda não foi realizada. O estudo de caso não executa o laboratório online."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Quatro testes passaram: escopo de escuta, HTTP e HTTPS, identidade do certificado e comparação dos bytes TLS."
        ]
      },
      "screenshots": [],
      "asideBlocks": [],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Ao abrir uma página, quem observa o tráfego consegue ler o que foi enviado? O TLS Lab responde com a mesma página transmitida por HTTP e HTTPS, usando apenas uma mensagem fictícia.",
        "flow": [
          "Gerar a mesma resposta",
          "Comparar HTTP e TLS 1.3",
          "Verificar a resposta no cliente"
        ],
        "rules": [
          "Somente dados fictícios e infraestrutura própria."
        ],
        "challenges": [
          [
            "Isolar o efeito da criptografia.",
            "A página e o marcador são idênticos nos dois protocolos."
          ]
        ],
        "security": [
          "O teste não usa sistemas externos nem dados pessoais."
        ],
        "tests": [
          "Quatro testes passaram: escopo de escuta, HTTP e HTTPS, identidade do certificado e comparação dos bytes TLS."
        ],
        "learn": [
          "O TLS protege o conteúdo em trânsito, mas não apaga metadados como endereços e portas."
        ],
        "status": "O laboratório roda localmente. A captura entre duas máquinas isoladas com Kali e Wireshark está prevista, mas ainda não foi realizada. O estudo de caso não executa o laboratório online.",
        "avail": [
          "Estudo de caso público",
          "Sem laboratório online",
          "Disponível",
          "Protótipo validado localmente"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Network security",
      "status": "Locally tested",
      "tagline": "Network security",
      "summary": "A comparison of HTTP and HTTPS that shows what encryption protects in transit.",
      "metaDesc": "A comparison of HTTP and HTTPS that shows what encryption protects in transit.",
      "ogDesc": "A comparison of HTTP and HTTPS that shows what encryption protects in transit.",
      "eyebrow": "ACADEMIC PROJECT · NETWORK SECURITY · UNIP 2026/1",
      "lead": "A comparison of HTTP and HTTPS that shows what encryption protects in transit.",
      "sections": [
        {
          "heading": "The question",
          "paragraphs": [
            "Can someone observing traffic read a page as it travels? TLS Lab answers by sending the same page over HTTP and HTTPS using a dummy message."
          ]
        },
        {
          "heading": "What the test showed",
          "paragraphs": [
            "The dummy text is readable over HTTP. It does not appear in plaintext in the TLS records. The client that validates the certificate gets the same response after decoding it."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Serve the same test page over HTTP and HTTPS.",
            "Compare the marker in plaintext and encrypted records."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "A Python server listens on two ports. The client checks the certificate before receiving the HTTPS response."
          ],
          "flow": [
            "Generate the same response",
            "Compare HTTP and TLS 1.3",
            "Verify the response in the client"
          ]
        },
        {
          "heading": "How it was verified",
          "paragraphs": [
            "The Python server served the same page over both protocols. OpenSSL negotiated TLS 1.3 in memory so the bytes could be compared. Four local tests passed, including rejection of untrusted and wrong-identity certificates."
          ]
        },
        {
          "heading": "What remains to be tested",
          "paragraphs": [
            "The lab runs locally. Packet capture between two isolated machines with Kali and Wireshark is planned but has not been performed. This case study does not run the lab online."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Four tests passed: bind scope, HTTP and HTTPS, certificate identity, and comparison of TLS bytes."
        ]
      },
      "screenshots": [],
      "asideBlocks": [],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Can someone observing traffic read a page as it travels? TLS Lab answers by sending the same page over HTTP and HTTPS using a dummy message.",
        "flow": [
          "Generate the same response",
          "Compare HTTP and TLS 1.3",
          "Verify the response in the client"
        ],
        "rules": [
          "Only dummy data and infrastructure under the operator’s control."
        ],
        "challenges": [
          [
            "Isolate the effect of encryption.",
            "Both protocols use the same page and marker."
          ]
        ],
        "security": [
          "The test uses no external systems or personal data."
        ],
        "tests": [
          "Four tests passed: bind scope, HTTP and HTTPS, certificate identity, and comparison of TLS bytes."
        ],
        "learn": [
          "TLS protects the content in transit, but not metadata such as addresses and ports."
        ],
        "status": "The lab runs locally. Packet capture between two isolated machines with Kali and Wireshark is planned but has not been performed. This case study does not run the lab online.",
        "avail": [
          "Public case study",
          "No online lab",
          "Available",
          "Locally tested prototype"
        ]
      }
    }
  }
];

export const projectsById = Object.fromEntries(projects.map((project) => [project.id, project]));
