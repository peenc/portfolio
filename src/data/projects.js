export const projects = [
    {
        id: "inf-os-v1",
        title: "Sistema Operacional Indefinidos",
        img: "/images/inf-os.png",
        githubUrl: "",
        online: "https://indefinidos.com.br",
        backend: "Supabase + Edge Functions",
        frontend: "React 18 + Tailwind CSS",
        banco: "PostgreSQL",
        tecnologias: ["React 18", "Auth Supabase", "Login Sem Senha", "Tailwind CSS", "PDF Generation"],
        pt: {
            description: "Desenvolvimento do nosso próprio 'Operating System'. Arquitetura Full-stack projetada para resolver a fragmentação de ferramentas no mercado criativo, centralizando a gestão em um painel único e eliminando a dependência de softwares de terceiros.",
            impact: [
                { value: "Segundos", label: "Geração de orçamentos (antes horas)" },
                { value: "Passwordless", label: "Autenticação segura sem senha" },
                { value: "100% Unificado", label: "CRM, financeiro e propostas" }
            ],
            architecture: [
                { step: "01", title: "Interface & Kanban", detail: "React 18 + Tailwind CSS com gestão visual de leads, simulador de escopo em tempo real e geração de PDFs." },
                { step: "02", title: "Auth & Edge", detail: "Supabase Auth passwordless e Edge Functions para regras de negócio e disparo de propostas." },
                { step: "03", title: "PostgreSQL", detail: "Modelagem relacional centralizando clientes, escopos financeiros e histórico de negociações." }
            ],
            status: [
                "Autenticação passwordless segura (Login Sem Senha)",
                "Kanban interativo para gestão centralizada de Leads",
                "Simulador Financeiro em tempo real para cálculo dinâmico de escopos e parcelamentos",
                "Geração de propostas comerciais em PDF customizado com um clique",
                "Otimização: redução do tempo de orçamentos de horas para segundos"
            ],
            futuro: [
                "Integração nativa com o Jarvis (Agente de IA Autônomo) para automação de processos"
            ]
        },
        en: {
            description: "Development of our own 'Operating System'. A full-stack architecture designed to solve tool fragmentation in the creative market by centralizing management in a single dashboard.",
            impact: [
                { value: "Seconds", label: "Quote generation (down from hours)" },
                { value: "Passwordless", label: "Secure magic-link auth" },
                { value: "Unified OS", label: "CRM, finance & proposals" }
            ],
            architecture: [
                { step: "01", title: "UI & Kanban", detail: "React 18 + Tailwind CSS with visual lead pipeline, real-time scope simulator, and one-click PDF export." },
                { step: "02", title: "Auth & Edge", detail: "Supabase passwordless auth and Edge Functions handling business rules and proposal workflows." },
                { step: "03", title: "PostgreSQL", detail: "Relational schema unifying clients, financial scopes, and deal history." }
            ],
            status: [
                "Secure passwordless authentication",
                "Interactive Kanban for centralized Lead management",
                "Real-time Financial Simulator for dynamic scope calculation",
                "Custom PDF commercial proposal generation with one click",
                "Optimization: Reduced budgeting time from hours to seconds"
            ],
            futuro: [
                "Native integration with Jarvis (Autonomous AI Agent) for process automation"
            ]
        }
    },
    {
        id: "inf-ht-01",
        title: "Plataforma de Dados em Saúde",
        img: "/images/inf-ht.png",
        githubUrl: "",
        online: "",
        backend: "Node.js + TypeScript (Express)",
        frontend: "React 19 + TypeScript + Tailwind CSS",
        banco: "PostgreSQL",
        tecnologias: [
            "Node.js", "TypeScript", "Express", "React 19", "PostgreSQL",
            "ETL & Modelagem de Dados", "Middlewares & Webhooks", "Cloudflare Workers",
            "MFA & LGPD", "RBAC & Auditoria", "Observabilidade SSE"
        ],
        pt: {
            description: "Plataforma SaaS validada em produção para uma healthtech, estruturada do zero para transformar dados operacionais dispersos em inteligência de decisão C-Level. Da modelagem relacional e pipelines ETL ao consumo em cockpits executivos de receita, retenção e jornada do paciente.",
            impact: [
                { value: "+7%", label: "Aumento de conversão na jornada" },
                { value: "ETL Multi-fonte", label: "Extração, limpeza e modelagem" },
                { value: "LGPD & MFA", label: "2FA, RBAC, RLS e auditoria" }
            ],
            architecture: [
                { step: "01", title: "Ingestão & Borda", detail: "Cloudflare Workers (KV) e webhooks capturando eventos de CRM, formulários e mídia com validação inicial." },
                { step: "02", title: "Middlewares & Node.js", detail: "API modular em Node.js/TypeScript (Express) com idempotência, prevenção de race conditions, RBAC e MFA (TOTP)." },
                { step: "03", title: "ETL & PostgreSQL", detail: "Limpeza, normalização, deduplicação e modelagem relacional otimizada com índices, RLS e cache analítico." },
                { step: "04", title: "Cockpit C-Level", detail: "React 19 + TypeScript entregando LTV, Churn, Retenção, funil AARRR, OKRs e observabilidade SSE em tempo real." }
            ],
            decisions: [
                {
                    title: "Middlewares próprios com idempotência vs. integração direta",
                    context: "Múltiplas fontes externas disparavam webhooks duplicados e fora de ordem para o mesmo lead.",
                    decision: "Centralizar ingestão em middlewares Node.js/TypeScript com chaves de idempotência e upserts anti-race-condition.",
                    tradeoff: "Maior complexidade inicial de pipeline, mas eliminou duplicidade de registros e garantiu confiabilidade nos números da diretoria."
                },
                {
                    title: "Migração planejada para VPS (Railway) + PostgreSQL (DigitalOcean)",
                    context: "Com o produto validado e consolidado, limitações de timeout e cold start em camadas serverless começaram a aparecer em rotinas pesadas.",
                    decision: "Estruturar o servidor Node.js/Express para rodar em infraestrutura dedicada com banco PostgreSQL gerenciado.",
                    tradeoff: "Exige gestão de infraestrutura, mas entrega previsibilidade de latência, controle total de conexões e menor custo em escala."
                }
            ],
            status: [
                "Modelagem relacional e engenharia de dados (ETL): extração, limpeza, normalização e ingestão de múltiplas fontes com prevenção de race conditions e idempotência",
                "Gestão e criação de middlewares e webhooks seguros em Node.js/TypeScript e Cloudflare Workers para integração contínua entre CRM, sistemas clínicos e externos",
                "Cockpits executivos orientados a resultado calculando métricas vitais para a diretoria: LTV, Churn, Retenção, Conversão, funil AARRR e ciclo de receita",
                "Otimização da jornada de leads com automações internas, autoagendamento e reestruturação de fluxos — reduzindo etapas e elevando a conversão em +7%",
                "Segurança e compliance LGPD: criptografia de dados sensíveis, autenticação 2FA/MFA (TOTP), Device Trust, controle de acesso granular (RBAC), RLS e trilhas de auditoria",
                "Dev Console com observabilidade em tempo real (SSE), redação automática de PII, monitoramento FinOps e suíte de testes automatizados"
            ],
            futuro: [
                "Migração de infraestrutura dedicada para Railway e banco PostgreSQL gerenciado na DigitalOcean para maior autonomia e escala"
            ]
        },
        en: {
            description: "Production-validated SaaS platform for a healthtech, built from scratch to turn fragmented operational data into C-Level decision intelligence—spanning relational data modeling, ETL pipelines, and executive cockpits for revenue, retention, and patient journey.",
            impact: [
                { value: "+7%", label: "Lead journey conversion lift" },
                { value: "Multi-source ETL", label: "Extraction, cleansing & modeling" },
                { value: "Privacy & MFA", label: "2FA, RBAC, RLS & audit trails" }
            ],
            architecture: [
                { step: "01", title: "Edge & Ingestion", detail: "Cloudflare Workers (KV) and webhooks capturing CRM, form, and ad events with initial schema validation." },
                { step: "02", title: "Middlewares & Node.js", detail: "Modular Node.js/TypeScript (Express) API enforcing idempotency, race-condition locks, RBAC, and MFA (TOTP)." },
                { step: "03", title: "ETL & PostgreSQL", detail: "Cleansing, normalization, deduplication, and indexed relational modeling with RLS and analytical caching." },
                { step: "04", title: "C-Level Cockpit", detail: "React 19 + TypeScript surfacing LTV, Churn, Retention, AARRR funnel, OKRs, and real-time SSE observability." }
            ],
            decisions: [
                {
                    title: "Custom idempotent middlewares vs. direct API wiring",
                    context: "External sources frequently fired duplicate or out-of-order webhooks for the same lead.",
                    decision: "Route ingestion through Node.js/TypeScript middlewares with idempotency keys and anti-race-condition upserts.",
                    tradeoff: "Higher upfront pipeline complexity, but eliminated duplicate records and ensured trustworthy executive metrics."
                },
                {
                    title: "Planned migration to dedicated VPS (Railway) + managed PostgreSQL (DigitalOcean)",
                    context: "Once the product matured, serverless timeouts and cold starts constrained heavier analytical routines.",
                    decision: "Architect the Node.js/Express server for dedicated container hosting paired with managed PostgreSQL.",
                    tradeoff: "Requires infrastructure ownership, in exchange for predictable latency, connection pooling control, and better cost at scale."
                }
            ],
            status: [
                "Relational data modeling & ETL engineering: extraction, cleansing, normalization, and multi-source ingestion with idempotency and race-condition prevention",
                "Creation and management of middlewares and secure webhooks in Node.js/TypeScript and Cloudflare Workers integrating CRM, clinical, and external systems",
                "Result-driven executive cockpits calculating core leadership metrics: LTV, Churn, Retention, Conversion, AARRR funnel, and revenue cycle",
                "Lead journey optimization through internal automations, self-scheduling, and flow restructuring—shortening stages and increasing conversion by +7%",
                "Security & privacy compliance: encryption of sensitive data, 2FA/MFA (TOTP), Device Trust, granular RBAC, database RLS, and audit trails",
                "Internal Dev Console with real-time observability (SSE), automatic PII redaction, FinOps monitoring, and automated test suites"
            ],
            futuro: [
                "Dedicated infrastructure migration to Railway and managed PostgreSQL on DigitalOcean for greater autonomy and scale"
            ]
        }
    },
    {
        id: "inf-ai-01",
        title: "Jarvis: Agente de IA Autônomo",
        img: "/images/inf-ai.png",
        githubUrl: "",
        online: "",
        backend: "Python / Node.js",
        frontend: "",
        banco: "pgvector",
        tecnologias: ["Integração LLM", "Engenharia Prompt", "Edge Functions", "API de E-mail", "Agentes Autônomos", "Python", "Node.js"],
        pt: {
            description: "Agente de IA inspirado no J.A.R.V.I.S., orquestrando LLMs de ponta para automação de processos. Integrado nativamente ao ecossistema, ele aguarda comandos e executa rotinas complexas de forma independente para eliminar o trabalho braçal na redação de e-mails e gestão de leads.",
            impact: [
                { value: "24/7", label: "Operação autônoma no funil" },
                { value: "RAG + pgvector", label: "Memória vetorial contextual" },
                { value: "Function Calling", label: "Ações reais em CRM e e-mail" }
            ],
            decisions: [
                {
                    title: "Roteamento de modelos (LLM Routing) & Guardrails de Prompt",
                    context: "Consumo contínuo de LLMs em tarefas operacionais eleva custos rapidamente se tudo usar modelos de fronteira.",
                    decision: "Separar tarefas por complexidade com prompts blindados e roteamento entre modelos leves/gratuitos e modelos principais.",
                    tradeoff: "Exige orquestração de fallback, mas reduz drasticamente o custo por execução mantendo precisão nas ações."
                }
            ],
            status: [
                "Execução inteligente de tarefas baseada em comandos (prompting) e leitura em tempo real no Supabase",
                "Engenharia de Prompt (Prompt Engineering) restrita para blindagem de contexto e tom de voz",
                "Redação hiper-personalizada de e-mails orientados à conversão e avanços de funil",
                "Orquestração de disparos automatizados via Edge Functions e API externa (Resend)",
                "Otimização: Operação do funil de vendas 24/7 escalando a agência sem custos humanos extras"
            ],
            futuro: [
                "Evolução para autonomia total: capacidade de agir de forma independente frente a eventos e acontecimentos externos (Event-Driven Autonomy)"
            ]
        },
        en: {
            description: "J.A.R.V.I.S.-inspired AI Agent orchestrating cutting-edge LLMs for process automation. Natively integrated into the ecosystem, it awaits commands and executes complex routines independently to eliminate manual labor in email drafting and lead management.",
            impact: [
                { value: "24/7", label: "Autonomous funnel execution" },
                { value: "RAG + pgvector", label: "Contextual vector memory" },
                { value: "Function Calling", label: "Real CRM & email actions" }
            ],
            decisions: [
                {
                    title: "Model Routing (AI FinOps) & Strict Prompt Guardrails",
                    context: "Continuous LLM usage across operational tasks scales costs quickly if every call hits frontier models.",
                    decision: "Split tasks by complexity with shielded prompts and routing across lightweight/free-tier and flagship models.",
                    tradeoff: "Requires fallback orchestration, while drastically cutting per-run inference cost without sacrificing action accuracy."
                }
            ],
            status: [
                "Intelligent task execution based on commands (prompting) and real-time reading in Supabase",
                "Strict Prompt Engineering for context shielding and brand voice adoption",
                "Hyper-personalized drafting of conversion-oriented and funnel-advancing emails",
                "Orchestration of automated sends via Edge Functions and external API (Resend)",
                "Optimization: 24/7 sales funnel operation scaling the agency without extra human costs"
            ],
            futuro: [
                "Evolution towards full autonomy: ability to act independently in response to external events and triggers (Event-Driven Autonomy)"
            ]
        }
    },
    {
        id: "inf-crm-01",
        title: "Automação de CRM & Chatbot",
        img: "/images/inf-crm.png",
        githubUrl: "",
        online: "",
        backend: "Node.js / Express",
        frontend: "",
        banco: "MongoDB",
        tecnologias: ["Integração API", "Arquitetura CRM", "WhatsApp API", "Fluxos de Chatbot", "Webhooks", "Node.js"],
        pt: {
            description: "Arquitetura de automação de processos de vendas projetada para orquestrar integrações complexas. O sistema conecta CRMs, plataformas externas e um Chatbot via WhatsApp para criar um fluxo dinâmico e autônomo.",
            status: [
                "Integrações avançadas via API e Webhooks conectando softwares de terceiros ao CRM base",
                "Chatbot inteligente no WhatsApp focado em qualificação de leads e redução da saga do cliente",
                "Diálogo autônomo com o usuário e atualização em tempo real do status no funil de vendas",
                "Otimização: Fim do trabalho repetitivo manual, reduzindo drasticamente o tempo de resposta e aumentando a conversão"
            ],
            futuro: [
                "Análise contínua de métricas para otimização de fluxos: mapeamento de dados para redução de gargalos e antecipação de padrões de dúvidas no atendimento"
            ]
        },
        en: {
            description: "Sales process automation architecture designed to orchestrate complex integrations. The system connects CRMs, external platforms, and a WhatsApp Chatbot to create a dynamic and autonomous flow.",
            status: [
                "Advanced integrations via API and Webhooks connecting third-party software to the core CRM",
                "Intelligent WhatsApp Chatbot focused on lead qualification and reducing customer friction",
                "Autonomous dialog with the user and real-time status updates in the sales funnel",
                "Optimization: End of manual repetitive work, drastically reducing response time and increasing conversion"
            ],
            futuro: [
                "Continuous metric analysis for flow optimization: data mapping to reduce bottlenecks and anticipate patterns of customer inquiries"
            ]
        }
    },
    {
        id: "nuvwave",
        title: "Nuvwave",
        img: "/images/nuvwave.png",
        githubUrl: "",
        online: "https://nuvwave.app",
        backend: "Node.js",
        frontend: "React",
        banco: "PostgreSQL",
        tecnologias: ["React 19", "Supabase", "Tailwind CSS", "Vite", "Dnd-Kit (Drag & Drop)", "Gamificação"],
        pt: {
            description: "Um hub de estudos virtual lofi projetado para maximizar a produtividade e o foco. Uma plataforma imersiva e altamente personalizável que une gestão de tempo, gamificação e ambientação sonora, atualmente em fase Beta.",
            status: [
                "Dashboard interativo com sistema avançado de Drag and Drop (Arrastar e Soltar) para organização de widgets",
                "Timer Pomodoro e Mixer de Sons Ambientes (chuva, café, lareira) para imersão total",
                "Integração de mídia com YouTube Player para trilhas sonoras Lo-Fi",
                "Sistema de gamificação com ganho de XP e registro de progresso (conectado ao Supabase)",
                "Ferramentas integradas de produtividade: Bloco de notas, Lista de Tarefas (Missões) e Lembretes de Hidratação",
                "Backgrounds dinâmicos e customizáveis para criar o ambiente perfeito de estudos"
            ],
            futuro: [
                "Integração com IA (Google GenAI) para tutoria e geração de dicas de estudo",
                "Salas de estudo cooperativas (Multiplayer focus rooms)"
            ]
        },
        en: {
            description: "A lofi virtual study hub designed to maximize productivity and focus. An immersive and highly customizable platform that combines time management, gamification, and soundscapes, currently in Beta phase.",
            status: [
                "Interactive dashboard with an advanced Drag and Drop system for widget organization",
                "Pomodoro Timer and Ambient Sound Mixer (rain, cafe, fireplace) for total immersion",
                "Media integration with YouTube Player for Lo-Fi soundtracks",
                "Gamification system with XP gain and progress tracking (connected to Supabase)",
                "Built-in productivity tools: Notepad, Task List (Missions), and Hydration Reminders",
                "Dynamic and customizable backgrounds to create the perfect study environment"
            ],
            futuro: [
                "AI Integration (Google GenAI) for tutoring and study tip generation",
                "Cooperative study rooms (Multiplayer focus rooms)"
            ]
        }
    },
    {
        id: "capiwallet",
        title: "CapiWallet",
        img: "/images/capiwallet.png",
        frontend: "HTML5, CSS3, JavaScript, Thymeleaf",
        backend: "Java 21 + Spring Boot 3.3.2",
        mapa: "",
        banco: "MySQL 8.0.28",
        githubUrl: "https://github.com/ulennon/capiwallet",
        online: "https://meu-site.com/capiwallet",
        tecnologias: [
            "Java", "Spring Boot", "Spring Security", "Spring Data JPA", "MySQL", 
            "HTML5", "CSS3", "JavaScript", "Thymeleaf", "Git", "ZXing (QR Code)", 
            "Pix API", "iText PDF", "Apache POI", "JUnit", "Mockito"
        ],
        pt: {
            description: "Sistema web de carteira digital para restaurante universitário. Projeto de TCC desenvolvido por Pedro Nunes Cardoso e Lennon Ferreira Machado com foco em automação, controle de acesso e integração com Pix e QR Code.",
            status: [
                "Cadastro e login de usuários",
                "Recuperação de senha via e-mail",
                "Compra de tickets digitais ou presenciais",
                "Integração com API Pix do Banco do Brasil",
                "Visualização de saldo e histórico de uso",
                "Geração de QR Code para autenticação",
                "Painel administrativo com permissões",
                "Relatórios em PDF e Excel",
                "Interface responsiva para desktop e mobile",
                "Alertas por e-mail e no sistema",
                "Controle de acesso por roles"
            ],
            futuro: [
                "Integração com leitor físico de QR Code no restaurante",
                "Melhoria no sistema de notificações em tempo real",
                "Dashboard analítico com gráficos de uso",
                "Migração futura para microsserviços se necessário"
            ]
        },
        en: {
            description: "Digital wallet web system for university restaurants. Capstone project developed by Pedro Nunes Cardoso and Lennon Ferreira Machado focusing on automation, access control, and integration with Pix and QR Code.",
            status: [
                "User registration and login",
                "Password recovery via email",
                "Purchase of digital or in-person tickets",
                "Integration with Bank of Brazil's Pix API",
                "View balance and usage history",
                "QR Code generation for authentication",
                "Admin panel with permissions",
                "PDF and Excel reports",
                "Responsive interface for desktop and mobile",
                "Email and system alerts",
                "Role-based access control"
            ],
            futuro: [
                "Integration with physical QR Code reader in the restaurant",
                "Improvement of real-time notification system",
                "Analytics dashboard with usage charts",
                "Future migration to microservices if necessary"
            ]
        }
    }
];
