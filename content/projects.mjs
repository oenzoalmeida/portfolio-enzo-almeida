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
      "ogDesc": "Plataforma distribuída de processamento de tarefas com PostgreSQL como única infraestrutura de fila. Node, TypeScript e React.",
      "eyebrow": "Backend & produto · ESTUDO DE CASO",
      "lead": "Plataforma distribuída de processamento de tarefas, com o PostgreSQL como única infraestrutura de fila (FOR UPDATE SKIP LOCKED, sem Redis nem RabbitMQ). Demonstração pública com contas de operação e leitura; a primeira requisição após um período parado pode demorar.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Processar tarefas em segundo plano com garantias claras de entrega, concorrência controlada e recuperação de falhas, sem adicionar infraestrutura além do banco de dados."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Fila persistente no próprio PostgreSQL com FOR UPDATE SKIP LOCKED, workers em múltiplos processos e um painel web para criar, acompanhar e reprocessar tarefas."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Filas com prioridades, agendamento e limite de concorrência por fila.",
            "Chave de idempotência, retentativas com backoff exponencial, timeout e heartbeat com lease.",
            "Recuperação de tarefas abandonadas, fila de falhas (DLQ) e reprocessamento controlado.",
            "Histórico de execuções, logs estruturados, usuários com papéis e isolamento por organização.",
            "API documentada (OpenAPI) e painel responsivo."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "API em Node e TypeScript, painel em React e PostgreSQL como fila e banco de dados. A entrega é pelo menos uma vez (at-least-once); a idempotência do efeito depende do handler, e isso está documentado."
          ],
          "flow": [
            "Painel React",
            "API Node + TypeScript",
            "Fila no PostgreSQL (SKIP LOCKED)",
            "Workers em múltiplos processos"
          ]
        },
        {
          "heading": "Decisões e aprendizados",
          "items": [
            "Postgres como única infraestrutura de fila reduz peças móveis sem abrir mão de concorrência segura.",
            "A garantia declarada é at-least-once; exactly-once não é prometido.",
            "Somente tipos de tarefa predefinidos e seguros são executados; nenhum código arbitrário roda na plataforma."
          ]
        },
        {
          "heading": "Escopo e limitações",
          "paragraphs": [
            "A demonstração pública usa dados de exemplo, que são reiniciados periodicamente. A primeira requisição após um período parado pode demorar. Detalhes estão documentados no repositório."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Demonstração pública com contas de operação e leitura, publicadas no README",
          "Testes unitários, de integração com PostgreSQL real e experimentos reproduzíveis",
          "Recuperação após falha: em um teste local com PostgreSQL, 40 tarefas foram concluídas após a parada de um worker. Oito foram reentregues em cada cenário. O código sem idempotência gerou oito lançamentos duplicados; com idempotência, nenhum.",
          "Capturas reais do painel em desktop e mobile no repositório"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/syncflow/desktop-visao-geral.png",
          "alt": "Visão geral do painel do JobRelay com indicadores das filas",
          "caption": "Captura real do painel do JobRelay com dados de demonstração."
        },
        {
          "src": "/assets/projects/syncflow/desktop-tarefas.png",
          "alt": "Lista de tarefas do JobRelay com estados e prioridades",
          "caption": "Captura real do painel do JobRelay com dados de demonstração."
        },
        {
          "src": "/assets/projects/syncflow/desktop-filas.png",
          "alt": "Filas do JobRelay com limites de concorrência",
          "caption": "Captura real do painel do JobRelay com dados de demonstração."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://syncflow-demo-oe-bzgygpc9h0hub0h5.brazilsouth-01.azurewebsites.net",
          "label": "Acessar aplicação"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/syncflow",
          "label": "Código no GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Sistemas precisam executar trabalhos em segundo plano: relatórios, integrações e rotinas pesadas. O JobRelay atende esse caso com uma fila persistente no PostgreSQL, workers escaláveis e um painel de operação, sem exigir Redis ou RabbitMQ.",
        "flow": [
          "Tarefa criada no painel ou pela API",
          "Fila no PostgreSQL",
          "Worker executa com lease e heartbeat",
          "Resultado, retentativa ou DLQ"
        ],
        "rules": [
          "Entrega pelo menos uma vez (at-least-once); a idempotência do efeito depende do handler.",
          "Somente tipos de tarefa predefinidos e seguros; nenhum comando arbitrário é executado.",
          "Isolamento por organização e papéis: proprietário, admin, operador e leitor."
        ],
        "challenges": [
          [
            "Concorrência segura sem infraestrutura extra.",
            "FOR UPDATE SKIP LOCKED no PostgreSQL como mecanismo único de fila."
          ],
          [
            "Recuperar tarefas abandonadas.",
            "Heartbeat com lease e reenfileiramento automático de tarefas presas."
          ]
        ],
        "security": [
          "Usuários com papéis e isolamento por organização.",
          "Chaves de API e escopo mínimo na demonstração pública.",
          "Tipos de tarefa predefinidos; nenhum código arbitrário."
        ],
        "tests": [
          "Testes unitários e de integração com PostgreSQL real, incluindo encerramento abrupto de worker (kill -9), e experimentos de desempenho reproduzíveis documentados no repositório."
        ],
        "learn": [
          "Um banco relacional maduro cobre mais casos de fila do que a prática sugere.",
          "Declarar a garantia real (at-least-once) evita promessas que o sistema não cumpre."
        ],
        "status": "Demonstração pública com dados de exemplo, reiniciados periodicamente. A primeira requisição após um período parado pode demorar.",
        "avail": [
          "Público",
          "Disponível",
          "Indisponível",
          "Demonstração online"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Distributed task queue",
      "status": null,
      "tagline": "Task processing on Postgres",
      "summary": "Distributed task processing platform: queues with priorities, scheduling, backoff retries and multi-process workers, using PostgreSQL as the only queue infrastructure.",
      "metaDesc": "JobRelay: distributed task processing platform with Node, TypeScript, React and PostgreSQL as the queue. Priority queues, scheduling, retries, DLQ and a responsive dashboard. Public demo.",
      "ogDesc": "Distributed task processing platform with PostgreSQL as the only queue infrastructure. Node, TypeScript and React.",
      "eyebrow": "Backend & product · CASE STUDY",
      "lead": "Distributed task processing platform, with PostgreSQL as the only queue infrastructure (FOR UPDATE SKIP LOCKED, no Redis or RabbitMQ). Public demo with operator and reader accounts; the first request after an idle period can take longer.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Run background work with clear delivery guarantees, controlled concurrency and failure recovery, without adding infrastructure beyond the database."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "A persistent queue in PostgreSQL itself with FOR UPDATE SKIP LOCKED, multi-process workers and a web dashboard to create, track and reprocess tasks."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Queues with priorities, scheduling and per-queue concurrency limits.",
            "Idempotency key, exponential backoff retries, timeout and lease-based heartbeat.",
            "Recovery of abandoned tasks, dead-letter queue (DLQ) and controlled reprocessing.",
            "Execution history, structured logs, role-based users and organization isolation.",
            "Documented API (OpenAPI) and a responsive dashboard."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Node and TypeScript API, React dashboard and PostgreSQL as both queue and database. Delivery is at least once (at-least-once); effect idempotency depends on the handler, and that is documented."
          ],
          "flow": [
            "React dashboard",
            "Node + TypeScript API",
            "PostgreSQL queue (SKIP LOCKED)",
            "Multi-process workers"
          ]
        },
        {
          "heading": "Decisions and lessons",
          "items": [
            "Postgres as the only queue infrastructure reduces moving parts without giving up safe concurrency.",
            "The stated guarantee is at-least-once; exactly-once is not promised.",
            "Only predefined, safe task types run; no arbitrary code executes on the platform."
          ]
        },
        {
          "heading": "Scope and limitations",
          "paragraphs": [
            "The public demo uses sample data, which is restarted periodically. The first request after an idle period can take longer. Details are documented in the repository."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Public demo with operator and reader accounts, published in the README",
          "Unit and integration tests with real PostgreSQL and reproducible experiments",
          "Recovery after failure: in one local PostgreSQL test, all 40 tasks completed after a worker stopped. Eight were redelivered in each scenario. The non-idempotent handler wrote eight duplicate ledger entries; the idempotent handler wrote none.",
          "Real dashboard captures on desktop and mobile in the repository"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/syncflow/desktop-visao-geral.png",
          "alt": "JobRelay dashboard overview with queue indicators",
          "caption": "Real capture of the JobRelay dashboard with demo data."
        },
        {
          "src": "/assets/projects/syncflow/desktop-tarefas.png",
          "alt": "JobRelay task list with states and priorities",
          "caption": "Real capture of the JobRelay dashboard with demo data."
        },
        {
          "src": "/assets/projects/syncflow/desktop-filas.png",
          "alt": "JobRelay queues with concurrency limits",
          "caption": "Real capture of the JobRelay dashboard with demo data."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://syncflow-demo-oe-bzgygpc9h0hub0h5.brazilsouth-01.azurewebsites.net",
          "label": "Public demo"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/syncflow",
          "label": "Code on GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Systems need to run background work: reports, integrations and heavy routines. JobRelay covers that with a persistent queue in PostgreSQL, scalable workers and an operations dashboard, without requiring Redis or RabbitMQ.",
        "flow": [
          "Task created on the dashboard or API",
          "PostgreSQL queue",
          "Worker runs with lease and heartbeat",
          "Result, retry or DLQ"
        ],
        "rules": [
          "At-least-once delivery; effect idempotency depends on the handler.",
          "Only predefined, safe task types; no arbitrary code runs.",
          "Organization isolation and roles: owner, admin, operator and reader."
        ],
        "challenges": [
          [
            "Safe concurrency without extra infrastructure.",
            "FOR UPDATE SKIP LOCKED in PostgreSQL as the single queue mechanism."
          ],
          [
            "Recovering abandoned tasks.",
            "Lease-based heartbeat with automatic requeue of stuck tasks."
          ]
        ],
        "security": [
          "Role-based users and organization isolation.",
          "API keys and minimal scope in the public demo.",
          "Predefined task types; no arbitrary code."
        ],
        "tests": [
          "Unit and integration tests with real PostgreSQL, including abrupt worker termination (kill -9), and reproducible performance experiments documented in the repository."
        ],
        "learn": [
          "A mature relational database covers more queue use cases than common practice suggests.",
          "Stating the real guarantee (at-least-once) avoids promises the system cannot keep."
        ],
        "status": "Public demo with sample data, restarted periodically. The first request after an idle period can take longer.",
        "avail": [
          "Public",
          "Available",
          "Unavailable",
          "Online demo"
        ]
      }
    }
  },
  {
    "id": "ledgerflow",
    "name": "LedgerFlow",
    "group": "authorial",
    "category": "backend",
    "applicationCategory": "BusinessApplication",
    "accent": "#38bdf8",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "ledgerflow/1-painel-1440.png",
    "appAccess": false,
    "links": {
      "repo": "https://github.com/oenzoalmeida/ledgerflow",
      "live": "https://ledgerflow-demo-oe-ecbweqg6engeg4hx.brazilsouth-01.azurewebsites.net",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Acessar aplicação",
        "en": "Open application"
      }
    },
    "cardTags": [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Flyway"
    ],
    "tags": [
      "Java 21",
      "Spring Boot",
      "Thymeleaf",
      "PostgreSQL",
      "Flyway"
    ],
    "pt": {
      "coverSubtitle": "Livro-razão e conciliação",
      "status": null,
      "tagline": "Livro-razão e conciliação bancária",
      "summary": "Plataforma multiorganização de livro-razão em partidas dobradas e conciliação bancária. Java 21, Spring Boot, PostgreSQL e Flyway.",
      "metaDesc": "LedgerFlow: plataforma multiorganização de livro-razão em partidas dobradas e conciliação bancária. Java 21, Spring Boot, PostgreSQL e Flyway. Demonstração pública disponível.",
      "ogDesc": "Plataforma multiorganização de livro-razão em partidas dobradas e conciliação bancária. Java 21, Spring Boot, PostgreSQL e Flyway.",
      "eyebrow": "Backend & produto · ESTUDO DE CASO",
      "lead": "Plataforma multiorganização de livro-razão em partidas dobradas e conciliação bancária, para pequenas organizações. Demonstração pública com dados de exemplo; o primeiro acesso após um período parado pode demorar.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Registrar lançamentos financeiros com integridade, conciliar extratos bancários com o razão e manter dados de organizações diferentes isolados na mesma aplicação."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Razão em partidas dobradas no PostgreSQL, importação de extratos CSV e OFX com prévia e deduplicação, conciliação baseada em regras com critérios explicados na tela, relatórios e exportação."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Lançamentos em partidas dobradas, com idempotência por chave, estorno único e imutabilidade por triggers.",
            "Importação de extratos e conciliação bancária baseada em regras, com confirmação manual e em lote.",
            "Relatórios, exportação CSV, auditoria somente de inclusão e controle de permissões por papel.",
            "Isolamento de dados entre organizações."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Monólito Java 21 e Spring Boot MVC com Thymeleaf, PostgreSQL e Flyway. Uma fila persistente no próprio PostgreSQL processa importações e confirmações em lote."
          ],
          "flow": [
            "Navegador",
            "Spring MVC + Thymeleaf",
            "Serviços (razão, conciliação, importação)",
            "PostgreSQL + fila de jobs"
          ]
        },
        {
          "heading": "Decisões e aprendizados",
          "items": [
            "Valores em NUMERIC(19,2) e triggers garantem integridade no banco, não só na aplicação.",
            "A pontuação da conciliação é uma heurística de similaridade, não uma probabilidade.",
            "Migrações versionadas com Flyway e testes com PostgreSQL real."
          ]
        },
        {
          "heading": "Escopo e limitações",
          "paragraphs": [
            "A demonstração pública usa dados de exemplo, que são reiniciados periodicamente. O primeiro acesso após um período parado pode demorar. Os dados de exemplo não representam registros comerciais reais."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Demonstração pública no Azure, com conta de acesso publicada no README",
          "Testes automatizados com PostgreSQL real e integração contínua pelo GitHub Actions",
          "Capturas reais e documentação técnica no repositório"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/ledgerflow/1-painel-1440.png",
          "alt": "Painel do LedgerFlow com indicadores e gráficos de lançamentos",
          "caption": "Captura real da interface do LedgerFlow com dados sintéticos."
        },
        {
          "src": "/assets/projects/ledgerflow/2-conciliacao-1440.png",
          "alt": "Tela de conciliação bancária do LedgerFlow com critérios explicados",
          "caption": "Captura real da interface do LedgerFlow com dados sintéticos."
        },
        {
          "src": "/assets/projects/ledgerflow/3-equipe-1440.png",
          "alt": "Tela de equipe e papéis do LedgerFlow",
          "caption": "Captura real da interface do LedgerFlow com dados sintéticos."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://ledgerflow-demo-oe-ecbweqg6engeg4hx.brazilsouth-01.azurewebsites.net",
          "label": "Acessar aplicação"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/ledgerflow",
          "label": "Código no GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Pequenas organizações precisam conferir o extrato do banco contra o que está no razão. O LedgerFlow trata esse problema com lançamentos em partidas dobradas, importação de extratos e conciliação por regras, com isolamento de dados entre organizações.",
        "flow": [
          "Plano de contas",
          "Lançamento em partidas dobradas",
          "Importação de extrato (CSV/OFX)",
          "Conciliação por regras",
          "Divergências",
          "Relatórios e exportação"
        ],
        "rules": [
          "Valores em NUMERIC(19,2), idempotência por chave, estorno único e imutabilidade por triggers.",
          "Papéis ORG_ADMIN, ANALYST e AUDITOR por organização; quem não é membro recebe 404 e papel insuficiente recebe 403.",
          "Auditoria somente de inclusão e CSV com neutralização de fórmulas."
        ],
        "challenges": [
          [
            "Isolar dados entre organizações.",
            "Consultas escopadas por organização e resposta 404 para quem não é membro."
          ],
          [
            "Conciliar sem prometer certeza.",
            "Heurística de similaridade com critérios explicados na tela e confirmação manual."
          ],
          [
            "Processar importações grandes sem travar a tela.",
            "Fila persistente no PostgreSQL com FOR UPDATE SKIP LOCKED e worker interno."
          ]
        ],
        "security": [
          "CSP restritiva, sem CDN nem fontes externas.",
          "Sessões encerradas na troca de senha e auditoria imutável.",
          "Dados sintéticos, sem dinheiro real."
        ],
        "tests": [
          "Testes automatizados com PostgreSQL real (inclusive concorrência e fila), integração contínua pelo GitHub Actions e verificação com Docker Compose em runner descartável."
        ],
        "learn": [
          "Integridade financeira funciona melhor quando o banco também impõe as regras.",
          "Documentar limitações com honestidade evita prometer mais do que o sistema faz."
        ],
        "status": "Demonstração pública com dados de exemplo, reiniciados periodicamente. O primeiro acesso após um período parado pode demorar.",
        "avail": [
          "Público",
          "Disponível",
          "Indisponível",
          "Demonstração online"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Ledger and reconciliation",
      "status": null,
      "tagline": "Ledger and bank reconciliation",
      "summary": "Multi-organization double-entry ledger and bank reconciliation platform. Java 21, Spring Boot, PostgreSQL and Flyway.",
      "metaDesc": "LedgerFlow: multi-organization double-entry ledger and bank reconciliation platform. Java 21, Spring Boot, PostgreSQL and Flyway. Public demo available.",
      "ogDesc": "Multi-organization double-entry ledger and bank reconciliation platform. Java 21, Spring Boot, PostgreSQL and Flyway.",
      "eyebrow": "Backend & product · CASE STUDY",
      "lead": "Multi-organization double-entry ledger and bank reconciliation platform for small organizations. Public demo with sample data; the first visit after an idle period can take longer.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Record financial entries with integrity, reconcile bank statements against the ledger and keep data from different organizations isolated in one application."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Double-entry ledger in PostgreSQL, CSV and OFX statement import with preview and deduplication, rule-based reconciliation with criteria explained on screen, reports and export."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Double-entry postings with idempotency keys, single reversal and trigger-enforced immutability.",
            "Statement import and rule-based bank reconciliation, with manual and batch confirmation.",
            "Reports, CSV export, append-only audit log and role-based permissions.",
            "Data isolation between organizations."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Java 21 and Spring Boot MVC monolith with Thymeleaf, PostgreSQL and Flyway. A persistent queue inside PostgreSQL processes imports and batch confirmations."
          ],
          "flow": [
            "Browser",
            "Spring MVC + Thymeleaf",
            "Services (ledger, reconciliation, import)",
            "PostgreSQL + job queue"
          ]
        },
        {
          "heading": "Decisions and lessons learned",
          "items": [
            "NUMERIC(19,2) amounts and triggers enforce integrity in the database, not only in the application.",
            "The reconciliation score is a similarity heuristic, not a probability.",
            "Versioned Flyway migrations and tests against a real PostgreSQL."
          ]
        },
        {
          "heading": "Scope and limitations",
          "paragraphs": [
            "The public demo uses sample data, which is restarted periodically. The first visit after an idle period can take longer. The sample data does not represent real commercial records."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Public demo on Azure, with the access account published in the README",
          "Automated tests with real PostgreSQL and continuous integration on GitHub Actions",
          "Real captures and technical documentation in the repository"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/ledgerflow/1-painel-1440.png",
          "alt": "Dashboard do LedgerFlow with ledger indicators and charts",
          "caption": "Real LedgerFlow interface screenshot with synthetic data."
        },
        {
          "src": "/assets/projects/ledgerflow/2-conciliacao-1440.png",
          "alt": "LedgerFlow bank reconciliation screen with explained criteria",
          "caption": "Real LedgerFlow interface screenshot with synthetic data."
        },
        {
          "src": "/assets/projects/ledgerflow/3-equipe-1440.png",
          "alt": "LedgerFlow team and roles screen",
          "caption": "Real LedgerFlow interface screenshot with synthetic data."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://ledgerflow-demo-oe-ecbweqg6engeg4hx.brazilsouth-01.azurewebsites.net",
          "label": "Public demo"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/ledgerflow",
          "label": "Code on GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Small organizations need to check the bank statement against the ledger. LedgerFlow addresses that with double-entry entries, statement import and rule-based reconciliation, with data isolation between organizations.",
        "flow": [
          "Chart of accounts",
          "Double-entry posting",
          "Statement import (CSV/OFX)",
          "Rule-based reconciliation",
          "Discrepancies",
          "Reports and export"
        ],
        "rules": [
          "NUMERIC(19,2) amounts, idempotency keys, single reversal and trigger-enforced immutability.",
          "ORG_ADMIN, ANALYST and AUDITOR roles per organization; non-members get 404 and insufficient roles get 403.",
          "Append-only audit log and CSV with formula neutralization."
        ],
        "challenges": [
          [
            "Isolating data between organizations.",
            "Organization-scoped queries and a 404 response for non-members."
          ],
          [
            "Reconciling without promising certainty.",
            "Similarity heuristic with criteria explained on screen and manual confirmation."
          ],
          [
            "Processing large imports without freezing the UI.",
            "Persistent PostgreSQL queue using FOR UPDATE SKIP LOCKED and an internal worker."
          ]
        ],
        "security": [
          "Strict CSP, no CDN or external fonts.",
          "Sessions ended on password change and an immutable audit log.",
          "Synthetic data, no real money."
        ],
        "tests": [
          "Automated tests against a real PostgreSQL (including concurrency and the queue), continuous integration with GitHub Actions and Docker Compose verification on a disposable runner."
        ],
        "learn": [
          "Financial integrity works better when the database also enforces the rules.",
          "Documenting limitations honestly avoids promising more than the system does."
        ],
        "status": "Public demo with sample data, restarted periodically. The first visit after an idle period can take longer.",
        "avail": [
          "Public",
          "Available",
          "Unavailable",
          "Online demo"
        ]
      }
    }
  },
  {
    "id": "autociclo",
    "name": "AutoCiclo",
    "group": "personal",
    "category": "web",
    "applicationCategory": "LifestyleApplication",
    "accent": "#f97316",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "autociclo/inicio.png",
    "appAccess": true,
    "links": {
      "repo": "https://github.com/oenzoalmeida/autociclo",
      "live": "https://portfolio-enzo-almeida.pages.dev/demo/autociclo/",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Testar demonstração",
        "en": "Try the demo"
      }
    },
    "cardTags": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL"
    ],
    "tags": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL"
    ],
    "pt": {
      "coverSubtitle": "Histórico veicular",
      "status": null,
      "tagline": "Histórico de manutenção veicular",
      "summary": "Prontuário digital de veículos, com revisões, despesas, documentos e alertas de manutenção.",
      "metaDesc": "Prontuário digital de veículos, com revisões, despesas, documentos e alertas de manutenção.",
      "ogDesc": "Prontuário digital de veículos, com revisões, despesas, documentos e alertas de manutenção.",
      "eyebrow": "Aplicação web · ESTUDO DE CASO",
      "lead": "Prontuário digital de veículos, com revisões, despesas, documentos e alertas de manutenção.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Organizar a manutenção de vários veículos em um histórico fácil de consultar e atualizar."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Garagem com múltiplos veículos, linha do tempo, gastos por categoria, documentos privados e relatórios imprimíveis."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Garagem com múltiplos veículos e histórico de quilometragem.",
            "Manutenções, alertas, despesas por categoria e documentos privados.",
            "Relatório imprimível, linha do tempo e indicador de organização dos registros."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Next.js e TypeScript, Supabase com PostgreSQL, autenticação, storage e Row Level Security."
          ],
          "flow": [
            "Next.js",
            "Supabase Auth",
            "PostgreSQL + RLS",
            "Storage privado"
          ]
        },
        {
          "heading": "Decisões e aprendizados",
          "items": [
            "Políticas RLS fazem parte do controle de acesso aos registros por conta.",
            "PWA instalável, mas os dados ainda precisam de conexão.",
            "O AutoCiclo Score representa organização dos registros, não avaliação mecânica."
          ]
        },
        {
          "heading": "Escopo e limitações",
          "paragraphs": [
            "A PWA requer conexão para acessar os dados. O indicador de organização não representa avaliação mecânica."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Migrações e políticas RLS no repositório",
          "Testes unitários com Vitest",
          "Capturas reais de página inicial e recursos"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/autociclo/inicio.png",
          "alt": "Página inicial do AutoCiclo com a chamada \"Seu carro em dia, sempre\" e indicadores",
          "caption": "Captura da interface do AutoCiclo."
        },
        {
          "src": "/assets/projects/autociclo/recursos.png",
          "alt": "Seção de recursos do AutoCiclo: manutenções, revisões, quilometragem, gastos, documentos, alertas e histórico",
          "caption": "Captura da interface do AutoCiclo."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/autociclo/",
          "label": "Testar demonstração"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://autociclo.vercel.app",
          "label": "Ver apresentação"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/autociclo",
          "label": "Código no GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Manutenção de veículo costuma viver em notas soltas e na memória. O AutoCiclo organiza revisões, quilometragem, gastos e documentos como um prontuário por veículo.",
        "flow": [
          "Cadastro do veículo",
          "Quilometragem e manutenções",
          "Alertas de vencimento",
          "Histórico e gastos",
          "Relatório imprimível"
        ],
        "rules": [
          "Vários veículos por conta, com arquivar e excluir.",
          "Redução de quilometragem pede confirmação e fica no histórico.",
          "Vencimento mensal preserva o ajuste de calendário do JavaScript: 31/01 mais um mês cai em março quando fevereiro não tem o dia.",
          "O AutoCiclo Score (0 a 100) mede organização das manutenções cadastradas. Não é diagnóstico mecânico.",
          "Manutenções antigas sem vínculo ficam separadas do total, sem apagar nem vincular automaticamente."
        ],
        "challenges": [
          [
            "Isolar dados de cada usuário.",
            "Row Level Security no PostgreSQL do Supabase e políticas próprias no Storage."
          ],
          [
            "Gasto contado duas vezes quando manutenção e despesa se sobrepunham.",
            "Correção que mantém manutenções antigas fora do total, sem perder registros."
          ],
          [
            "Exportar o histórico completo de forma consistente.",
            "Ajuste da exportação para incluir todos os itens do histórico."
          ]
        ],
        "security": [
          "RLS no banco, perfis cliente e admin e arquivos em storage privado.",
          "A service role key nunca é usada no frontend.",
          "O painel administrativo é de uso interno do autor."
        ],
        "tests": [
          "Testes unitários com Vitest executados no CI. Os dados do aplicativo exigem conexão: não há modo offline."
        ],
        "learn": [
          "Política de acesso no banco reduz o que o frontend precisa acertar.",
          "Cálculo de datas tem casos de borda que merecem teste próprio."
        ],
        "status": "Hospedagem conforme a documentação do repositório: publicado na Vercel e no Supabase. O primeiro acesso pode ser lento e os dados de demonstração podem ser removidos. PWA instalável.",
        "avail": [
          "Público",
          "Página de apresentação",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Vehicle history",
      "status": null,
      "tagline": "Vehicle maintenance history",
      "summary": "Digital vehicle records with service history, expenses, documents and maintenance reminders.",
      "metaDesc": "Digital vehicle records with service history, expenses, documents and maintenance reminders.",
      "ogDesc": "Digital vehicle records with service history, expenses, documents and maintenance reminders.",
      "eyebrow": "Web application · CASE STUDY",
      "lead": "Digital vehicle records with service history, expenses, documents and maintenance reminders.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Organize maintenance for multiple vehicles in a history that is easy to consult and update."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Multi-vehicle garage, timeline, expenses by category, private documents and printable reports."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Multi-vehicle garage and mileage history.",
            "Maintenance, alerts, categorized expenses and private documents.",
            "Printable report, timeline and record organization indicator."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Next.js and TypeScript, Supabase with PostgreSQL, authentication, storage and Row Level Security."
          ],
          "flow": [
            "Next.js",
            "Supabase Auth",
            "PostgreSQL + RLS",
            "Private storage"
          ]
        },
        {
          "heading": "Decisions and lessons learned",
          "items": [
            "RLS policies are part of account-level access control for records.",
            "Installable PWA, but data still requires an internet connection.",
            "The AutoCiclo Score reflects record organization, not mechanical condition."
          ]
        },
        {
          "heading": "Scope and limitations",
          "paragraphs": [
            "The PWA requires connectivity to access data. The organization indicator is not a mechanical assessment."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Migrations and RLS policies in the repository",
          "Unit tests with Vitest",
          "Actual screenshots of the homepage and features"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/autociclo/inicio.png",
          "alt": "AutoCiclo home page with the headline \"Seu carro em dia, sempre\" and indicators",
          "caption": "Interface screenshot from AutoCiclo."
        },
        {
          "src": "/assets/projects/autociclo/recursos.png",
          "alt": "AutoCiclo features section: maintenance, inspections, mileage, expenses, documents, alerts and history",
          "caption": "Interface screenshot from AutoCiclo."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/autociclo/en/",
          "label": "Try the demo"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://autociclo.vercel.app",
          "label": "View presentation"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/autociclo",
          "label": "Source on GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Vehicle maintenance usually lives in loose receipts and memory. AutoCiclo organizes services, mileage, expenses and documents as a record per vehicle.",
        "flow": [
          "Vehicle setup",
          "Mileage and maintenance",
          "Due-date alerts",
          "History and expenses",
          "Printable report"
        ],
        "rules": [
          "Several vehicles per account, with archive and delete.",
          "Lowering mileage asks for confirmation and stays in the history.",
          "Monthly due dates keep JavaScript's calendar rollover: Jan 31 plus one month lands in March when February lacks the day.",
          "The AutoCiclo Score (0 to 100) measures how organized the recorded maintenance is. It is not a mechanical diagnosis.",
          "Old unlinked maintenance records stay separate from the total, without being deleted or auto-linked."
        ],
        "challenges": [
          [
            "Isolating each user's data.",
            "Row Level Security on Supabase PostgreSQL and dedicated Storage policies."
          ],
          [
            "Expenses counted twice when maintenance and costs overlapped.",
            "A fix that keeps old maintenance out of the total without losing records."
          ],
          [
            "Exporting the full history consistently.",
            "Export adjusted to include every history item."
          ]
        ],
        "security": [
          "Database RLS, client and admin profiles, and private file storage.",
          "The service role key is never used on the frontend.",
          "The administration panel is for the author's internal use."
        ],
        "tests": [
          "Unit tests with Vitest run in CI. App data requires a connection: there is no offline mode."
        ],
        "learn": [
          "Access policies in the database reduce what the frontend must get right.",
          "Date arithmetic has edge cases that deserve their own tests."
        ],
        "status": "Hosting as documented in the repository: published on Vercel and Supabase. The first load may be slow and demo data may be removed. Installable PWA.",
        "avail": [
          "Public",
          "Public overview",
          "Available",
          "Published"
        ]
      }
    }
  },
  {
    "id": "mountrack",
    "name": "MounTrack",
    "group": "personal",
    "category": "web",
    "applicationCategory": "LifestyleApplication",
    "accent": "#34d399",
    "isPrivate": true,
    "hasCompactAccess": false,
    "coverSource": "mountrack/interface.png",
    "appAccess": false,
    "links": {
      "repo": null,
      "live": null,
      "liveLabel": null
    },
    "cardTags": [
      "JavaScript",
      "Node.js",
      "PostgreSQL",
      "PWA"
    ],
    "tags": [
      "JavaScript",
      "Node.js",
      "PostgreSQL",
      "PWA"
    ],
    "pt": {
      "coverSubtitle": "Registros pessoais",
      "status": "Código-fonte privado",
      "tagline": "Registro pessoal",
      "summary": "Aplicação de registro pessoal de medidas, sintomas e evolução, sem orientação clínica.",
      "metaDesc": "Aplicação de registro pessoal de medidas, sintomas e evolução, sem orientação clínica.",
      "ogDesc": "Aplicação de registro pessoal de medidas, sintomas e evolução, sem orientação clínica.",
      "eyebrow": "Registro pessoal · ESTUDO DE CASO",
      "lead": "Aplicação de registro pessoal de medidas, sintomas e evolução, sem orientação clínica.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Organizar registros pessoais com controle de acesso."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Registro manual, gráficos, exportação e exclusão de dados."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "PWA e API Node.js com PostgreSQL e isolamento de dados por usuário."
          ],
          "flow": [
            "Interface PWA",
            "API Express",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Registro manual de medidas e observações pessoais, com gráficos de evolução.",
            "Exportação e importação de dados em JSON, exclusão de registros e da conta.",
            "Interface responsiva e instalável, com painel administrativo separado."
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "items": [
            "O acesso aos registros é limitado ao usuário autenticado. O painel administrativo não apresenta registros de saúde.",
            "O isolamento é lógico, sem criptografia individual das colunas no banco.",
            "O sistema registra informações fornecidas pelo usuário, sem diagnóstico ou recomendação clínica."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "A documentação descreve testes de integração com PostgreSQL descartável, consentimento, revogação de sessão e concorrência. Não foram executados nesta revisão."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/mountrack/interface.png",
          "alt": "Tela de autenticação, sem registros pessoais de saúde.",
          "caption": "Tela de autenticação, sem registros pessoais de saúde."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "label": "Abrir demonstração simulada",
          "href": "/demo/mountrack/"
        },
        {
          "type": "note",
          "text": "Código-fonte e aplicação original privados. A demonstração usa apenas registros fictícios, sem login nem envio de dados."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "Quem registra peso, medidas e sintomas precisa de uma ferramenta que guarde dados sensíveis com cuidado. O MounTrack é um registro pessoal, sem análise ou recomendação.",
        "flow": [
          "Cadastro com consentimento",
          "Registros do usuário",
          "Gráfico e relatório",
          "Exportação JSON",
          "Exclusão de dados ou da conta"
        ],
        "rules": [
          "Só entram dados digitados pelo usuário. O sistema não calcula nem sugere doses.",
          "Consentimento de dados de saúde separado do aceite dos Termos, com data e versão registradas no servidor. Público adulto (18+).",
          "O painel administrativo mostra cadastro e status, sem rota para registros de saúde."
        ],
        "challenges": [
          [
            "Limitar o acesso do administrador a dados de saúde.",
            "Painel separado, sem rotas para registros de saúde."
          ],
          [
            "Funcionar como PWA sem frameworks.",
            "HTML, CSS e JavaScript puros com service worker que guarda a interface em cache."
          ],
          [
            "Ser claro sobre o que a proteção cobre.",
            "O README informa que o isolamento é lógico e que não há criptografia de coluna em repouso."
          ]
        ],
        "security": [
          "Senhas com bcrypt (custo 12) e sessão por cookie HttpOnly.",
          "Consultas parametrizadas e limite de tentativas por IP na autenticação.",
          "Sem analytics e sem cookies além do de sessão."
        ],
        "tests": [
          "Testes de backend com node --test: troca obrigatória de senha, revogação de conta, versão dos dados, configuração do banco, consentimento de privacidade e mesma origem. Também há testes de cache de autenticação e de entrada decimal. Existência confirmada pela listagem do repositório; os testes não foram executados nesta auditoria."
        ],
        "learn": [
          "Privacidade começa pelo que o sistema decide não expor, inclusive para o administrador.",
          "Documentar o que a segurança não cobre é parte do trabalho."
        ],
        "status": "Projeto de portfólio. Hospedagem conforme a documentação do repositório: frontend no Firebase Hosting, API na Vercel e PostgreSQL no Neon. Login e sincronização exigem conexão. Não substitui acompanhamento médico.",
        "avail": [
          "Privado",
          "Existe, divulgação pública não validada",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Personal records",
      "status": "Private source code",
      "tagline": "Personal tracking",
      "summary": "Personal tracking application for measurements, symptoms and progress, without clinical guidance.",
      "metaDesc": "Personal tracking application for measurements, symptoms and progress, without clinical guidance.",
      "ogDesc": "Personal tracking application for measurements, symptoms and progress, without clinical guidance.",
      "eyebrow": "Personal tracking · CASE STUDY",
      "lead": "Personal tracking application for measurements, symptoms and progress, without clinical guidance.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Organize personal records with access control."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Manual logging, charts, data export and deletion."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "PWA and Node.js API with PostgreSQL and per-user data isolation."
          ],
          "flow": [
            "PWA interface",
            "Express API",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Manual recording of measurements and personal observations, with progress charts.",
            "JSON import and export, record deletion and account deletion.",
            "Responsive, installable interface with a separate administration panel."
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "items": [
            "Record access is limited to the authenticated user. The administration panel does not display health records.",
            "Isolation is logical; individual database columns are not encrypted.",
            "The system records user-provided information without diagnosis or clinical recommendations."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "Documentation describes integration tests using disposable PostgreSQL, consent, session revocation and concurrency. These were not run during this review."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/mountrack/interface.png",
          "alt": "Authentication screen, without personal health records.",
          "caption": "Authentication screen, without personal health records."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "label": "Open simulated demo",
          "href": "/demo/mountrack/en/"
        },
        {
          "type": "note",
          "text": "The source code and original app remain private. The demo uses fictional entries only, with no sign-in or data transfer."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "People who log weight, measurements and symptoms need a tool that treats sensitive data with care. MounTrack is a personal log, with no analysis or recommendations.",
        "flow": [
          "Sign-up with consent",
          "User entries",
          "Chart and report",
          "JSON export",
          "Delete data or account"
        ],
        "rules": [
          "Only data typed by the user goes in. The system does not calculate or suggest doses.",
          "Health-data consent is separate from accepting the Terms, with date and version recorded on the server. Adults only (18+).",
          "The admin panel shows registration and status, with no route to health records."
        ],
        "challenges": [
          [
            "Limiting the administrator's access to health data.",
            "A separate panel with no routes to health records."
          ],
          [
            "Working as a PWA without frameworks.",
            "Plain HTML, CSS and JavaScript with a service worker that caches the interface."
          ],
          [
            "Being clear about what the protection covers.",
            "The README states that isolation is logical and that there is no column-level encryption at rest."
          ]
        ],
        "security": [
          "bcrypt passwords (cost 12) and HttpOnly cookie sessions.",
          "Parameterized queries and per-IP attempt limits on authentication.",
          "No analytics and no cookies beyond the session cookie."
        ],
        "tests": [
          "Backend tests with node --test: forced password change, account revocation, data versioning, database configuration, privacy consent and same-origin checks. There are also tests for the authentication cache and decimal input. Existence confirmed from the repository file listing; the tests were not run in this audit."
        ],
        "learn": [
          "Privacy starts with what the system chooses not to expose, including to the administrator.",
          "Documenting what the security does not cover is part of the work."
        ],
        "status": "Portfolio project. Hosting as documented in the repository: frontend on Firebase Hosting, API on Vercel and PostgreSQL on Neon. Login and sync need a connection. It does not replace medical care.",
        "avail": [
          "Private",
          "Exists, public listing not cleared",
          "Available",
          "Published"
        ]
      }
    }
  },
  {
    "id": "dona-joana",
    "name": "Dona Joana Marmitaria",
    "group": "personal",
    "category": "web",
    "applicationCategory": "BusinessApplication",
    "accent": "#a3e635",
    "isPrivate": true,
    "hasCompactAccess": false,
    "coverSource": "dona-joana/interface.png",
    "appAccess": false,
    "links": {
      "repo": null,
      "live": null,
      "liveLabel": null
    },
    "cardTags": [
      "React Native",
      "Expo",
      "FastAPI",
      "MongoDB"
    ],
    "tags": [
      "React Native",
      "Expo",
      "FastAPI",
      "MongoDB"
    ],
    "pt": {
      "coverSubtitle": "Pedidos mobile",
      "status": "Código-fonte privado",
      "tagline": "Aplicação de pedidos",
      "summary": "Estudo de caso de uma aplicação de pedidos para um negócio familiar do setor alimentício.",
      "metaDesc": "Estudo de caso de uma aplicação de pedidos para um negócio familiar do setor alimentício.",
      "ogDesc": "Estudo de caso de uma aplicação de pedidos para um negócio familiar do setor alimentício.",
      "eyebrow": "Aplicação de pedidos · ESTUDO DE CASO",
      "lead": "Estudo de caso de uma aplicação de pedidos para um negócio familiar do setor alimentício.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Organizar o fluxo de pedidos de um negócio real."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Catálogo, carrinho, checkout e acompanhamento de pedidos."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Interface Expo/React Native e API FastAPI com persistência MongoDB."
          ],
          "flow": [
            "Expo / React Native",
            "FastAPI",
            "MongoDB"
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Catálogo de refeições, seleção de itens e carrinho.",
            "Checkout e acompanhamento de pedidos.",
            "Fila de preparo na cozinha e atualização do status do pedido."
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "items": [
            "A interface mobile consome uma API separada, concentrando as regras operacionais no backend.",
            "A API utiliza persistência documental para os pedidos.",
            "A apresentação pública não inclui dados de clientes, credenciais ou operações reais de pagamento."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "O README descreve testes com pytest e integração entre aplicativo e API. Nenhuma transação real foi executada nesta revisão."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/dona-joana/interface.png",
          "alt": "Captura histórica do catálogo de refeições, com preços da época da captura.",
          "caption": "Captura histórica do catálogo de refeições, com preços da época da captura."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Código-fonte privado. Esta página não disponibiliza demonstração pública."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "A marmitaria usa o sistema para receber pedidos pelo catálogo e carrinho, organizar o preparo na cozinha e permitir o acompanhamento. No Pix direto, a loja confirma o pagamento. A confirmação automática foi testada em homologação e não está ativa no fluxo descrito.",
        "flow": [
          "Catálogo",
          "Carrinho",
          "Envio do pedido",
          "Fila de preparo na cozinha",
          "Acompanhamento do pedido"
        ],
        "rules": [
          "No Pix direto, a equipe confere o pagamento antes de confirmar.",
          "Dados do negócio só saem da API com autenticação."
        ],
        "challenges": [
          [
            "Usar a mesma base no celular e na web.",
            "App Expo e React Native com versão web publicada."
          ],
          [
            "Manter segredos fora do código.",
            "Credenciais são configuradas fora do código."
          ]
        ],
        "security": [
          "Nenhum segredo é versionado.",
          "A API não expõe dados do negócio sem autenticação."
        ],
        "tests": [
          "A documentação do projeto lista testes do backend para pedidos, cardápio, painel e pagamentos simulados. A confirmação automática foi validada apenas em homologação, sem cobrança real."
        ],
        "learn": [
          "Testar confirmação automática exige verificar quando o pedido pode entrar na fila da cozinha.",
          "Documentar o produto (PRD e pacotes) ajudou a manter o escopo do app."
        ],
        "status": "Projeto complementar com código privado: aplicação Expo e React Native, API FastAPI e MongoDB. Os dados do negócio não são divulgados.",
        "avail": [
          "Privado",
          "Existe, divulgação pública não validada",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Mobile orders",
      "status": "Private source code",
      "tagline": "Ordering application",
      "summary": "Case study of an ordering application for a family food business.",
      "metaDesc": "Case study of an ordering application for a family food business.",
      "ogDesc": "Case study of an ordering application for a family food business.",
      "eyebrow": "Ordering application · CASE STUDY",
      "lead": "Case study of an ordering application for a family food business.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Organize the ordering workflow of a real business."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Catalog, cart, checkout and order tracking."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Expo/React Native interface and FastAPI with MongoDB persistence."
          ],
          "flow": [
            "Expo / React Native",
            "FastAPI",
            "MongoDB"
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Meal catalog, item selection and shopping cart.",
            "Checkout and order tracking.",
            "Kitchen preparation queue and order status updates."
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "items": [
            "The mobile interface consumes a separate API, keeping business rules in the backend.",
            "The API uses document storage for orders.",
            "The public case study excludes customer data, credentials and real payment operations."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "The README describes pytest tests and application/API integration. No real transaction was executed during this review."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/dona-joana/interface.png",
          "alt": "Historical meal catalog screenshot, with prices at the time of capture.",
          "caption": "Historical meal catalog screenshot, with prices at the time of capture."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Private source code. No public demonstration is offered on this page."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "The shop uses the system to receive orders through the catalog and cart, organize kitchen preparation, and let customers track orders. Staff confirm direct Pix payments. Automatic confirmation was tested in a sandbox and is not active in the workflow described here.",
        "flow": [
          "Catalog",
          "Cart",
          "Order submission",
          "Kitchen preparation queue",
          "Order tracking"
        ],
        "rules": [
          "For direct Pix payments, staff check the payment before confirming it.",
          "Business data leaves the API only with authentication."
        ],
        "challenges": [
          [
            "Using one codebase on mobile and web.",
            "Expo and React Native app with a published web version."
          ],
          [
            "Keeping secrets out of the code.",
            "Credentials are configured outside the code."
          ]
        ],
        "security": [
          "No secret is versioned.",
          "The API does not expose business data without authentication."
        ],
        "tests": [
          "The project documentation lists backend tests for orders, the menu, the dashboard, and simulated payments. Automatic confirmation was validated only in a sandbox, with no real charge."
        ],
        "learn": [
          "Testing automatic confirmation requires checking when an order may enter the kitchen queue.",
          "Product documentation (PRD and packages) helped keep the app's scope."
        ],
        "status": "Complementary project with private code: Expo and React Native app, FastAPI API and MongoDB. Business data is not disclosed.",
        "avail": [
          "Private",
          "Exists, public listing not cleared",
          "Available",
          "Published"
        ]
      }
    }
  },
  {
    "id": "cofre",
    "name": "Cofre",
    "group": "personal",
    "category": "web",
    "applicationCategory": "SecurityApplication",
    "accent": "#60a5fa",
    "isPrivate": true,
    "hasCompactAccess": false,
    "coverSource": "cofre/1-login.png",
    "appAccess": false,
    "links": {
      "repo": null,
      "live": null,
      "liveLabel": null
    },
    "cardTags": [
      "React",
      "TypeScript",
      "PostgreSQL",
      "AES-GCM"
    ],
    "tags": [
      "React",
      "TypeScript",
      "PostgreSQL",
      "AES-GCM"
    ],
    "pt": {
      "coverSubtitle": "Segurança de aplicações",
      "status": "Código-fonte privado",
      "tagline": "Segurança de aplicações",
      "summary": "Estudo de caso de um gerenciador de credenciais com criptografia e controle de acesso.",
      "metaDesc": "Estudo de caso de um gerenciador de credenciais com criptografia e controle de acesso.",
      "ogDesc": "Estudo de caso de um gerenciador de credenciais com criptografia e controle de acesso.",
      "eyebrow": "Segurança de aplicações · ESTUDO DE CASO",
      "lead": "Estudo de caso de um gerenciador de credenciais com criptografia e controle de acesso.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Estudar armazenamento protegido e controle de acesso a informações confidenciais."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Credenciais mascaradas, autenticação multifator opcional e registro de eventos de acesso."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Aplicação TypeScript com PostgreSQL e criptografia autenticada no servidor."
          ],
          "flow": [
            "React / TypeScript",
            "Servidor / autenticação",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Organização de credenciais por projeto e área pessoal.",
            "Mascaramento de segredos na interface, revelação e cópia controladas.",
            "Autenticação multifator opcional e registro de eventos de acesso."
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "items": [
            "A criptografia autenticada AES-256-GCM ocorre no servidor, mantendo a chave fora do frontend.",
            "A autorização distingue credenciais de projeto e registros pessoais.",
            "Operações sensíveis são auditadas. O cadastro público permanece fechado."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "A arquitetura e os controles descritos estão documentados no repositório privado. Esta apresentação não constitui certificação ou auditoria independente de segurança."
        ]
      },
      "screenshots": [
        {"src": "/assets/projects/cofre/1-login.png", "alt": "Tela de login do Cofre, com campos de e-mail e senha", "caption": "Tela de login, captura de ambiente de teste isolado, sem dados reais."},
        {"src": "/assets/projects/cofre/2-projetos.png", "alt": "Catálogo de projetos do Cofre vazio, com menu lateral e botão Novo projeto", "caption": "Catálogo de projetos vazio, captura de ambiente de teste isolado, sem dados reais."}
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Código-fonte privado. Esta página não disponibiliza demonstração pública."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "Credenciais de projetos e contas pessoais acabam em planilhas e anotações. O Cofre guarda segredos cifrados e registra cada visualização.",
        "flow": [
          "Login (cadastro fechado)",
          "Projetos e Pessoal",
          "Segredo mascarado",
          "Revelar ou copiar",
          "Evento de auditoria"
        ],
        "rules": [
          "A primeira conta só vira administradora se o e-mail bater com INITIAL_ADMIN_EMAIL.",
          "Credenciais privadas ficam com o dono e os administradores. Compartilhamento respeita concessões individuais.",
          "Senha temporária bloqueia o cofre até a troca confirmada.",
          "O último administrador não pode ser removido nem rebaixado."
        ],
        "challenges": [
          [
            "Nunca guardar segredo em texto puro.",
            "Cifra AES-256-GCM no servidor, com chave mestra independente do segredo de autenticação e versionada (VAULT_MASTER_KEY_Vn)."
          ],
          [
            "Auditar sem perder consistência.",
            "A alteração e o evento de auditoria são gravados na mesma transação."
          ],
          [
            "Proteger login e conta.",
            "Rate limiting em /sign-in/email, MFA/TOTP opcional com códigos de recuperação e revogação de sessões ao trocar senha."
          ]
        ],
        "security": [
          "A chave mestra nunca vai ao frontend, a logs, URLs ou commits.",
          "Cadastro público fechado, com usuários provisionados internamente.",
          "Visualização e cópia de segredos geram trilha de auditoria."
        ],
        "tests": [
          "Cinco arquivos de teste em scripts/: backup do banco, verificação de marca, veredito do smoke de navegador, invariante de autenticação e plugin PWA. Existência confirmada pela listagem do repositório; os testes não foram executados nesta auditoria. Este estudo não afirma cobertura total."
        ],
        "learn": [
          "Segurança de cofre é mais política de acesso e auditoria do que criptografia isolada.",
          "Transação única para dado e auditoria evita trilha incompleta."
        ],
        "status": "Uso pessoal, com código privado e sem cadastro público. Esta apresentação não constitui certificação nem auditoria independente de segurança. Os registros do cofre nunca aparecem aqui.",
        "avail": [
          "Privado",
          "Não divulgada",
          "Disponível",
          "Em uso pessoal"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Application security",
      "status": "Private source code",
      "tagline": "Application security",
      "summary": "Case study of a credential manager with encryption and access control.",
      "metaDesc": "Case study of a credential manager with encryption and access control.",
      "ogDesc": "Case study of a credential manager with encryption and access control.",
      "eyebrow": "Application security · CASE STUDY",
      "lead": "Case study of a credential manager with encryption and access control.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Study protected storage and access control for confidential information."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Masked credentials, optional multifactor authentication and access event logging."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "TypeScript application with PostgreSQL and authenticated server-side encryption."
          ],
          "flow": [
            "React / TypeScript",
            "Server / authentication",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Credential organization by project and personal area.",
            "Masked secrets in the interface, controlled reveal and copy actions.",
            "Optional multi-factor authentication and access event logging."
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "items": [
            "Authenticated AES-256-GCM encryption takes place on the server, keeping the key away from the frontend.",
            "Authorization distinguishes project credentials from personal records.",
            "Sensitive operations are audited. Public registration remains closed."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "The architecture and controls are documented in the private repository. This case study is not an independent security audit or certification."
        ]
      },
      "screenshots": [
        {"src": "/assets/projects/cofre/1-login.png", "alt": "Cofre login screen with email and password fields", "caption": "Login screen, captured in an isolated test environment, no real data."},
        {"src": "/assets/projects/cofre/2-projetos.png", "alt": "Empty Cofre project catalog with side menu and New project button", "caption": "Empty project catalog, captured in an isolated test environment, no real data."}
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Private source code. No public demonstration is offered on this page."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "Project and personal credentials end up in spreadsheets and notes. Cofre stores encrypted secrets and logs every view.",
        "flow": [
          "Login (sign-up closed)",
          "Projects and Personal",
          "Masked secret",
          "Reveal or copy",
          "Audit event"
        ],
        "rules": [
          "The first account becomes administrator only if the e-mail matches INITIAL_ADMIN_EMAIL.",
          "Private credentials stay with the owner and administrators. Sharing respects individual grants.",
          "A temporary password blocks the vault until a confirmed change.",
          "The last administrator cannot be removed or demoted."
        ],
        "challenges": [
          [
            "Never storing a secret in plain text.",
            "AES-256-GCM encryption on the server, with a master key independent of the auth secret and versioned (VAULT_MASTER_KEY_Vn)."
          ],
          [
            "Auditing without losing consistency.",
            "The change and its audit event are written in the same transaction."
          ],
          [
            "Protecting login and account.",
            "Rate limiting on /sign-in/email, optional MFA/TOTP with recovery codes, and session revocation on password change."
          ]
        ],
        "security": [
          "The master key never reaches the frontend, logs, URLs or commits.",
          "Public sign-up is closed, with users provisioned internally.",
          "Viewing and copying secrets produces an audit trail."
        ],
        "tests": [
          "Five test files in scripts/: database backup, brand check, browser smoke verdict, authentication invariant and PWA plugin. Existence confirmed from the repository file listing; the tests were not run in this audit. This case study does not claim full coverage."
        ],
        "learn": [
          "Vault security is more about access policy and auditing than isolated encryption.",
          "A single transaction for data and audit avoids an incomplete trail."
        ],
        "status": "Personal use, with private code and no public sign-up. This presentation is not a certification or independent security audit. Vault records never appear here.",
        "avail": [
          "Private",
          "Not published",
          "Available",
          "Personal use"
        ]
      }
    }
  },
  {
    "id": "taskflow",
    "name": "NexoPlan",
    "group": "authorial",
    "category": "web",
    "applicationCategory": "ProductivityApplication",
    "accent": "#f87171",
    "isPrivate": false,
    "hasCompactAccess": false,
    "coverSource": "taskflow/login.png",
    "appAccess": false,
    "links": {
      "repo": "https://github.com/oenzoalmeida/taskflow",
      "live": "https://portfolio-enzo-almeida.pages.dev/demo/nexoplan/",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Abrir laboratório de planejamento",
        "en": "Open planning lab"
      }
    },
    "cardTags": [
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "tags": [
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "pt": {
      "coverSubtitle": "Gestão de tarefas",
      "status": null,
      "tagline": "Gestão de tarefas",
      "summary": "Gerenciador de tarefas com autenticação, isolamento de dados por usuário e indicadores de progresso.",
      "metaDesc": "Gerenciador de tarefas com autenticação, isolamento de dados por usuário e indicadores de progresso.",
      "ogDesc": "Gerenciador de tarefas com autenticação, isolamento de dados por usuário e indicadores de progresso.",
      "eyebrow": "Gestão de tarefas · ESTUDO DE CASO",
      "lead": "Gerenciador de tarefas com autenticação, isolamento de dados por usuário e indicadores de progresso.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Organizar tarefas pessoais e acompanhar sua conclusão."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Cadastro, filtros, conclusão e exclusão de tarefas, com painel administrativo separado."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Criação, edição, filtros, conclusão e exclusão de tarefas.",
            "Autenticação e isolamento de tarefas por usuário.",
            "Painel administrativo de gestão de contas sem acesso ao conteúdo das tarefas."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Frontend JavaScript e API Express com PostgreSQL e sessão autenticada."
          ],
          "flow": [
            "Interface JavaScript",
            "API Express",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "paragraphs": [
            "Interface e API compartilham a mesma origem para evitar problemas de cookies entre domínios. Não há recuperação de senha ou verificação de e-mail."
          ]
        },
        {
          "heading": "Situação do projeto",
          "paragraphs": [
            "Código-fonte público."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "A documentação descreve testes de segurança, isolamento de tarefas e limitação de autenticação."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/taskflow/login.png",
          "alt": "Tela de entrada do NexoPlan com abas Entrar e Criar conta",
          "caption": "Interface documentada existente."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Código-fonte público."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/taskflow",
          "label": "Código no GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/nexoplan/",
          "label": "Abrir laboratório de planejamento"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://taskflow-backend-rosy.vercel.app",
          "label": "Abrir aplicação (com login)"
        },
        {
          "type": "note",
          "text": "O laboratório calcula um cronograma fictício sem login. A conta de demonstração da aplicação original continua indisponível."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "Projeto para praticar autenticação, isolamento de dados por usuário e publicação em nuvem com um problema familiar: listas de tarefas.",
        "flow": [
          "Cadastro e login",
          "Tarefas do usuário",
          "Filtros e progresso",
          "Painel administrativo"
        ],
        "rules": [
          "Cada usuário vê só as próprias tarefas.",
          "Administrador vê estatísticas e ativa ou desativa contas, sem acesso ao conteúdo das tarefas.",
          "A exclusão da conta apaga usuário e tarefas definitivamente."
        ],
        "challenges": [
          [
            "Garantir isolamento entre usuários.",
            "Consultas filtradas pelo usuário autenticado, com testes de regressão de segurança no CI."
          ],
          [
            "Trocar senha temporária com segurança.",
            "Troca obrigatória na primeira entrada, coberta por testes do backend."
          ]
        ],
        "security": [
          "Senhas com bcrypt (custo 12) e sessão JWT em cookie HttpOnly e Secure.",
          "CORS restrito ao domínio do frontend e consultas parametrizadas.",
          "Sem analytics nem cookies de terceiros."
        ],
        "tests": [
          "O CI executa testes do backend com PostgreSQL 16: regressões de segurança, limitador de autenticação, troca de senha, CRUD de tarefas e isolamento entre usuários."
        ],
        "learn": [
          "Um projeto pequeno é um bom espaço para praticar segurança de verdade."
        ],
        "status": "Hospedagem conforme a documentação do repositório: frontend no Firebase Hosting, backend serverless na Vercel e PostgreSQL no Neon. A documentação do repositório informa que o acesso de demonstração está temporariamente indisponível.",
        "avail": [
          "Público",
          "Aplicação no ar, sem conta demo",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Task management",
      "status": null,
      "tagline": "Task management",
      "summary": "Task manager with authentication, per-user data isolation and progress indicators.",
      "metaDesc": "Task manager with authentication, per-user data isolation and progress indicators.",
      "ogDesc": "Task manager with authentication, per-user data isolation and progress indicators.",
      "eyebrow": "Task management · CASE STUDY",
      "lead": "Task manager with authentication, per-user data isolation and progress indicators.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Organize personal tasks and track completion."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Task creation, filtering, completion and deletion, with a separate administration dashboard."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Task creation, editing, filtering, completion and deletion.",
            "Authentication and user-specific task isolation.",
            "Account administration without access to task contents."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "JavaScript frontend and Express API with PostgreSQL and authenticated sessions."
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
            "The interface and API share the same origin to avoid cross-domain cookie issues. Password recovery and email verification are unavailable."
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
          "Documentation describes security, task isolation and authentication rate-limit tests."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/taskflow/login.png",
          "alt": "NexoPlan sign-in screen with Sign in and Create account tabs",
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
          "href": "https://github.com/oenzoalmeida/taskflow",
          "label": "Code on GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/nexoplan/en/",
          "label": "Open planning lab"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://taskflow-backend-rosy.vercel.app",
          "label": "Open application (sign-in required)"
        },
        {
          "type": "note",
          "text": "The lab calculates a fictional schedule without sign-in. The original application’s demo account remains unavailable."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "A project to practice authentication, per-user data isolation and cloud deployment with a familiar problem: task lists.",
        "flow": [
          "Sign-up and login",
          "User tasks",
          "Filters and progress",
          "Admin panel"
        ],
        "rules": [
          "Each user sees only their own tasks.",
          "The administrator sees statistics and activates or deactivates accounts, with no access to task content.",
          "Deleting an account permanently removes the user and tasks."
        ],
        "challenges": [
          [
            "Guaranteeing isolation between users.",
            "Queries filtered by the authenticated user, with security regression tests in CI."
          ],
          [
            "Changing a temporary password safely.",
            "A mandatory change on first login, covered by backend tests."
          ]
        ],
        "security": [
          "bcrypt passwords (cost 12) and JWT sessions in HttpOnly, Secure cookies.",
          "CORS restricted to the frontend domain and parameterized queries.",
          "No analytics or third-party cookies."
        ],
        "tests": [
          "CI runs backend tests with PostgreSQL 16: security regressions, authentication rate limiter, password change, task CRUD and user isolation."
        ],
        "learn": [
          "A small project is a good place to practice real security."
        ],
        "status": "Hosting as documented in the repository: frontend on Firebase Hosting, serverless backend on Vercel and PostgreSQL on Neon. The repository documentation states that the demo login is temporarily unavailable.",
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
    "id": "devjourney",
    "name": "DevJourney",
    "group": "authorial",
    "category": "web",
    "applicationCategory": "EducationalApplication",
    "accent": "#fbbf24",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "devjourney/02-trilhas.png",
    "appAccess": true,
    "links": {
      "repo": "https://github.com/oenzoalmeida/devjourney",
      "live": "https://devjourney-app.netlify.app",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Acessar aplicação",
        "en": "Open application"
      }
    },
    "cardTags": [
      "HTML",
      "CSS",
      "JavaScript",
      "PWA"
    ],
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "PWA"
    ],
    "pt": {
      "coverSubtitle": "Aprendizado interativo",
      "status": null,
      "tagline": "Aprendizado interativo",
      "summary": "Plataforma educacional com 12 trilhas e 60 desafios de programação e Ciência da Computação, com correção automática e execução real no navegador.",
      "metaDesc": "Plataforma educacional com 12 trilhas e 60 desafios de programação e Ciência da Computação, com correção automática e execução real no navegador.",
      "ogDesc": "Plataforma educacional com trilhas, desafios corrigidos na hora, laboratórios e visualizadores. Tudo roda no navegador, sem conta e offline.",
      "eyebrow": "Aprendizado interativo · ESTUDO DE CASO",
      "lead": "Plataforma educacional estática para aprender programação e Ciência da Computação praticando: 12 trilhas, 60 desafios com correção automática, laboratórios e visualizadores, tudo no navegador.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Ensinar programação e Ciência da Computação com prática real, sem exigir conta, instalação ou servidor, e sem enviar o código do estudante para lugar nenhum."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Plataforma estática com 12 trilhas e 60 desafios com correção automática. JavaScript, Python e SQL rodam de verdade no navegador, em workers isolados, com laboratórios guiados e visualizadores de algoritmos."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Aplicação estática sem backend. Os interpretadores rodam em Web Workers com WebAssembly (Pyodide para Python, sql.js para SQLite), o progresso fica no navegador e o app abre offline depois do primeiro acesso."
          ],
          "flow": [
            "HTML / CSS",
            "JavaScript",
            "Web Workers",
            "WebAssembly",
            "Service Worker",
            "localStorage"
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "12 trilhas e 60 desafios com correção automática, dicas progressivas e pontuação em XP.",
            "Execução real de JavaScript, Python e SQL no navegador, em workers sem acesso à rede.",
            "Laboratórios de Git, terminal, processos, memória, redes e HTML, com distintivos que separam execução real de simulação.",
            "Visualizadores de algoritmos (Dijkstra, ordenações e árvores) e versão instalável que funciona offline."
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "items": [
            "Sem conta nem backend: o progresso fica no dispositivo e não é sincronizado entre navegadores.",
            "Os laboratórios de terminal, Git, redes e sistemas operacionais são simulações didáticas, sempre identificadas como tal.",
            "Os runtimes de Python e SQL são versionados no repositório e conferidos por SHA-256 na build, sem downloads externos.",
            "CSP estrita: os workers de execução não têm acesso à rede e a pré-visualização de HTML do estudante é sanitizada e isolada em iframe."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "Release v1.0.0 publicado com CI verde no GitHub Actions. Nesta rodada, a suíte completa rodou contra a URL pública: 60 desafios resolvidos de ponta a ponta, testes de segurança (worker sem rede, pré-visualização hostil sem vazamentos, importação maliciosa sanitizada), modo offline, matriz de layout de 320 a 1920 px, acessibilidade e desempenho, em Chromium e WebKit, sem falhas."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/devjourney/01-home.png",
          "alt": "Página inicial do DevJourney com o botão de começar e os cartões de apresentação",
          "caption": "Captura da versão 1.1.4 em ambiente local."
        },
        {
          "src": "/assets/projects/devjourney/03-desafio.png",
          "alt": "Desafio de quiz do DevJourney com enunciado, alternativas e botão de responder",
          "caption": "Captura da versão 1.1.4 em ambiente local."
        },
        {
          "src": "/assets/projects/devjourney/04-viz-dijkstra.png",
          "alt": "Visualizador do algoritmo de Dijkstra com um grafo de sete vértices e controles de execução",
          "caption": "Captura da versão 1.1.4 em ambiente local."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://devjourney-app.netlify.app",
          "label": "Acessar aplicação"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/devjourney",
          "label": "Ver código no GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Aprender a programar exige prática, mas ambientes de execução costumam pedir instalação, conta ou um servidor que receba o código do estudante. O DevJourney leva a prática para o navegador, com privacidade por desenho.",
        "flow": [
          "Escolher trilha",
          "Desafio com dicas progressivas",
          "Execução e correção automática",
          "XP, conquistas e progresso local"
        ],
        "rules": [
          "12 trilhas com 60 desafios corrigidos na hora, com dicas progressivas e pontuação em XP.",
          "JavaScript, Python e SQL executam de verdade em workers isolados; os demais laboratórios são simulações identificadas.",
          "Nenhum dado sai do navegador: sem conta, sem servidor e sem envio de código."
        ],
        "challenges": [
          [
            "Executar código do estudante com segurança.",
            "Workers dedicados com CSP própria e sem acesso à rede, e pré-visualização de HTML sanitizada em iframe isolado."
          ],
          [
            "Distribuir Python e SQL sem backend.",
            "Pyodide e sql.js em WebAssembly, versionados no repositório e conferidos por SHA-256 na build."
          ],
          [
            "Funcionar sem internet.",
            "Service Worker com pré-cache do app inteiro e cache sob demanda dos runtimes."
          ]
        ],
        "security": [
          "Nenhum dado sai do navegador: o progresso fica no armazenamento local.",
          "CSP estrita por página, COOP same-origin, nosniff e Permissions-Policy restritiva, aplicados pela hospedagem via arquivo de cabeçalhos.",
          "Testes de segurança com navegador real confirmam que o worker não emite nenhuma requisição externa e que a pré-visualização bloqueia scripts, handlers e recursos remotos."
        ],
        "tests": [
          "CI no GitHub Actions verde no commit do release v1.0.0.",
          "Nesta rodada, a suíte completa rodou contra a URL pública em Chromium e WebKit: 60 desafios de ponta a ponta, segurança, offline, layout em 6 larguras, acessibilidade (teclado, contraste, temas) e desempenho real de rede, sem falhas.",
          "Verificação HTTP da hospedagem: 17 checagens de cabeçalhos, tipos MIME de WebAssembly e políticas de cache, todas aprovadas."
        ],
        "learn": [
          "WebAssembly permite ensinar com execução real sem abrir mão da privacidade.",
          "CSP bem aplicada transforma o navegador em ambiente de execução isolado, sem servidor."
        ],
        "status": "Versão 1.0.0 publicada, com código aberto e demonstração pública no ar. O progresso não é sincronizado entre dispositivos.",
        "avail": [
          "Público",
          "Acesso livre, sem conta",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Interactive learning",
      "status": null,
      "tagline": "Interactive learning",
      "summary": "Educational platform with 12 tracks and 60 programming and Computer Science challenges, with automatic grading and real in-browser execution.",
      "metaDesc": "Educational platform with 12 tracks and 60 programming and Computer Science challenges, with automatic grading and real in-browser execution.",
      "ogDesc": "Educational platform with tracks, instantly graded challenges, labs and visualizers. Everything runs in the browser, with no account and offline.",
      "eyebrow": "Interactive learning · CASE STUDY",
      "lead": "Static educational platform for learning programming and Computer Science by doing: 12 tracks, 60 challenges with automatic grading, labs and visualizers, all in the browser.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Teach programming and Computer Science with real practice, without requiring an account, installation or a server, and without sending the student's code anywhere."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "A static platform with 12 tracks and 60 automatically graded challenges. JavaScript, Python and SQL run for real in the browser, inside isolated workers, with guided labs and algorithm visualizers."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Static application with no backend. The interpreters run in Web Workers with WebAssembly (Pyodide for Python, sql.js for SQLite), progress stays in the browser and the app opens offline after the first visit."
          ],
          "flow": [
            "HTML / CSS",
            "JavaScript",
            "Web Workers",
            "WebAssembly",
            "Service Worker",
            "localStorage"
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "12 tracks and 60 challenges with automatic grading, progressive hints and XP scoring.",
            "Real execution of JavaScript, Python and SQL in the browser, in workers with no network access.",
            "Git, terminal, processes, memory, networking and HTML labs, with badges that separate real execution from simulation.",
            "Algorithm visualizers (Dijkstra, sorting and trees) and an installable version that works offline."
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "items": [
            "No account and no backend: progress stays on the device and is not synchronized across browsers.",
            "The terminal, Git, networking and operating systems labs are didactic simulations, always labeled as such.",
            "The Python and SQL runtimes are versioned in the repository and verified with SHA-256 at build time, with no external downloads.",
            "Strict CSP: execution workers have no network access and the student's HTML preview is sanitized and isolated in an iframe."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "Release v1.0.0 published with green CI on GitHub Actions. In this round, the full suite ran against the public URL: 60 challenges solved end to end, security tests (worker with no network, hostile preview with no leaks, malicious import sanitized), offline mode, a 320 to 1920 px layout matrix, accessibility and performance, on Chromium and WebKit, with no failures."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/devjourney/01-home.png",
          "alt": "DevJourney home page with the start button and introduction cards",
          "caption": "Screenshot of version 1.1.4 running locally."
        },
        {
          "src": "/assets/projects/devjourney/03-desafio.png",
          "alt": "DevJourney quiz challenge with prompt, answer choices and a submit button",
          "caption": "Screenshot of version 1.1.4 running locally."
        },
        {
          "src": "/assets/projects/devjourney/04-viz-dijkstra.png",
          "alt": "Dijkstra algorithm visualizer with a seven-vertex graph and playback controls",
          "caption": "Screenshot of version 1.1.4 running locally."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://devjourney-app.netlify.app",
          "label": "Open application"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/devjourney",
          "label": "View code on GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Learning to program takes practice, but execution environments usually require installation, an account or a server that receives the student's code. DevJourney brings practice to the browser, private by design.",
        "flow": [
          "Pick a track",
          "Challenge with progressive hints",
          "Execution and automatic grading",
          "XP, achievements and local progress"
        ],
        "rules": [
          "12 tracks with 60 instantly graded challenges, with progressive hints and XP scoring.",
          "JavaScript, Python and SQL execute for real in isolated workers; the other labs are labeled simulations.",
          "No data leaves the browser: no account, no server and no code uploads."
        ],
        "challenges": [
          [
            "Running student code safely.",
            "Dedicated workers with their own CSP and no network access, plus a sanitized HTML preview in an isolated iframe."
          ],
          [
            "Shipping Python and SQL without a backend.",
            "Pyodide and sql.js in WebAssembly, versioned in the repository and verified with SHA-256 at build time."
          ],
          [
            "Working without internet.",
            "A Service Worker that precaches the whole app and caches runtimes on demand."
          ]
        ],
        "security": [
          "No data leaves the browser: progress stays in local storage.",
          "Strict per-page CSP, same-origin COOP, nosniff and a restrictive Permissions-Policy, applied by the hosting through a headers file.",
          "Security tests with a real browser confirm the worker emits no external requests and the preview blocks scripts, handlers and remote resources."
        ],
        "tests": [
          "Green CI on GitHub Actions at the v1.0.0 release commit.",
          "In this round, the full suite ran against the public URL on Chromium and WebKit: 60 end-to-end challenges, security, offline, layout at 6 widths, accessibility (keyboard, contrast, themes) and real network performance, with no failures.",
          "HTTP verification of the hosting: 17 checks of headers, WebAssembly MIME types and cache policies, all passing."
        ],
        "learn": [
          "WebAssembly makes it possible to teach with real execution without giving up privacy.",
          "A well-applied CSP turns the browser into an isolated execution environment, with no server."
        ],
        "status": "Version 1.0.0 published, with open source code and a public live demo. Progress is not synchronized across devices.",
        "avail": [
          "Public",
          "Open access, no account",
          "Available",
          "Published"
        ]
      }
    }
  },
  {
    "id": "routelab",
    "name": "RouteLab",
    "group": "authorial",
    "category": "web",
    "applicationCategory": "EducationalApplication",
    "accent": "#a3e635",
    "isPrivate": false,
    "hasCompactAccess": true,
    "coverSource": "routelab/home-desktop.png",
    "appAccess": false,
    "links": {
      "live": "https://routelab-c6r.pages.dev",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Acessar aplicação",
        "en": "Open application"
      },
      "repo": "https://github.com/oenzoalmeida/routelab"
    },
    "cardTags": [
      "TypeScript",
      "Grafos",
      "Algoritmos",
      "Educacional"
    ],
    "tags": [
      "TypeScript",
      "React",
      "Grafos",
      "Dijkstra",
      "A*",
      "Bellman-Ford"
    ],
    "pt": {
      "coverSubtitle": "Laboratório de grafos e rotas",
      "status": "Aplicação pública",
      "tagline": "Algoritmos de rotas em grafos",
      "summary": "Laboratório interativo de rotas em grafos: BFS, DFS, Dijkstra, A* e Bellman-Ford executados no navegador, com cenários prontos e edição de grafos próprios.",
      "metaDesc": "RouteLab: laboratório interativo de rotas em grafos no navegador. BFS, DFS, Dijkstra, A* e Bellman-Ford com cenários prontos, grafo próprio, exportação e importação em JSON.",
      "ogDesc": "Laboratório interativo de rotas em grafos no navegador: BFS, DFS, Dijkstra, A* e Bellman-Ford.",
      "eyebrow": "Algoritmos & visualização · PROJETO",
      "lead": "Laboratório interativo de rotas em grafos que roda inteiro no navegador. BFS, DFS, Dijkstra, A* e Bellman-Ford sobre cenários prontos ou grafos criados pelo visitante, com exportação e importação em JSON. Projeto em desenvolvimento ativo.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Tornar observável o comportamento dos algoritmos clássicos de caminho em grafos, comparando expansões, custos e limites de cada um."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Um laboratório estático no navegador: o visitante escolhe um cenário ou desenha o próprio grafo, define origem e destino e observa cada algoritmo trabalhar."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "BFS, DFS, Dijkstra, A* e Bellman-Ford, com explicação curta de cada um.",
            "Cenários prontos: mapa de cidade, atalho caro, pesos negativos, ciclo negativo, grafo desconexo, direcionado com ciclos e grade com obstáculos.",
            "Edição de grafo próprio com vértices e arestas, geração aleatória e exportação e importação em JSON.",
            "Grafos direcionados ou não, com peso representando distância, tempo ou custo."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Aplicação estática em React, TypeScript e Vite, sem servidor nem conta. Toda a execução acontece no navegador."
          ],
          "flow": [
            "Cenário ou grafo próprio",
            "Algoritmo escolhido",
            "Execução no navegador",
            "Resultado e comparação"
          ]
        },
        {
          "heading": "Decisões e aprendizados",
          "items": [
            "Bellman-Ford aceita pesos negativos e detecta ciclos negativos alcançáveis; Dijkstra exige pesos não negativos.",
            "A* tem o mesmo custo mínimo de Dijkstra; o ganho em expansões depende da heurística e do grafo."
          ]
        },
        {
          "heading": "Escopo e limitações",
          "paragraphs": [
            "Laboratório educacional, sem backend, sem conta e sem persistência fora do navegador."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Site público e utilizável",
          "Cenários prontos documentados na própria interface",
          "Execução integral no navegador, sem backend"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/routelab/home-desktop.png",
          "alt": "Tela inicial do RouteLab com o grafo do cenário de demonstração",
          "caption": "Captura real do RouteLab."
        },
        {
          "src": "/assets/projects/routelab/resultado-desktop.png",
          "alt": "Resultado de uma execução de algoritmo no RouteLab",
          "caption": "Captura real do RouteLab."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://routelab-c6r.pages.dev",
          "label": "Acessar aplicação"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/routelab",
          "label": "Código no GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Algoritmos de caminho em grafos aparecem em rotas, redes e jogos, mas o comportamento deles fica abstrato sem uma visualização. O RouteLab torna essa execução observável e comparável no navegador.",
        "flow": [
          "Escolha do cenário ou grafo próprio",
          "Origem e destino",
          "Execução do algoritmo",
          "Comparação de custo e expansões"
        ],
        "rules": [
          "BFS minimiza o número de arestas e ignora pesos.",
          "Dijkstra e A* retornam o custo mínimo com pesos não negativos.",
          "Bellman-Ford aceita pesos negativos e detecta ciclos negativos alcançáveis."
        ],
        "challenges": [
          [
            "Mostrar diferenças reais entre algoritmos.",
            "Cenários prontos que isolam cada caso: pesos negativos, ciclo negativo, grafo desconexo e obstáculos."
          ]
        ],
        "security": [
          "Aplicação estática, sem conta e sem envio de dados.",
          "Importação e exportação de grafos em JSON, local no navegador."
        ],
        "tests": [
          "Validação manual dos cenários prontos e das execuções no navegador."
        ],
        "learn": [
          "A heurística do A* só ajuda quando os pesos acompanham a geometria do grafo."
        ],
        "status": "Site público e utilizável.",
        "avail": [
          "Público",
          "Disponível",
          "Indisponível",
          "Site público"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Graph and route lab",
      "status": "Public application",
      "tagline": "Graph route algorithms",
      "summary": "Interactive graph route lab: BFS, DFS, Dijkstra, A* and Bellman-Ford running in the browser, with ready-made scenarios and custom graph editing.",
      "metaDesc": "RouteLab: interactive graph route lab in the browser. BFS, DFS, Dijkstra, A* and Bellman-Ford with ready-made scenarios, custom graphs and JSON export and import.",
      "ogDesc": "Interactive graph route lab in the browser: BFS, DFS, Dijkstra, A* and Bellman-Ford.",
      "eyebrow": "Algorithms & visualization · PROJECT",
      "lead": "Interactive graph route lab that runs entirely in the browser. BFS, DFS, Dijkstra, A* and Bellman-Ford over ready-made scenarios or visitor-drawn graphs, with JSON export and import. Project in active development.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Make the behavior of classic graph path algorithms observable, comparing expansions, costs and the limits of each one."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "A static lab in the browser: the visitor picks a scenario or draws their own graph, sets origin and destination and watches each algorithm work."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "BFS, DFS, Dijkstra, A* and Bellman-Ford, each with a short explanation.",
            "Ready-made scenarios: city map, expensive shortcut, negative weights, negative cycle, disconnected graph, directed with cycles and obstacle grid.",
            "Custom graph editing with vertices and edges, random generation and JSON export and import.",
            "Directed or undirected graphs, with weight as distance, time or cost."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Static application in React, TypeScript and Vite, with no server and no account. All execution happens in the browser."
          ],
          "flow": [
            "Scenario or custom graph",
            "Chosen algorithm",
            "Browser execution",
            "Result and comparison"
          ]
        },
        {
          "heading": "Decisions and lessons",
          "items": [
            "Bellman-Ford accepts negative weights and detects reachable negative cycles; Dijkstra requires non-negative weights.",
            "A* reaches the same minimum cost as Dijkstra; the expansion gain depends on the heuristic and the graph."
          ]
        },
        {
          "heading": "Scope and limitations",
          "paragraphs": [
            "Educational lab with no backend, no account and no persistence outside the browser."
          ]
        }
      ],
      "evidence": {
        "items": [
          "Public, usable site",
          "Ready-made scenarios documented in the interface itself",
          "Full in-browser execution, no backend"
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/routelab/home-desktop.png",
          "alt": "RouteLab home screen with the demo scenario graph",
          "caption": "Real capture of RouteLab."
        },
        {
          "src": "/assets/projects/routelab/resultado-desktop.png",
          "alt": "Result of an algorithm run in RouteLab",
          "caption": "Real capture of RouteLab."
        }
      ],
      "asideBlocks": [
        {
          "type": "link",
          "variant": "main",
          "href": "https://routelab-c6r.pages.dev",
          "label": "Open application"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/routelab",
          "label": "Code on GitHub"
        }
      ],
      "hasAsideCover": false,
      "caseStudy": {
        "ctx": "Graph path algorithms show up in routing, networks and games, but their behavior stays abstract without visualization. RouteLab makes that execution observable and comparable in the browser.",
        "flow": [
          "Scenario or custom graph",
          "Origin and destination",
          "Algorithm run",
          "Cost and expansion comparison"
        ],
        "rules": [
          "BFS minimizes edge count and ignores weights.",
          "Dijkstra and A* return the minimum cost with non-negative weights.",
          "Bellman-Ford accepts negative weights and detects reachable negative cycles."
        ],
        "challenges": [
          [
            "Showing real differences between algorithms.",
            "Ready-made scenarios that isolate each case: negative weights, negative cycle, disconnected graph and obstacles."
          ]
        ],
        "security": [
          "Static application, no account and no data sent anywhere.",
          "JSON graph import and export, local in the browser."
        ],
        "tests": [
          "Manual validation of the ready-made scenarios and browser runs."
        ],
        "learn": [
          "The A* heuristic only helps when weights follow the graph geometry."
        ],
        "status": "Public, usable site.",
        "avail": [
          "Public",
          "Available",
          "Unavailable",
          "Public site"
        ]
      }
    }
  },
  {
    "id": "sistema-estoque",
    "name": "StockOpt",
    "group": "academic",
    "category": "web",
    "applicationCategory": "BusinessApplication",
    "accent": "#facc15",
    "isPrivate": false,
    "hasCompactAccess": false,
    "coverSource": "sistema-estoque/painel.png",
    "appAccess": false,
    "links": {
      "repo": "https://github.com/oenzoalmeida/sistema-estoque-python",
      "live": "https://oenzoa-estoque.web.app",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Acessar aplicação",
        "en": "Open application"
      }
    },
    "cardTags": [
      "Python",
      "JavaScript",
      "Firestore"
    ],
    "tags": [
      "Python",
      "JavaScript",
      "Firestore"
    ],
    "pt": {
      "coverSubtitle": "Controle de estoque",
      "status": null,
      "tagline": "Controle de estoque",
      "summary": "Controle de estoque na web e simulador local de estratégias de reposição.",
      "metaDesc": "Controle de estoque na web e simulador local de estratégias de reposição.",
      "ogDesc": "Controle de estoque na web e simulador local de estratégias de reposição.",
      "eyebrow": "Controle de estoque · ESTUDO DE CASO",
      "lead": "Controle de estoque na web e simulador local de estratégias de reposição.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Organizar produtos, controlar entradas e saídas e entender quando antecipar a reposição."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "Cadastro de produtos, alertas de estoque mínimo, filtros e histórico de movimentações."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Cadastro de produtos, filtros e alertas de estoque mínimo.",
            "Entradas e saídas com histórico de movimentações.",
            "Painel de indicadores e exportação CSV."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Versão original em Python orientado a objetos e versão web com Firestore."
          ],
          "flow": [
            "Interface web",
            "Regras de estoque",
            "Firestore"
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "paragraphs": [
            "A versão web preserva as regras do projeto Python original. O estoque não pode ficar negativo. A demonstração usa autenticação anônima e não deve receber dados reais."
          ]
        },
        {
          "heading": "Situação do projeto",
          "paragraphs": [
            "Código-fonte público."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "O README documenta 33 testes automatizados do modelo, incluindo validações, movimentações e indicadores."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/sistema-estoque/painel.png",
          "alt": "Painel do controle de estoque com indicadores, lista de produtos e histórico de movimentações (dados de demonstração)",
          "caption": "Interface documentada existente."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Código-fonte público."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/sistema-estoque-python",
          "label": "Código no GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "https://oenzoa-estoque.web.app",
          "label": "Acessar aplicação"
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "Um dos primeiros projetos da faculdade de Ciência da Computação: um sistema de estoque no terminal, com orientação a objetos e validações. Em 2026 ganhou uma versão web sobre as mesmas regras.",
        "flow": [
          "Cadastro do produto",
          "Entrada ou saída",
          "Movimentação registrada",
          "Painel e filtros"
        ],
        "rules": [
          "Toda movimentação exige quantidade inteira maior que zero, e a saída nunca passa do estoque.",
          "Não há produto com nome duplicado, e valores negativos são rejeitados.",
          "Valor em estoque é quantidade vezes preço.",
          "Na web, a quantidade só muda por movimentação, e o histórico é imutável (regras do Firestore proíbem editar ou excluir)."
        ],
        "challenges": [
          [
            "Levar um programa de terminal para a web sem mudar as regras.",
            "Motor puro em JavaScript (model.js) separado da interface e do Firestore."
          ],
          [
            "Preservar histórico ao excluir produtos.",
            "O nome do produto fica denormalizado em cada movimentação."
          ]
        ],
        "security": [
          "Autenticação anônima do Firebase e regras do Firestore que impedem alterar movimentações."
        ],
        "tests": [
          "Testes com node --test: motor de regras (model.test.mjs), transação de movimentação, regras do Firestore e emulador, além de um teste em Python (tests/test_estoque.py). Existência confirmada pela listagem do repositório; os testes não foram executados nesta auditoria."
        ],
        "learn": [
          "Separar regra de negócio da interface permitiu reaproveitar a lógica em outro ambiente."
        ],
        "status": "Projeto acadêmico preservado e evoluído. Código público, com a versão original em Python e a web, que, conforme a documentação do repositório, está no Firebase Hosting.",
        "avail": [
          "Público",
          "Disponível",
          "Disponível",
          "Concluído"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Inventory control",
      "status": null,
      "tagline": "Inventory management",
      "summary": "Web inventory management and a local simulator for replenishment strategies.",
      "metaDesc": "Web inventory management and a local simulator for replenishment strategies.",
      "ogDesc": "Web inventory management and a local simulator for replenishment strategies.",
      "eyebrow": "Inventory management · CASE STUDY",
      "lead": "Web inventory management and a local simulator for replenishment strategies.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Organize products, track stock movements, and understand when to reorder earlier."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "Product registration, low-stock alerts, filters and movement history."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Product registration, filters and minimum-stock alerts.",
            "Stock entries and withdrawals with movement history.",
            "Dashboard metrics and CSV export."
          ]
        },
        {
          "heading": "Architecture",
          "paragraphs": [
            "Original object-oriented Python version and web version with Firestore."
          ],
          "flow": [
            "Web interface",
            "Inventory rules",
            "Firestore"
          ]
        },
        {
          "heading": "Technical decisions and limitations",
          "paragraphs": [
            "The web version preserves the original Python project rules. Stock cannot become negative. The demo uses anonymous authentication and should not receive real data."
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
          "The README records 33 automated model tests, including validation, movements and metrics."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/sistema-estoque/painel.png",
          "alt": "Inventory control panel with indicators, product list and movement history (demo data)",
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
          "href": "https://github.com/oenzoalmeida/sistema-estoque-python",
          "label": "Code on GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "https://oenzoa-estoque.web.app",
          "label": "Open application"
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "One of the first projects of the Computer Science degree: a terminal inventory system with object orientation and validation. In 2026 it gained a web version on the same rules.",
        "flow": [
          "Product setup",
          "Stock in or out",
          "Movement recorded",
          "Dashboard and filters"
        ],
        "rules": [
          "Every movement needs a whole quantity above zero, and stock out never exceeds stock.",
          "No duplicate product names, and negative values are rejected.",
          "Stock value is quantity times price.",
          "On the web, quantity changes only through movements, and history is immutable (Firestore rules forbid editing or deleting)."
        ],
        "challenges": [
          [
            "Moving a terminal program to the web without changing the rules.",
            "A pure JavaScript engine (model.js) separated from the UI and Firestore."
          ],
          [
            "Keeping history when products are deleted.",
            "The product name is denormalized in each movement."
          ]
        ],
        "security": [
          "Firebase anonymous authentication and Firestore rules that prevent altering movements."
        ],
        "tests": [
          "Tests with node --test: rule engine (model.test.mjs), movement transaction, Firestore rules and emulator, plus a Python test (tests/test_estoque.py). Existence confirmed from the repository file listing; the tests were not run in this audit."
        ],
        "learn": [
          "Separating business rules from the interface allowed reusing the logic in another environment."
        ],
        "status": "Academic project preserved and evolved. Public code, with the original Python version and the web version, which, as documented in the repository, is on Firebase Hosting.",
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
    "id": "consumo-energia",
    "name": "EnergyLab",
    "group": "academic",
    "category": "web",
    "applicationCategory": "UtilitiesApplication",
    "accent": "#bef264",
    "isPrivate": false,
    "hasCompactAccess": false,
    "coverSource": "consumo-energia/simulador.png",
    "appAccess": false,
    "links": {
      "repo": "https://github.com/oenzoalmeida/consumo-energia",
      "live": "https://portfolio-enzo-almeida.pages.dev/demo/energylab/",
      "liveKind": "demo",
      "liveLabel": {
        "pt": "Abrir demo de consumo",
        "en": "Open energy demo"
      }
    },
    "cardTags": [
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "tags": [
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL"
    ],
    "pt": {
      "coverSubtitle": "Simulação de consumo",
      "status": null,
      "tagline": "Simulação de consumo",
      "summary": "Simulador web de consumo elétrico e laboratório local de previsão diária.",
      "metaDesc": "Simulador web de consumo elétrico e laboratório local de previsão diária.",
      "ogDesc": "Simulador web de consumo elétrico e laboratório local de previsão diária.",
      "eyebrow": "Simulação de consumo · ESTUDO DE CASO",
      "lead": "Simulador web de consumo elétrico e laboratório local de previsão diária.",
      "sections": [
        {
          "heading": "O desafio",
          "paragraphs": [
            "Estimar o impacto dos aparelhos na conta de energia."
          ]
        },
        {
          "heading": "A solução",
          "paragraphs": [
            "A aplicação web estima consumo e custo por aparelho. O laboratório Python compara previsões diárias e mede os erros separadamente."
          ]
        },
        {
          "heading": "Principais funcionalidades",
          "items": [
            "Cadastro de aparelhos, potência, tempo de uso e tarifa.",
            "Estimativas de consumo mensal, custo e projeção anual.",
            "Classificação de consumo e persistência de um cenário por usuário."
          ]
        },
        {
          "heading": "Arquitetura",
          "paragraphs": [
            "Interface web em JavaScript e API Express com persistência PostgreSQL."
          ],
          "flow": [
            "Interface JavaScript",
            "API Express",
            "PostgreSQL"
          ]
        },
        {
          "heading": "Decisões técnicas e limitações",
          "paragraphs": [
            "Os valores são estimativas e não incluem todos os componentes da fatura real. O README informa indisponibilidade temporária da credencial de demonstração."
          ]
        },
        {
          "heading": "Situação do projeto",
          "paragraphs": [
            "Código-fonte público."
          ]
        }
      ],
      "evidence": {
        "paragraphs": [
          "A documentação descreve testes de cálculo, segurança e controle de concorrência."
        ]
      },
      "screenshots": [
        {
          "src": "/assets/projects/consumo-energia/simulador.png",
          "alt": "Simulador de consumo de energia com consumo por aparelho e lista de aparelhos cadastrados (dados de demonstração)",
          "caption": "Interface documentada existente."
        }
      ],
      "asideBlocks": [
        {
          "type": "note",
          "text": "Código-fonte público."
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://github.com/oenzoalmeida/consumo-energia",
          "label": "Código no GitHub"
        },
        {
          "type": "link",
          "variant": "main",
          "href": "/demo/energylab/",
          "label": "Abrir demo de consumo"
        },
        {
          "type": "link",
          "variant": "secondary",
          "href": "https://consumo-energia-backend.vercel.app",
          "label": "Abrir aplicação (com login)"
        },
        {
          "type": "note",
          "text": "A demo do portfólio compara consumo sem login. A conta de demonstração da aplicação original continua indisponível."
        }
      ],
      "hasAsideCover": true,
      "caseStudy": {
        "ctx": "O EnergyLab nasceu em 2025 como trabalho acadêmico de consumo de energia. Foi reconstruído em 2026: a versão 2.0 foi registrada no GitHub em 30/07/2026. O simulador permite comparar aparelhos nas mesmas condições de uso: um aparelho de 60 W ligado por 4 horas ao dia usa 7,2 kWh em 30 dias; um de 9 W nas mesmas condições usa 1,08 kWh. Valores ilustrativos, sem representar uma conta real.",
        "flow": [
          "Aparelhos e tarifa",
          "Cálculo em kWh",
          "Custo mensal e anual",
          "Maior consumidor"
        ],
        "rules": [
          "Consumo mensal em kWh a partir de potência, horas e dias de uso.",
          "Um cenário por conta, salvo por usuário, com versionamento otimista.",
          "Administrador lista contas e ativa ou desativa, sem acesso à simulação."
        ],
        "challenges": [
          [
            "Evitar que duas abas sobrescrevam o cenário.",
            "Versionamento otimista no backend, coberto por testes."
          ],
          [
            "Guardar senha com segurança.",
            "Hash scrypt com sal aleatório e comparação em tempo constante."
          ]
        ],
        "security": [
          "Sessão JWT em cookie HttpOnly, Secure e SameSite, CORS restrito e consultas parametrizadas.",
          "Exclusão definitiva da conta pela interface."
        ],
        "tests": [
          "O CI executa testes das regras de cálculo do frontend e, no backend com PostgreSQL 16, testes de segurança, limitador, troca de senha e versionamento otimista."
        ],
        "learn": [
          "Cálculo puro e testável deixa a interface fina."
        ],
        "status": "Projeto acadêmico evoluído. Hospedagem conforme a documentação do repositório: frontend no Firebase Hosting, backend na Vercel e PostgreSQL no Neon. A documentação do repositório informa que a conta de demonstração está temporariamente indisponível.",
        "avail": [
          "Público",
          "Aplicação no ar, sem conta demo",
          "Disponível",
          "Publicado"
        ]
      }
    },
    "en": {
      "coverSubtitle": "Energy simulation",
      "status": null,
      "tagline": "Energy consumption simulation",
      "summary": "Web electricity consumption simulator and a local lab for daily forecasting.",
      "metaDesc": "Web electricity consumption simulator and a local lab for daily forecasting.",
      "ogDesc": "Web electricity consumption simulator and a local lab for daily forecasting.",
      "eyebrow": "Energy consumption simulation · CASE STUDY",
      "lead": "Web electricity consumption simulator and a local lab for daily forecasting.",
      "sections": [
        {
          "heading": "The challenge",
          "paragraphs": [
            "Estimate the impact of appliances on electricity bills."
          ]
        },
        {
          "heading": "The solution",
          "paragraphs": [
            "The web app estimates energy use and cost by appliance. The Python lab compares daily forecasts and measures their errors separately."
          ]
        },
        {
          "heading": "Main features",
          "items": [
            "Device registration, power, usage duration and tariff.",
            "Estimated monthly consumption, cost and annual projection.",
            "Consumption classification and persistence of one scenario per user."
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
