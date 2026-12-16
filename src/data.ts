// Centralized portfolio content: profile, translations (PT/EN), case studies, experience, and skills.
export type Locale = "pt" | "en";
export type Theme = "night";
export type Panel = "projects" | "experience";
export type ProjectViewMode = "list" | "card";
export type SkillCategory = "language" | "frontend" | "backend" | "database" | "dev" | "testing" | "ai";
export type Localized = Record<Locale, string>;
export type CaseStatusKind = "implemented" | "partial" | "concept";

export interface CaseDecision {
  status: CaseStatusKind;
  statusLabel: Localized;
  title: Localized;
  problem: Localized;
  decision: Localized;
  why: Localized;
}

export interface CaseFlowStep {
  step: string;
  title: Localized;
  detail: Localized;
}

export interface ProjectScreenshot {
  src: string;
  title: Localized;
  caption: Localized;
  area: Localized;
}

export interface ServerCategoryItem {
  id: string;
  title: Localized;
  audience: Localized;
  summary: Localized;
  security?: Localized;
}

export interface CaseSafetyPillar {
  title: Localized;
  badge: Localized;
  points: Record<Locale, string[]>;
}

export interface ProjectCase {
  slug: string;
  category: "frontend" | "systems";
  indexLabel: string;
  title: Localized;
  subtitle: Localized;
  description: Localized;
  cardSummary: Localized;
  tags: string[];
  projectColor: string;
  image: string | null;
  gallery?: ProjectScreenshot[];
  serverCategories?: ServerCategoryItem[];
  safetyPillars?: CaseSafetyPillar[];
  live: string;
  repo: string;
  isPrivateRepo?: boolean;
  qualifier: Localized;
  role: Localized;
  platform: Localized;
  statusKind: CaseStatusKind;
  statusLabel: Localized;
  highlightValue: string;
  highlightText: Localized;
  problemLine: Localized;
  spine: {
    problem: Localized;
    decision: Localized;
    delivery: Localized;
  };
  origin: Localized;
  flowSteps: CaseFlowStep[];
  decisions: CaseDecision[];
  scope: {
    implemented: Localized[];
    next: Localized[];
  };
}

export type PortfolioProject = ProjectCase;

export interface ExperienceEntry {
  stage: "built" | "ongoing" | "next";
  project?: string;
  date: Localized;
  title: Localized;
  role: Localized;
  description: Localized;
  points: Record<Locale, string[]>;
  tech: string[];
}

export interface SkillEntry {
  name: string;
  desc: Localized;
}

export const THEMES: Theme[] = ["night"];

export const PROFILE: {
  github: string;
  linkedin: string;
  email: string;
  resume: string;
  photo: string;
  web3formsKey: string;
  hcaptchaSitekey: string;
} = {
  github: "https://github.com/ZiicoB",
  linkedin: "https://www.linkedin.com/in/adriano-barnard-555354150/",
  email: "",
  resume: "",
  photo: "https://avatars.githubusercontent.com/u/132504265?v=4",
  web3formsKey: "b147b665-c8c2-4c81-a8d5-45376365bded",
  hcaptchaSitekey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2",
};

export const TRANSLATIONS = {
  pt: {
    skipToContent: "Pular para o conteúdo principal",
    journeyHeading: "Minha trajetória",
    navSkills: "Competências",
    labDesign: "Design & UI Engineering",
    labImplementation: "Front-end & Linguagens",
    labArchitecture: "Arquitetura de UI",
    labPrototype: "Design Systems & Tokens",
    labAccessibility: "Acessibilidade (WCAG 2.2)",
    labUsability: "Editores Rich-Text",
    labTesting: "Testes & Qualidade",
    labAI: "LLMs & Automação",
    navHome: "Início",
    navAbout: "Sobre",
    navPortfolio: "Portfólio",
    navContact: "Contato",
    backTop: "Voltar ao topo",
    heroStatus: "Disponível para projetos Front-end & Full Stack",
    heroRole: "Desenvolvedor Front-end & UI",
    heroSummary:
      "Desenvolvo aplicações web com foco em arquitetura de software, interfaces intuitivas e desempenho, transformando ideias em soluções digitais funcionais, modernas e escaláveis.",
    projectSingular: "projeto",
    projectPlural: "projetos",
    projectsOwnershipNote: "100% autoria própria · Front-end & Back-end",
    heroPrimary: "Ver meu portfólio",
    heroSecondary: "Entrar em contato",
    aboutHeading: "Sobre mim",
    aboutText:
      "Sou desenvolvedor Full Stack, formado em Ciência da Computação e Administração de Empresas, com foco em Engenharia de UI e Arquitetura de Software.\n\nNa Administração, meu foco esteve na resolução de problemas, na otimização de processos e na melhoria da experiência do cliente. Aplico esses conhecimentos ao desenvolvimento de software, conciliando as necessidades dos usuários com os objetivos do negócio.\n\nEm meus projetos autorais, sou responsável por todo o ciclo de desenvolvimento, desde o planejamento, a arquitetura de software e o design de interfaces até a implementação do Front-end, Back-end e infraestrutura.\n\nEntre meus principais projetos estão o TottemCamp, uma plataforma de comunicação e gestão de comunidades, e as bibliotecas de edição rich-text Morse Chat-Web e MorseJs_Forum.",
    aboutCta: "Baixe meu currículo",
    aboutCard1Title: "Especialidade Front-end",
    aboutCard1A: "React, TypeScript & CSS",
    aboutCard1ALabel: "Interface",
    aboutCard1B: "Editores rich-text & UI",
    aboutCard1BLabel: "Bibliotecas",
    aboutCard1C: "WCAG 2.2 & responsividade",
    aboutCard1CLabel: "Qualidade",
    aboutCard2Title: "Base Full Stack",
    aboutCard2A: "FastAPI, Node.js & REST",
    aboutCard2ALabel: "Back-end",
    aboutCard2B: "PostgreSQL & Supabase RLS",
    aboutCard2BLabel: "Dados",
    aboutCard2C: "Vitest, Playwright & unittest",
    aboutCard2CLabel: "Testes",
    aboutCard3Title: "Idiomas e atuação",
    aboutCard3A: "Português",
    aboutCard3ALabel: "Nativo",
    aboutCard3B: "Inglês",
    aboutCard3BLabel: "Leitura técnica",
    aboutCard3C: "Remoto / híbrido",
    aboutCard3CLabel: "Formato",
    portfolioHeading: "Portfólio",
    portfolioTabProjects: "Projetos",
    portfolioTabExperience: "Experiências",
    projectVisit: "Demonstração",
    projectCode: "GitHub",
    projectPrivate: "Privado",
    projectDetails: "Detalhes do projeto",
    backAllProjects: "Todos os projetos",
    previousProject: "Projeto anterior",
    authentication: "Autenticação",
    nextProject: "Próximo projeto",
    zoomImage: "Ampliar prévia",
    zoomOriginal: "Expandir",
    zoomFit: "Ajustar",
    zoomTitle: "Visualização ampliada",
    caseRoleLabel: "Papel",
    casePlatformLabel: "Plataforma",
    caseStatusLabel: "Estado",
    caseStackLabel: "Stack",
    caseProblemLabel: "Problema",
    caseDecisionLabel: "Decisão",
    caseDeliveryLabel: "Entrega",
    caseWhyLabel: "Por quê",
    caseOriginHeading: "Origem e problema",
    caseFlowHeading: "Arquitetura e fluxo",
    caseServerCategoriesHeading: "Categorias de servidores e aplicações exclusivas",
    caseSafetyPillarsHeading: "Proteção de menores, Streams +18 e Administração 2FA",
    caseGalleryHeading: "Telas reais do sistema (01 a 09)",
    caseGalleryHint: "Clique em qualquer tela para ampliar e navegar entre as 9 capturas.",
    caseJumpScreens: "Ver as 9 telas do sistema ↓",
    previousScreen: "Tela anterior",
    nextScreen: "Próxima tela",
    caseChapterScreens: "Telas",
    caseDecisionsHeading: "Decisões de engenharia e UI",
    caseScopeHeading: "Escopo atual e próximos passos",
    caseImplementedTitle: "O que já está estruturado",
    caseNextTitle: "Próxima etapa",
    caseMetaAria: "Metadados do projeto",
    caseSummaryAria: "Resumo do projeto",
    caseNavAria: "Navegação entre projetos",
    viewList: "Lista",
    viewCard: "Cards",
    chaptersLabel: "Capítulos da página",
    chapterHome: "Início",
    chapterAbout: "Sobre",
    chapterPortfolio: "Portfólio",
    chapterContact: "Contato",
    caseChapterOverview: "Visão geral",
    caseChapterOrigin: "Origem",
    caseChapterDecisions: "Decisões",
    caseChapterScope: "Escopo",
    skillCategoryLanguages: "Linguagens",
    skillCategoryTools: "Ferramentas & Infra",
    contactHeading: "Contato",
    contactTitle: "Canais diretos",
    contactDirectNote: "Respondo rapidamente pelo formulário ao lado ou via LinkedIn e GitHub.",
    formName: "Nome",
    formEmail: "E-mail",
    formMessage: "Mensagem",
    formButton: "Enviar mensagem",
    formSending: "Enviando...",
    formSent: "Mensagem enviada com sucesso! Em breve entro em contato.",
    formError: "Não foi possível enviar agora. Tente novamente em instantes.",
    captchaRequired: "Complete o hCaptcha para concluir o envio.",
    captchaLoadError: "Não foi possível carregar o hCaptcha. Verifique sua conexão e tente novamente.",
    formNamePlaceholder: "Seu nome",
    formEmailPlaceholder: "Seu endereço de e-mail",
    formMessagePlaceholder: "Conte sobre a vaga, projeto ou desafio técnico…",
    invalidForm: "Preencha nome, e-mail válido e mensagem para continuar.",
    missingLink: "Link ainda não configurado no perfil.",
    missingEmail: "Use o formulário ou o LinkedIn para entrar em contato.",
    copiedMessage: "Mensagem copiada para a área de transferência.",
    dialogClose: "Fechar",
    footerTagline: "Engenharia Front-end, Design Systems e Full Stack TypeScript.",
  },
  en: {
    skipToContent: "Skip to main content",
    journeyHeading: "My journey",
    navSkills: "Skills",
    labDesign: "Design & UI Engineering",
    labImplementation: "Front-end & Languages",
    labArchitecture: "UI Architecture",
    labPrototype: "Design Systems & Tokens",
    labAccessibility: "Accessibility (WCAG 2.2)",
    labUsability: "Rich-Text Editors",
    labTesting: "Testing & Quality",
    labAI: "LLMs & Automation",
    navHome: "Home",
    navAbout: "About",
    navPortfolio: "Portfolio",
    navContact: "Contact",
    backTop: "Back to top",
    heroStatus: "Available for Front-end & Full-Stack roles",
    heroRole: "Front-end & UI Developer",
    heroSummary:
      "I build web applications focused on software architecture, intuitive interfaces, and performance, turning ideas into functional, modern, and scalable digital solutions.",
    projectSingular: "project",
    projectPlural: "projects",
    projectsOwnershipNote: "100% solo built · Front-end & Back-end",
    heroPrimary: "See my portfolio",
    heroSecondary: "Get in touch",
    aboutHeading: "About me",
    aboutText:
      "I’m a Full-Stack Developer with degrees in Computer Science and Business Administration, focused on UI Engineering and Software Architecture.\n\nIn Business Administration, my focus was on problem-solving, process optimization, and improving the customer experience. I apply this foundation to software engineering, balancing user needs with business goals.\n\nAcross my self-authored projects, I own the entire development lifecycle — from planning, software architecture, and interface design through Front-end, Back-end, and infrastructure implementation.\n\nAmong my flagship projects are TottemCamp, a community communication and management platform, and the Morse Chat-Web and MorseJs_Forum rich-text editing libraries.",
    aboutCta: "Download my resume",
    aboutCard1Title: "Front-end Focus",
    aboutCard1A: "React, TypeScript & CSS",
    aboutCard1ALabel: "Interface",
    aboutCard1B: "Rich-text editors & UI",
    aboutCard1BLabel: "Libraries",
    aboutCard1C: "WCAG 2.2 & responsiveness",
    aboutCard1CLabel: "Quality",
    aboutCard2Title: "Full-Stack Foundation",
    aboutCard2A: "FastAPI, Node.js & REST",
    aboutCard2ALabel: "Back-end",
    aboutCard2B: "PostgreSQL & Supabase RLS",
    aboutCard2BLabel: "Data",
    aboutCard2C: "Vitest, Playwright & unittest",
    aboutCard2CLabel: "Testing",
    aboutCard3Title: "Languages & Availability",
    aboutCard3A: "Portuguese",
    aboutCard3ALabel: "Native",
    aboutCard3B: "English",
    aboutCard3BLabel: "Technical reading",
    aboutCard3C: "Remote / hybrid",
    aboutCard3CLabel: "Work mode",
    portfolioHeading: "Portfolio",
    portfolioTabProjects: "Projects",
    portfolioTabExperience: "Experience",
    projectVisit: "Live demo",
    projectCode: "GitHub",
    projectPrivate: "Private",
    projectDetails: "Case study",
    backAllProjects: "All projects",
    previousProject: "Previous project",
    authentication: "Authentication",
    nextProject: "Next project",
    zoomImage: "Expand preview",
    zoomOriginal: "Expand",
    zoomFit: "Fit",
    zoomTitle: "Expanded preview",
    caseRoleLabel: "Role",
    casePlatformLabel: "Platform",
    caseStatusLabel: "Status",
    caseStackLabel: "Stack",
    caseProblemLabel: "Problem",
    caseDecisionLabel: "Decision",
    caseDeliveryLabel: "Delivery",
    caseWhyLabel: "Why",
    caseOriginHeading: "Origin & problem",
    caseFlowHeading: "Architecture & flow",
    caseServerCategoriesHeading: "Server categories & exclusive applications",
    caseSafetyPillarsHeading: "Minor protection, 18+ streams & 2FA Admin",
    caseGalleryHeading: "Actual system screens (01 to 09)",
    caseGalleryHint: "Click any screen to enlarge and step through all 9 captures.",
    caseJumpScreens: "Jump to all 9 system screens ↓",
    previousScreen: "Previous screen",
    nextScreen: "Next screen",
    caseChapterScreens: "Screens",
    caseDecisionsHeading: "Engineering & UI decisions",
    caseScopeHeading: "Current scope & next steps",
    caseImplementedTitle: "Already implemented",
    caseNextTitle: "Next step",
    caseMetaAria: "Project metadata",
    caseSummaryAria: "Project summary",
    caseNavAria: "Project navigation",
    viewList: "List",
    viewCard: "Cards",
    chaptersLabel: "Page chapters",
    chapterHome: "Home",
    chapterAbout: "About",
    chapterPortfolio: "Portfolio",
    chapterContact: "Contact",
    caseChapterOverview: "Overview",
    caseChapterOrigin: "Origin",
    caseChapterDecisions: "Decisions",
    caseChapterScope: "Scope",
    skillCategoryLanguages: "Languages",
    skillCategoryTools: "Tools & Infra",
    contactHeading: "Contact",
    contactTitle: "Direct channels",
    contactDirectNote: "I respond quickly through the form or via LinkedIn and GitHub.",
    formName: "Name",
    formEmail: "E-mail",
    formMessage: "Message",
    formButton: "Send message",
    formSending: "Sending...",
    formSent: "Message sent successfully! I will get back to you soon.",
    formError: "Could not send right now. Please try again in a moment.",
    captchaRequired: "Please complete the hCaptcha verification to send.",
    captchaLoadError: "Could not load hCaptcha. Check your connection and try again.",
    formNamePlaceholder: "Your name",
    formEmailPlaceholder: "Your e-mail address",
    formMessagePlaceholder: "Tell me about the role, project, or engineering challenge…",
    invalidForm: "Fill in your name, a valid e-mail and a message.",
    missingLink: "Profile link not configured yet.",
    missingEmail: "Please use the contact form or LinkedIn to reach out.",
    copiedMessage: "Message copied to clipboard.",
    dialogClose: "Close",
    footerTagline: "Front-end Engineering, Design Systems & Full-Stack TypeScript.",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.pt;

export const PROJECTS: ProjectCase[] = [
  {
    slug: "tottemcamp",
    category: "frontend",
    indexLabel: "01",
    title: { pt: "TottemCamp", en: "TottemCamp" },
    subtitle: {
      pt: "Plataforma modular para comunidades, jogos, escolas e equipes",
      en: "Modular platform for communities, gaming, education & teams",
    },
    qualifier: {
      pt: "Projeto principal · 4 categorias de servidor · proteção +18 e RBAC global",
      en: "Flagship project · 4 server categories · 18+ safety & global RBAC",
    },
    description: {
      pt: "Plataforma de comunicação e gestão de comunidades projetada para públicos gamer e profissional, com 4 categorias dedicadas de servidores, personalização e acessibilidade ao vivo, proteção ativa para menores/+18 e painel administrativo global com RBAC e 2FA.",
      en: "Community communication and management platform built for both gaming and professional teams, featuring 4 dedicated server categories, live UI personalization and accessibility, active minor/18+ protection, and a global RBAC + 2FA admin panel.",
    },
    cardSummary: {
      pt: "Comunidades, jogos, ensino e empresas com ferramentas por categoria, proteção +18 e painel global 2FA.",
      en: "Communities, gaming, education, and work servers with category-scoped tools, 18+ safety, and 2FA admin.",
    },
    highlightValue: "04",
    highlightText: {
      pt: "Categorias dedicadas de servidor (Comunidades, Jogos & RPG, Escolar e Trabalho), exibindo apenas aplicações e camadas de segurança próprias para cada público.",
      en: "Dedicated server categories (Communities, Gaming & RPG, Education, and Work), surfacing only the tools and safeguards tailored to each audience.",
    },
    problemLine: {
      pt: "Atender públicos gamer e corporativo no mesmo ecossistema sem poluir a interface, sem expor menores e sem abrir mão de governança.",
      en: "Serve gaming and corporate audiences in one platform without UI clutter, underage exposure, or weak governance.",
    },
    role: { pt: "100% Autoral · Front-end & Back-end", en: "100% Solo Built · Front-end & Back-end" },
    platform: {
      pt: "Web App (React + TypeScript + FastAPI + PostgreSQL)",
      en: "Web App (React + TypeScript + FastAPI + PostgreSQL)",
    },
    statusKind: "partial",
    statusLabel: { pt: "Em desenvolvimento", en: "In progress" },
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    projectColor: "#7A52FF",
    image: "assets/tottemcamp/01-servidor.jpg",
    live: "",
    repo: "",
    isPrivateRepo: true,
    serverCategories: [
      {
        id: "communities",
        title: { pt: "Comunidades", en: "Communities" },
        audience: { pt: "Público geral", en: "General audience" },
        summary: {
          pt: "Atinge o público geral com configurações básicas de convivência, canais de chat e voz, fóruns, regras, cargos e moderação direta.",
          en: "Reaches general audiences with core community settings, chat and voice channels, forums, rules, roles, and direct moderation.",
        },
      },
      {
        id: "games",
        title: { pt: "Jogos", en: "Gaming" },
        audience: { pt: "Comunidades gamer & mesas de RPG", en: "Gaming groups & tabletop RPGs" },
        summary: {
          pt: "Voltada a comunidades de jogos específicos e mesas de RPG, mantendo organização, extensões exclusivas para jogabilidade, aplicações para mapa, sistemas de dados e recursos dedicados.",
          en: "Designed for game-specific communities and tabletop RPG groups with structured organization, exclusive gameplay extensions, map tools, dice systems, and campaign features.",
        },
      },
      {
        id: "education",
        title: { pt: "Escolar", en: "Education" },
        audience: { pt: "Alunos, professores & universitários", en: "Students, teachers & university groups" },
        summary: {
          pt: "Focada em alunos e professores para dar aulas online e passar conteúdos de atividades, além de recursos para universitários desenvolverem projetos com mais facilidade.",
          en: "Focused on teachers and students for online classes and assignments, plus tools helping university students build projects smoothly.",
        },
        security: {
          pt: "Camada extra de segurança para proteção de alunos e menores.",
          en: "Extra security layer dedicated to protecting students and minors.",
        },
      },
      {
        id: "work",
        title: { pt: "Trabalho", en: "Work" },
        audience: { pt: "Equipes e empresas (tecnologia ou comercial)", en: "Tech & commercial teams/companies" },
        summary: {
          pt: "Voltada a equipes e empresas de tecnologia ou área comercial, com aplicações exclusivas que auxiliam na organização, divulgação e melhoria de resposta com a equipe e clientes.",
          en: "Built for technology and commercial teams with dedicated apps that streamline organization, outreach, and faster team-to-client response times.",
        },
      },
    ],
    safetyPillars: [
      {
        title: {
          pt: "Maioridade +18, Análise Facial e Proteção em Câmera/Tela",
          en: "18+ Verification, Facial Estimation & Live Camera/Screen Safety",
        },
        badge: { pt: "Privacidade & Proteção Ativa", en: "Privacy & Active Safety" },
        points: {
          pt: [
            "Solicitação de maioridade com análise facial para identificar a idade do usuário, proibindo que menores de 18 anos acessem conteúdos impróprios e mantendo maior segurança para menores.",
            "Restrição automática de acesso a links, vídeos e imagens em canais e conteúdos protegidos (incluindo ocultação em spoiler).",
            "Sistema automático que detecta conteúdo sensível, violento e +18 em transmissões de câmera e compartilhamento de tela.",
            "Ao detectar qualquer conteúdo impróprio na transmissão, o sistema borra a imagem e analisa continuamente para saber se não está burlando as regras do TottemCamp, liberando novamente só após detectar que não existem mais riscos.",
            "Privacidade por padrão: ao fazer a verificação facial, nenhum dado ou imagem da pessoa é armazenado — apenas a idade estimada e a validação de autorização para comparativos de dados.",
          ],
          en: [
            "18+ age gating with facial estimation to block underage users from restricted content and maintain higher safety for minors.",
            "Automatic access restriction for links, videos, and images in protected channels (including optional spoiler masking).",
            "Automated detection of sensitive, violent, and 18+ content across live camera streams and screen sharing.",
            "Whenever improper content is detected on stream, the system blurs the feed, checks for rule-bypass attempts, and only unblurs once risk clears.",
            "Privacy by default: facial verification stores zero photos or personal biometrics — only estimated age and consent validation for data comparison.",
          ],
        },
      },
      {
        title: {
          pt: "Painel Administrativo Global, Cargos da Equipe e 2FA",
          en: "Global Admin Console, Team Roles & Mandatory 2FA",
        },
        badge: { pt: "RBAC & 2FA Obrigatório", en: "RBAC & Mandatory 2FA" },
        points: {
          pt: [
            "Acesso restrito exclusivamente à equipe interna do TottemCamp, com autorização liberada individualmente por usuário.",
            "Exigência de Autenticação de Dois Fatores (2FA) para visualizar a maioria dos dados administrativos e operacionais.",
            "Exigência obrigatória de 2FA antes de executar qualquer alteração importante na plataforma.",
            "Restrições granulares de autorização conforme o cargo da equipe: OWNER, GLOBAL_ADMIN, DEVELOPER, GLOBAL_MODERATOR, FINANCE, Fiscal/Contábil, SUPPORT e QA-Tester.",
          ],
          en: [
            "Internal console accessible exclusively to TottemCamp staff with per-user access authorization.",
            "Mandatory Two-Factor Authentication (2FA) required to inspect most sensitive operational and financial telemetry.",
            "2FA strictly required before committing any critical configuration or permission change.",
            "Role-based permission restrictions scoped per staff tier: OWNER, GLOBAL_ADMIN, DEVELOPER, GLOBAL_MODERATOR, FINANCE, Fiscal/Accounting, SUPPORT, and QA-Tester.",
          ],
        },
      },
    ],
    gallery: [
      {
        src: "assets/tottemcamp/01-servidor.jpg",
        area: { pt: "01 · Servidor", en: "01 · Server" },
        title: { pt: "Painel de servidor", en: "Server panel" },
        caption: {
          pt: "Interface principal do servidor (Tribo) com barra fixa de servidores, Portal da Tribo, Regras, Cargos, canais de chat e voz, compositor rich-text e prévia de mídia com spoiler.",
          en: "Main server (Tribe) workspace featuring server rail, Tribe Portal, Rules, Roles, chat/voice channels, rich-text composer, and spoiler-protected media.",
        },
      },
      {
        src: "assets/tottemcamp/02-personalizacao.jpg",
        area: { pt: "02 · Personalização", en: "02 · Personalization" },
        title: { pt: "Configurações do usuário · Personalização", en: "User settings · Personalization" },
        caption: {
          pt: "Painel de personalização com escolha de layout das colunas (Painéis separados, Centro em destaque, Contínuo compacto), temas da interface, Temas Plus e ícones do aplicativo.",
          en: "Personalization panel with column layout modes (Separated panels, Focused center, Compact continuous), UI color themes, Plus themes, and app icon selection.",
        },
      },
      {
        src: "assets/tottemcamp/03-acessibilidade.jpg",
        area: { pt: "03 · Acessibilidade", en: "03 · Accessibility" },
        title: { pt: "Configurações do usuário · Acessibilidade", en: "User settings · Accessibility" },
        caption: {
          pt: "Prévia ao vivo do chat ajustando tamanho do texto (12px–24px), espaçamento entre mensagens (4px–28px), sublinhado de links, estilo dos nicks, avatares e contraste.",
          en: "Live chat preview tuning text size (12px–24px), message spacing (4px–28px), link underlines, nickname styles, profile pictures, and contrast.",
        },
      },
      {
        src: "assets/tottemcamp/04-seguranca-servidor.png",
        area: { pt: "04 · Segurança", en: "04 · Security" },
        title: { pt: "Configurações do servidor · Segurança", en: "Server settings · Security" },
        caption: {
          pt: "Painel de segurança do servidor com nível de verificação, exigência de 2FA para moderação, filtro de conteúdo explícito em mídias, antispam, bloqueio de convites/menções em massa e palavras bloqueadas.",
          en: "Server security controls including verification levels, mandatory 2FA for moderation actions, explicit media filtering, antispam, invite/mass-mention guards, and blocked words.",
        },
      },
      {
        src: "assets/tottemcamp/05-login.jpg",
        area: { pt: "05 · Login", en: "05 · Sign-in" },
        title: { pt: "Tela de login (ainda em melhoria)", en: "Login screen (UI refinement in progress)" },
        caption: {
          pt: "Tela de entrada dividida com identidade visual do TottemCamp, botão Continuar com Google, campos de e-mail e senha, opção Continuar conectado e status de disponibilidade do servidor.",
          en: "Split authentication screen featuring TottemCamp branding, Google OAuth, email/password fields, persistent login option, and live server status indicator.",
        },
      },
      {
        src: "assets/tottemcamp/06-restricao-canal.png",
        area: { pt: "06 · Canais", en: "06 · Channels" },
        title: { pt: "Configurações de canal · Proteção e restrição de conteúdos", en: "Channel settings · Protection & content restriction" },
        caption: {
          pt: "Configuração por canal com modo lento e níveis de visibilidade: Padrão, Canal com restrição de idade (+18 com verificação facial aprovada) e Restrição de idade + spoiler em imagens, vídeos e links.",
          en: "Per-channel slow mode and content visibility options: Default, Age-restricted (18+ verified), and Age-restricted with automatic spoilers on images, videos, and links.",
        },
      },
      {
        src: "assets/tottemcamp/07-verificacao-idade.png",
        area: { pt: "07 · Maioridade +18", en: "07 · 18+ Safety" },
        title: { pt: "Maioridade, análise facial e desfoque automático em câmera/tela", en: "Age gating, facial check & auto-blur stream protection" },
        caption: {
          pt: "Bloqueia menores de 18 anos de acessar links, vídeos e imagens restritas. A verificação facial não armazena nenhum dado ou imagem da pessoa — apenas idade estimada e autorização para comparativos de dados. Câmeras e telas com conteúdo sensível, violento ou +18 são borradas automaticamente e analisadas contra burla antes de liberar.",
          en: "Prevents minors from accessing restricted links, videos, and images. Facial verification stores zero user images or raw biometric data — only estimated age and consent validation for data comparison. Cameras and screen shares showing sensitive, violent, or 18+ content are auto-blurred and checked for bypass attempts until safe.",
        },
      },
      {
        src: "assets/tottemcamp/08-admin-seguranca-economica.jpg",
        area: { pt: "08 · Admin Global", en: "08 · Global Admin" },
        title: { pt: "Painel administrativo do TottemCamp · Controle de equipe e 2FA", en: "TottemCamp admin console · Staff access & 2FA" },
        caption: {
          pt: "Console administrativo acessado apenas pela equipe com autorização liberada por usuário, exigindo Autenticação de Dois Fatores (2FA) para a maioria dos dados, feature flags OpenFeature e qualquer alteração importante.",
          en: "Team-only global admin console with per-user authorization, enforcing Two-Factor Authentication (2FA) for sensitive views, OpenFeature flags, and any critical changes.",
        },
      },
      {
        src: "assets/tottemcamp/09-admin-equipe-permissoes.jpg",
        area: { pt: "09 · Cargos", en: "09 · Roles" },
        title: { pt: "Restrições de autorização por cargo da equipe", en: "Role-based staff authorization restrictions" },
        caption: {
          pt: "Matriz de permissões restringindo o que cada cargo da equipe pode acessar e alterar (OWNER, GLOBAL_ADMIN, DEVELOPER, GLOBAL_MODERATOR, FINANCE, Fiscal/Contábil, SUPPORT e QA-Tester).",
          en: "Permission matrix restricting what each team role can view or mutate (OWNER, GLOBAL_ADMIN, DEVELOPER, GLOBAL_MODERATOR, FINANCE, Fiscal/Accounting, SUPPORT, and QA-Tester).",
        },
      },
    ],
    spine: {
      problem: {
        pt: "Plataformas generalistas tratam servidores gamer, mesas de RPG, turmas escolares e equipes de trabalho com a mesma interface genérica e proteção superficial para menores.",
        en: "Generalist platforms force gaming groups, tabletop RPGs, school classrooms, and work teams into the same generic UI with weak minor protection.",
      },
      decision: {
        pt: "Segmentar o TottemCamp por 4 categorias de servidor com ferramentas exclusivas por público, acoplar verificação facial de maioridade sem retenção de imagens, moderação com desfoque em streams e painel global RBAC + 2FA.",
        en: "Segment TottemCamp into 4 audience-specific server categories, enforce zero-storage facial age estimation and auto-blur stream moderation, and govern operations through a global RBAC + 2FA admin panel.",
      },
      delivery: {
        pt: "Workspace 3 colunas customizável, acessibilidade com prévia ao vivo, proteções automáticas por canal/servidor, editores Morse dedicados e console administrativo global auditável.",
        en: "Customizable 3-column workspace, live-preview accessibility, server/channel safety guards, standalone Morse editors, and an auditable global admin console.",
      },
    },
    origin: {
      pt: "O TottemCamp foi criado pensando em alcançar tanto o público gamer quanto o público profissional dentro de uma mesma arquitetura modular (100% autoral no Front-end e Back-end).\n\nAo criar um servidor, o usuário escolhe entre categorias dedicadas — cada tipo libera apenas características, aplicações e camadas de segurança exclusivas para atender seu público específico, evitando poluição visual e mantendo proteção reforçada onde existem menores.",
      en: "TottemCamp was built to serve both gaming communities and professional teams within a single modular architecture (100% solo-engineered across Front-end and Back-end).\n\nWhen creating a server, users choose from dedicated categories — each type surfaces only the exclusive apps, workflows, and security safeguards designed for its specific audience.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Categorias & UI Adaptativa", en: "Categories & Adaptive UI" },
        detail: {
          pt: "Cada servidor herda recursos exclusivos da categoria (RPG, aulas, equipes ou geral), enquanto o usuário personaliza layout, tema, ícones e acessibilidade em tempo real.",
          en: "Each server unlocks category-specific apps (RPG, classes, work teams, or general), while users tune column layouts, themes, icons, and accessibility live.",
        },
      },
      {
        step: "02",
        title: { pt: "Proteção Infantil, +18 & Streams", en: "Minor Safety, +18 & Streams" },
        detail: {
          pt: "Canais sensíveis bloqueiam menores via estimativa facial sem salvar imagem/biometria, ocultam mídias e borram automaticamente câmera ou tela compartilhada se detectarem risco até nova validação.",
          en: "Sensitive channels gate minors via zero-storage facial estimation, mask media as spoilers, and auto-blur camera or screen shares on risk detection until cleared.",
        },
      },
      {
        step: "03",
        title: { pt: "Console Global RBAC + 2FA", en: "Global RBAC + 2FA Console" },
        detail: {
          pt: "Painel interno restrito por usuário e cargo (OWNER a QA-Tester), com 2FA obrigatório para acessar dados sensíveis, gerenciar feature flags OpenFeature e executar mudanças críticas.",
          en: "Internal console gated by user and role (OWNER through QA-Tester), enforcing 2FA for sensitive telemetry, OpenFeature flags, and critical actions.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Arquitetura orientada a 4 categorias de servidor sem poluição visual",
          en: "Four-category server architecture without cross-audience clutter",
        },
        problem: {
          pt: "Comunidades de jogos, salas de aula e empresas precisam de ferramentas opostas (dados/mapas de RPG, atividades escolares com proteção reforçada, filas de trabalho).",
          en: "Gaming servers, classrooms, and businesses need fundamentally different tools (RPG dice/maps, student assignments with extra protection, team ops).",
        },
        decision: {
          pt: "Tipar cada servidor por categoria (Comunidades, Jogos, Escolar, Trabalho) para carregar exclusivamente extensões, UI e regras de segurança compatíveis.",
          en: "Type each server by category (Communities, Gaming, Education, Work) to load only matching extensions, UI modules, and security rules.",
        },
        why: {
          pt: "Mantém a interface enxuta para cada público e aplica camada extra de proteção automática em servidores escolares com menores.",
          en: "Keeps UI focused for every audience while automatically enforcing extra safeguards in school servers with minors.",
        },
      },
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Verificação de maioridade +18 sem retenção facial e desfoque automático em transmissões",
          en: "Zero-retention 18+ facial verification and auto-blur stream moderation",
        },
        problem: {
          pt: "Autodeclaração simples não protege menores, mas armazenar fotos ou biometria facial gera alto risco de privacidade; já câmeras e telas podem exibir conteúdo impróprio em tempo real.",
          en: "Checkbox age gates fail to protect minors while storing photos creates privacy liability; meanwhile live cameras and screenshares can expose harmful content in real time.",
        },
        decision: {
          pt: "Descartar toda captura após estimar a idade (guardando apenas resultado/idade estimada e autorização) e aplicar desfoque instantâneo em vídeo/tela ao detectar conteúdo sensível, violento ou +18 até reanálise segura.",
          en: "Discard captured frames immediately after age estimation (storing only result, estimate, and consent) and auto-blur live video/screenshare on sensitive, violent, or 18+ detection until re-verified safe.",
        },
        why: {
          pt: "Protege menores contra acesso a links, vídeos e imagens restritas em conformidade com privacidade mínima de dados e resposta em tempo real.",
          en: "Protects minors from restricted media and links while upholding minimal data retention and real-time stream safety.",
        },
      },
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Painel administrativo global com RBAC por cargo, 2FA e reconciliação auditável",
          en: "Global admin panel with role-based RBAC, 2FA, and auditable reconciliation",
        },
        problem: {
          pt: "Operações financeiras, moderação de denúncias, feature flags e gestão de equipe exigem segregação estrita de privilégios.",
          en: "Economic operations, moderation queues, feature flags, and staff administration require strict privilege separation.",
        },
        decision: {
          pt: "Exigir autorização individual de equipe, restringir escopos por 8 cargos distintos e bloquear alterações críticas ou leitura sensível sem Autenticação de Dois Fatores (2FA).",
          en: "Enforce per-user staff allowlisting, 8 distinct RBAC scopes, and mandatory 2FA for sensitive views and critical mutations.",
        },
        why: {
          pt: "Impede escalação indevida de privilégios (inclusive autoalteração de OWNER pela UI) e garante rastreabilidade operacional.",
          en: "Prevents privilege escalation (including UI-level OWNER self-modification) and maintains operational auditability.",
        },
      },
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Separação dos editores rich-text Morse e controles de acessibilidade ao vivo",
          en: "Decoupled Morse rich-text editors and live accessibility controls",
        },
        problem: {
          pt: "Acoplar editores complexos no app dificulta testes e impede leitores de ajustar densidade, fonte e contraste segundo sua necessidade.",
          en: "Coupling rich editors directly inside views hinders testing and limits per-user reading ergonomics.",
        },
        decision: {
          pt: "Extrair Morse Chat-Web e MorseJs_Forum como pacotes TypeScript próprios e oferecer prévia ao vivo em Acessibilidade e Personalização.",
          en: "Extract Morse Chat-Web and MorseJs_Forum as standalone TypeScript packages alongside live-preview Accessibility and Personalization settings.",
        },
        why: {
          pt: "Une conforto visual imediato para o usuário final com engenharia modular testável em Vitest.",
          en: "Pairs immediate reading comfort for end users with Vitest-verified modular architecture.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Workspace 3 colunas, personalização (layouts, temas e ícones) e acessibilidade com prévia em tempo real",
          en: "3-column workspace, personalization (layouts, themes, icons), and live-preview accessibility",
        },
        {
          pt: "4 categorias de servidor, segurança de canal/servidor (+18, spoilers, antispam, 2FA moderação) e verificação facial sem retenção de imagens",
          en: "4 server categories, server/channel safety guards (18+, spoilers, antispam, mod 2FA), and zero-retention facial age gating",
        },
        {
          pt: "Detecção automática com desfoque em câmeras/telas e painel administrativo global com RBAC (8 cargos), OpenFeature e 2FA",
          en: "Auto-blur detection on live cameras/screenshares plus global admin panel with 8-role RBAC, OpenFeature flags, and 2FA",
        },
        {
          pt: "Bibliotecas de chat e fórum integráveis via wrapper React (Morse Chat-Web e MorseJs_Forum)",
          en: "Standalone chat and forum libraries integrated via React wrappers (Morse Chat-Web & MorseJs_Forum)",
        },
      ],
      next: [
        {
          pt: "Refinamento visual da tela de login e conclusão dos fluxos ainda marcados como em breve (suporte/extensões)",
          en: "Visual polish of the sign-in screen and completion of upcoming support & extensions tools",
        },
        {
          pt: "Suíte E2E completa cobrindo permissões entre categorias, verificação +18, streams e reconciliação",
          en: "Full E2E suite covering category permissions, 18+ verification, live stream blurring, and reconciliation",
        },
      ],
    },
  },
  {
    slug: "morse-chat-web",
    category: "frontend",
    indexLabel: "02",
    title: { pt: "Morse Chat-Web", en: "Morse Chat-Web" },
    subtitle: { pt: "Biblioteca de compositor de chat", en: "Chat composer library" },
    qualifier: {
      pt: "Biblioteca TypeScript · v2.0.0 · Vitest + Shiki",
      en: "TypeScript library · v2.0.0 · Vitest + Shiki",
    },
    description: {
      pt: "Biblioteca multi-instância em TypeScript (com wrapper React opcional) para composição de mensagens com menções, spoilers em canvas, blocos de código Shiki e prévia de anexos.",
      en: "Multi-instance TypeScript library (with optional React wrapper) for rich chat composition featuring mentions, canvas spoilers, Shiki code blocks, and attachment previews.",
    },
    cardSummary: {
      pt: "Compositor multi-instância em TypeScript com menções, spoilers em canvas, Shiki e Vitest.",
      en: "Multi-instance TypeScript composer with mentions, canvas spoilers, lazy Shiki, and Vitest.",
    },
    highlightValue: "1 dep",
    highlightText: {
      pt: "Dependência única de highlight (Shiki) carregada sob demanda apenas quando o primeiro bloco de código aparece.",
      en: "Single runtime highlight dependency (Shiki) lazy-loaded only when the first code block appears.",
    },
    problemLine: {
      pt: "Construir um editor rico seguro para chat sem vazar globais, bloquear a digitação ou inflar o bundle inicial.",
      en: "Build a secure rich-text chat editor without global leaks, typing lag, or initial bundle bloat.",
    },
    role: { pt: "100% Autoral · Front-end, Motor TS & Back-end", en: "100% Solo Built · Front-end, TS Engine & Back-end" },
    platform: { pt: "NPM Package (TS + React + CSS)", en: "NPM Package (TS + React + CSS)" },
    statusKind: "implemented",
    statusLabel: { pt: "Implementado", en: "Implemented" },
    tags: ["TypeScript", "React", "Shiki", "Vitest"],
    projectColor: "#146168",
    image: null,
    live: "",
    repo: "https://github.com/ZiicoB/Morse_Chat-web",
    spine: {
      problem: {
        pt: "Editores rich-text prontos costumam pesar no bundle, gerar HTML inseguro e conflitar quando há várias instâncias na página.",
        en: "Off-the-shelf rich editors often bloat bundles, emit unsafe HTML, and clash across multiple instances.",
      },
      decision: {
        pt: "Criar motor próprio sem IDs fixos nem globais em window, com lista fechada de tags (::tottem-rich::) e dynamic import para Shiki e pdfjs-dist.",
        en: "Build a zero-global, zero-fixed-ID engine with an allowlist serializer (::tottem-rich::) and dynamic imports for Shiki and pdfjs-dist.",
      },
      delivery: {
        pt: "Pacote tottem-chat-composer v2.0.0 com build Vite, tipos .d.ts, ESLint strict, Stylelint e testes round-trip em Vitest.",
        en: "tottem-chat-composer v2.0.0 package with Vite build, .d.ts types, strict ESLint, Stylelint, and Vitest round-trip tests.",
      },
    },
    origin: {
      pt: "O Morse Chat-Web nasceu para alimentar todas as caixas de mensagem do TottemCamp com precisão total sobre formato gravado, contagem de grafemas Unicode, menções por cargo com cor dinâmica e segurança contra XSS no colar/soltar.",
      en: "Morse Chat-Web was built to power every chat box in TottemCamp with exact control over serialized format, Unicode grapheme counting, role-colored mentions, and XSS-safe paste sanitization.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Motor & Allowlist", en: "Engine & Allowlist" },
        detail: {
          pt: "parseMessage e sanitizeMessageHtml garantem idempotência entre setValue(x) e getValue().",
          en: "parseMessage and sanitizeMessageHtml guarantee round-trip idempotency between setValue and getValue.",
        },
      },
      {
        step: "02",
        title: { pt: "Lazy Shiki & PDF.js", en: "Lazy Shiki & PDF.js" },
        detail: {
          pt: "Motor JS do Shiki (15 linguagens) e pdfjs-dist só são baixados quando usados, com cache por código/tema.",
          en: "Shiki JS engine (15 languages) and pdfjs-dist load only on demand, cached by code and theme.",
        },
      },
      {
        step: "03",
        title: { pt: "Canvas Spoilers & Mídia", en: "Canvas Spoilers & Media" },
        detail: {
          pt: "Partículas animadas em <canvas> fora do texto editável, respeitando prefers-reduced-motion e CORS proxy.",
          en: "Animated <canvas> particles outside editable DOM, respecting prefers-reduced-motion and CORS image proxy.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Testado no Vitest", en: "Tested in Vitest" },
        title: {
          pt: "Serialização ::tottem-rich:: sem classes nem style inline",
          en: "::tottem-rich:: serialization with zero inline styles or classes",
        },
        problem: {
          pt: "Navegadores injetam spans e estilos arbitrários no contenteditable ao colar conteúdo externo.",
          en: "Browsers inject arbitrary spans and inline styles into contenteditable on paste.",
        },
        decision: {
          pt: "Passar toda entrada (setValue, paste e drop) por uma allowlist estrita de tags e atributos data-*.",
          en: "Run every input path (setValue, paste, drop) through a strict tag and data-* allowlist.",
        },
        why: {
          pt: "Garante armazenamento previsível, contagem exata de grafemas e proteção contra injeção de HTML.",
          en: "Ensures predictable storage, accurate grapheme limits, and defense against HTML injection.",
        },
      },
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Camada React sem recriar o editor a cada render",
          en: "React wrapper without recreating editor instances on re-render",
        },
        problem: {
          pt: "Callbacks inline no React costumam forçar desmontagem ou perda de foco em editores imperativos.",
          en: "Inline React callbacks often trigger teardown or focus loss in imperative editors.",
        },
        decision: {
          pt: "Ler callbacks via useRef e sincronizar estado dinâmico (anexos, menções, reply) por métodos imperativos set*.",
          en: "Read callbacks via useRef and sync dynamic state (attachments, mentions, reply) via imperative set* methods.",
        },
        why: {
          pt: "Preserva seleção do cursor, histórico de desfazer e zero flicker durante digitação rápida.",
          en: "Preserves caret selection, undo stack, and flicker-free typing under frequent state updates.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Formatação completa, menções @user/@role, 15 linguagens no Shiki e editor de anotações em imagem",
          en: "Full formatting, @user/@role mentions, 15 Shiki languages, and image annotation editor",
        },
        {
          pt: "Suíte Vitest + jsdom cobrindo formato, código, catálogo i18n (MESSAGES) e wrapper React",
          en: "Vitest + jsdom suite covering format round-trips, code blocks, i18n MESSAGES, and React wrapper",
        },
      ],
      next: [
        {
          pt: "Publicação de playground estático online conectado ao repositório",
          en: "Publishing a static online playground linked directly from the repo",
        },
      ],
    },
  },
  {
    slug: "morse-forum",
    category: "frontend",
    indexLabel: "03",
    title: { pt: "MorseJs_Forum", en: "MorseJs_Forum" },
    subtitle: { pt: "Editor de documentos para fórum", en: "Forum document editor" },
    qualifier: {
      pt: "Biblioteca TypeScript · @tottem/forum-editor",
      en: "TypeScript library · @tottem/forum-editor",
    },
    description: {
      pt: "Editor de publicações longas para o fórum do TottemCamp com títulos hierárquicos, sumário automático, tabelas redimensionáveis, blocos retráteis e layout de imagens lado a lado.",
      en: "Long-form forum document editor for TottemCamp with hierarchical headings, auto TOC, resizable tables, collapsible folds, and side-by-side image rows.",
    },
    cardSummary: {
      pt: "Editor rich-text de artigos em TypeScript com sumário, tabelas redimensionáveis e vídeo sob demanda.",
      en: "Long-form TypeScript document editor with auto TOC, resizable tables, and click-to-load video.",
    },
    highlightValue: "100%",
    highlightText: {
      pt: "CSS isolado sob .forum-doc usando apenas tokens --tc-* sem cores fixas (validado por Stylelint).",
      en: "CSS scoped under .forum-doc using only --tc-* design tokens with zero hardcoded colors (enforced by Stylelint).",
    },
    problemLine: {
      pt: "Permitir artigos ricos com tabelas, mídia em linha e embeds de vídeo mantendo HTML mínimo e seguro.",
      en: "Support rich articles with tables, inline media rows, and video embeds while keeping HTML minimal and safe.",
    },
    role: { pt: "100% Autoral · Front-end, Motor TS & Back-end", en: "100% Solo Built · Front-end, TS Engine & Back-end" },
    platform: { pt: "Library (TS + tsup + Vitest)", en: "Library (TS + tsup + Vitest)" },
    statusKind: "implemented",
    statusLabel: { pt: "Implementado", en: "Implemented" },
    tags: ["TypeScript", "Shiki", "React", "Vitest"],
    projectColor: "#254F82",
    image: null,
    live: "",
    repo: "https://github.com/ZiicoB/MorseJs_Forum",
    spine: {
      problem: {
        pt: "Artigos técnicos de fórum exigem muito mais estrutura que mensagens de chat — tabelas, sumário navegável, blocos retráteis e imagens alinhadas — sem abrir brechas de iframe/script.",
        en: "Technical forum posts need far more structure than chat — tables, navigable TOCs, fold blocks, aligned images — without iframe/script risks.",
      },
      decision: {
        pt: "Estender o contrato ::tottem-rich:: com blocos estruturados, alças de arrasto para imagens vizinhas e carregamento de vídeo YouTube/Vimeo apenas no clique.",
        en: "Extend the ::tottem-rich:: contract with structured blocks, drag handles for side-by-side images, and click-only YouTube/Vimeo loading.",
      },
      delivery: {
        pt: "Pacote ESM + tipos (.d.ts) gerado com tsup, tokens CSS validados por Stylelint e testes completos em Vitest.",
        en: "ESM package + .d.ts types bundled with tsup, Stylelint-enforced CSS tokens, and Vitest test suite.",
      },
    },
    origin: {
      pt: "Enquanto o Morse Chat-Web resolve mensagens rápidas, o MorseJs_Forum foi desenhado para leitura prolongada e documentação comunitária, compartilhando o mesmo motor de realce Shiki e regras de spoiler.",
      en: "While Morse Chat-Web optimizes quick messages, MorseJs_Forum was designed for long-form reading and community docs while sharing the same Shiki engine and spoiler rules.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Blocos & Slash Menu", en: "Blocks & Slash Menu" },
        detail: {
          pt: "Comando / insere títulos H1–H4, listas de tarefas, tabelas, sumário (<nav data-toc>) e blocos <details>.",
          en: "Slash command / inserts H1–H4 headings, task lists, tables, TOCs (<nav data-toc>), and <details> folds.",
        },
      },
      {
        step: "02",
        title: { pt: "Mídia Lado a Lado", en: "Side-by-Side Media" },
        detail: {
          pt: "Arrastar uma imagem junto à vizinha agrupa com data-row e ajusta porcentagens de largura automaticamente.",
          en: "Dragging an image next to a sibling groups them via data-row and auto-balances percentage widths.",
        },
      },
      {
        step: "03",
        title: { pt: "Vídeos Sem Peso Inicial", en: "Zero-Eager Video Embeds" },
        detail: {
          pt: "Salva apenas o link; exibe capa 16:9 e só injeta iframe youtube-nocookie/vimeo com sandbox após o clique.",
          en: "Stores only the link; renders a 16:9 poster and mounts sandboxed youtube-nocookie/vimeo iframe only on click.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Player de vídeo carregado somente no clique e fora do histórico undo",
          en: "Click-to-load video player excluded from serialization and undo stack",
        },
        problem: {
          pt: "Gravar <iframe> no documento quebra sanitização e carrega scripts pesados de terceiros ao abrir um tópico.",
          en: "Saving <iframe> inside documents breaks sanitization and eagerly loads heavy third-party scripts.",
        },
        decision: {
          pt: "Persistir <p><a href=\"…\"> e montar o iframe apenas como estado transitório de reprodução.",
          en: "Persist <p><a href=\"…\"> and mount the iframe strictly as transient playback state.",
        },
        why: {
          pt: "Mantém a página rápida na leitura, protege privacidade (youtube-nocookie) e simplifica a CSP.",
          en: "Keeps reading fast, preserves privacy (youtube-nocookie), and simplifies server CSP rules.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Editor completo com tabelas redimensionáveis, sumário dinâmico, marcação de imagens e i18n",
          en: "Complete editor with resizable tables, dynamic TOC, image annotation, and i18n catalog",
        },
        {
          pt: "Pipeline npm run check (tsc, ESLint strict, Stylelint sem cores fixas, Vitest e tsup)",
          en: "npm run check pipeline (tsc, strict ESLint, zero-hardcoded-color Stylelint, Vitest, tsup)",
        },
      ],
      next: [
        {
          pt: "Publicação da demo estática (demo-dist) no GitHub Pages para teste direto no navegador",
          en: "Deploying static demo (demo-dist) to GitHub Pages for live browser testing",
        },
      ],
    },
  },
  {
    slug: "morse-editor",
    category: "systems",
    indexLabel: "04",
    title: { pt: "Morse Editor", en: "Morse Editor" },
    subtitle: { pt: "Aplicativo desktop Windows offline", en: "Offline Windows desktop app" },
    qualifier: {
      pt: "Desktop Electron · Release v1.0.1 publicada",
      en: "Electron desktop · v1.0.1 release published",
    },
    description: {
      pt: "Aplicativo desktop para Windows baseado em Electron que empacota o editor offline com protocolo interno app://editor/, persistência local e instalador com atualização automática.",
      en: "Electron-based Windows desktop app packaging the offline editor with an internal app://editor/ protocol, local persistence, and auto-updating installer.",
    },
    cardSummary: {
      pt: "App desktop offline para Windows em Electron com protocolo interno app://editor/ e releases v1.0.1.",
      en: "Offline Windows Electron app with internal app://editor/ protocol and published v1.0.1 releases.",
    },
    highlightValue: "v1.0.1",
    highlightText: {
      pt: "Instalador Windows gerado com electron-builder (.exe + blockmap + latest.yml) rodando sem navegador nem internet.",
      en: "Windows installer built with electron-builder (.exe + blockmap + latest.yml) running offline without a browser.",
    },
    problemLine: {
      pt: "Transformar um editor web em software Windows autônomo com rascunhos locais e atualização incremental.",
      en: "Package a web editor into a standalone Windows app with local drafts and incremental updates.",
    },
    role: { pt: "100% Autoral · Front-end & Back-end Desktop (Electron)", en: "100% Solo Built · Front-end & Desktop Back-end (Electron)" },
    platform: { pt: "Windows (Electron + electron-builder)", en: "Windows (Electron + electron-builder)" },
    statusKind: "implemented",
    statusLabel: { pt: "Release publicada", en: "Released" },
    tags: ["Electron", "JavaScript", "HTML", "CSS"],
    projectColor: "#50479A",
    image: null,
    live: "",
    repo: "https://github.com/ZiicoB/Morse-Editor-App",
    spine: {
      problem: {
        pt: "Usuários que escrevem offline precisam abrir o editor direto da área de trabalho sem subir servidor local ou depender de abas do navegador.",
        en: "Offline writers need to launch the editor from their desktop without local dev servers or browser tabs.",
      },
      decision: {
        pt: "Empacotar o dist/ do editor dentro do Electron servindo via app://editor/ e salvando rascunhos em %APPDATA%\\Morsejs Editor.",
        en: "Bundle the editor dist/ inside Electron via app://editor/ and persist drafts under %APPDATA%\\Morsejs Editor.",
      },
      delivery: {
        pt: "Executável Windows (Morse-Editor.exe) com metadados latest.yml e .blockmap publicados nas Releases do GitHub.",
        en: "Windows executable (Morse-Editor.exe) with latest.yml and .blockmap artifacts published on GitHub Releases.",
      },
    },
    origin: {
      pt: "O Morse Editor nasceu como extensão desktop da família Morse para oferecer experiência nativa no Windows: atalho no menu Iniciar, janela dedicada, zero dependência de internet e recuperação automática de rascunhos.",
      en: "Morse Editor was created as the desktop counterpart of the Morse family to offer a native Windows workflow: Start menu shortcut, dedicated window, offline reliability, and draft persistence.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Protocolo app://", en: "app:// Protocol" },
        detail: {
          pt: "Serve os arquivos estáticos compilados em janela isolada sem expor servidor HTTP local.",
          en: "Serves compiled static assets inside an isolated window without exposing a local HTTP server.",
        },
      },
      {
        step: "02",
        title: { pt: "Persistência %APPDATA%", en: "%APPDATA% Persistence" },
        detail: {
          pt: "Rascunhos e estado do documento ficam gravados localmente entre sessões.",
          en: "Drafts and document state persist locally across app restarts.",
        },
      },
      {
        step: "03",
        title: { pt: "Build & Releases", en: "Build & Releases" },
        detail: {
          pt: "electron-builder gera instalador, blockmap delta e manifesto latest.yml para distribuição.",
          en: "electron-builder outputs installer, delta blockmap, and latest.yml manifest for updates.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Publicado no GitHub", en: "Published on GitHub" },
        title: {
          pt: "Empacotamento autocontido com atualização por blockmap",
          en: "Self-contained packaging with blockmap delta updates",
        },
        problem: {
          pt: "Atualizar aplicativos Electron exige baixar instaladores inteiros se não houver manifesto delta.",
          en: "Updating Electron apps forces full installer downloads without delta manifests.",
        },
        decision: {
          pt: "Publicar cada versão com .exe, .blockmap e latest.yml no GitHub Releases.",
          en: "Publish every release with .exe, .blockmap, and latest.yml on GitHub Releases.",
        },
        why: {
          pt: "Mantém distribuição reproduzível e pronta para atualização incremental nativa no Windows.",
          en: "Keeps distribution reproducible and ready for native incremental Windows updates.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Releases v1.0.0 e v1.0.1 publicadas com executável Windows e metadados de atualização",
          en: "Releases v1.0.0 and v1.0.1 published with Windows binaries and update manifests",
        },
      ],
      next: [
        {
          pt: "Assinatura digital de código e publicação do código-fonte completo do empacotador",
          en: "Code signing certificate and publishing full packager source tree",
        },
      ],
    },
  },
  {
    slug: "camp-auditor",
    category: "systems",
    indexLabel: "05",
    title: { pt: "Camp_Auditor.Nv3", en: "Camp_Auditor.Nv3" },
    subtitle: { pt: "Sistema de auditoria técnica & segurança", en: "Technical & security auditing system" },
    qualifier: {
      pt: "Ferramenta interna de QA · segurança, UX e código",
      en: "Internal QA tooling · security, UX & code",
    },
    description: {
      pt: "Sistema estruturado de auditoria que inspeciona código, interfaces, fluxos e instruções para detectar vulnerabilidades, regressões de UX e inconsistências antes do deploy.",
      en: "Structured auditing workflow inspecting code, UI, flows, and instructions to catch security vulnerabilities, UX regressions, and inconsistencies before deploy.",
    },
    cardSummary: {
      pt: "Auditoria automatizada de segurança, UX, acessibilidade e código com modo diagnóstico ou correção.",
      en: "Automated auditing of security, UX, accessibility, and code with review-only or review-and-fix modes.",
    },
    highlightValue: "02",
    highlightText: {
      pt: "Modos operacionais: avaliação somente leitura (relatório de riscos) ou diagnóstico + correção aplicada.",
      en: "Operating modes: read-only risk report or full diagnosis with verified remediation.",
    },
    problemLine: {
      pt: "Evitar que falhas de segurança, acessibilidade ou fluxo passem despercebidas entre revisões.",
      en: "Prevent security, accessibility, or flow defects from slipping through iterations.",
    },
    role: { pt: "100% Autoral · Front-end, Back-end & QA", en: "100% Solo Built · Front-end, Back-end & QA" },
    platform: { pt: "CLI / Agent Skill Workflow", en: "CLI / Agent Skill Workflow" },
    statusKind: "implemented",
    statusLabel: { pt: "Em uso interno", en: "In active use" },
    tags: ["QA", "Accessibility", "TypeScript"],
    projectColor: "#485D38",
    image: null,
    live: "",
    repo: "",
    isPrivateRepo: true,
    spine: {
      problem: {
        pt: "Revisões manuais pontuais deixam passar regressões em contraste, validação de entrada, estados vazios e alinhamento entre código e texto.",
        en: "Ad-hoc manual reviews miss regressions in contrast, input validation, empty states, and code-copy alignment.",
      },
      decision: {
        pt: "Codificar um checklist de auditoria em camadas (segurança, semântica, UX, performance e consistência) com dois modos explícitos de execução.",
        en: "Codify a layered audit checklist (security, semantics, UX, performance, consistency) with two explicit execution modes.",
      },
      delivery: {
        pt: "Processo reproduzível aplicado continuamente nos projetos da família Morse, TottemCamp e neste portfólio.",
        en: "Reproducible audit workflow applied across the Morse ecosystem, TottemCamp, and this portfolio.",
      },
    },
    origin: {
      pt: "O Camp_Auditor.Nv3 surgiu da necessidade de padronizar revisões rigorosas nos projetos autorais, unindo critérios de segurança back-end, acessibilidade WCAG 2.2 e acabamento de UI em um fluxo único.",
      en: "Camp_Auditor.Nv3 emerged to standardize rigorous reviews across personal projects, combining back-end security, WCAG 2.2 accessibility, and UI polish in one workflow.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Varredura por Camadas", en: "Layered Inspection" },
        detail: {
          pt: "Checa validação de entrada, URLs/XSS, estados assíncronos, foco de teclado e semântica HTML.",
          en: "Inspects input validation, URL/XSS safety, async states, keyboard focus, and HTML semantics.",
        },
      },
      {
        step: "02",
        title: { pt: "Classificação P0–P2", en: "P0–P2 Triage" },
        detail: {
          pt: "Separa bloqueadores críticos de melhorias de UX e otimizações de código.",
          en: "Separates critical blockers from UX improvements and code optimizations.",
        },
      },
      {
        step: "03",
        title: { pt: "Validação Pós-Correção", en: "Post-Fix Verification" },
        detail: {
          pt: "No modo correção, exige revalidação real em build e fluxo afetado.",
          en: "In fix mode, enforces build and affected-flow verification after edits.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Em uso", en: "In use" },
        title: {
          pt: "Separação estrita entre modo Diagnóstico e modo Correção",
          en: "Strict separation between Review-only and Review-and-fix modes",
        },
        problem: {
          pt: "Editar arquivos durante uma auditoria exploratória pode mascarar causas raiz ou alterar código sem aprovação.",
          en: "Editing files mid-audit can obscure root causes or modify code before sign-off.",
        },
        decision: {
          pt: "Exigir seleção explícita do modo antes da execução para manter relatórios rastreáveis.",
          en: "Require explicit mode selection up front to keep reports traceable and deterministic.",
        },
        why: {
          pt: "Garante previsibilidade e segurança em repositórios sensíveis.",
          en: "Guarantees predictability and safety in sensitive repositories.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Roteiros de auditoria cobrindo código, UI, acessibilidade, dados e processos",
          en: "Audit playbooks covering code, UI, accessibility, data, and workflows",
        },
      ],
      next: [
        {
          pt: "Exportação de relatórios estruturados em Markdown/JSON integrados a CI",
          en: "Structured Markdown/JSON report export integrated with CI pipelines",
        },
      ],
    },
  },
  {
    slug: "site-filmes",
    category: "frontend",
    indexLabel: "06",
    title: { pt: "Filmes+", en: "Filmes+" },
    subtitle: { pt: "Landing page de streaming responsiva", en: "Responsive streaming landing page" },
    qualifier: {
      pt: "Projeto Front-end · publicado na Vercel",
      en: "Front-end project · live on Vercel",
    },
    description: {
      pt: "Página inicial responsiva de um serviço fictício de streaming de filmes e séries, projetada com HTML5 e CSS3 puros para desktop, tablet e celular.",
      en: "Responsive landing page for a fictional streaming service, crafted in pure HTML5 and CSS3 across desktop, tablet, and mobile viewports.",
    },
    cardSummary: {
      pt: "Landing page responsiva de streaming em HTML5 e CSS3 publicada na Vercel.",
      en: "Responsive streaming landing page in HTML5 and CSS3 live on Vercel.",
    },
    highlightValue: "03",
    highlightText: {
      pt: "Breakpoints calibrados (desktop, tablet e mobile) com zero dependências externas de CSS.",
      en: "Calibrated breakpoints (desktop, tablet, and mobile) with zero external CSS frameworks.",
    },
    problemLine: {
      pt: "Construir uma vitrine visual de alto contraste inspirada em plataformas de streaming com CSS puro.",
      en: "Build a high-contrast streaming showcase inspired by major platforms in pure CSS.",
    },
    role: { pt: "100% Autoral · Design, Front-end & Código Completo", en: "100% Solo Built · Design, Front-end & Full Code" },
    platform: { pt: "Web Responsiva (Vercel)", en: "Responsive Web (Vercel)" },
    statusKind: "implemented",
    statusLabel: { pt: "Publicado", en: "Live" },
    tags: ["HTML", "CSS", "JavaScript"],
    projectColor: "#773650",
    image: null,
    live: "https://site-filmes-plum.vercel.app",
    repo: "https://github.com/ZiicoB/Site_Filmes",
    spine: {
      problem: {
        pt: "Layouts ricos em mídia costumam quebrar proporções, sobrepor textos em telas menores e perder hierarquia visual.",
        en: "Media-heavy layouts easily break aspect ratios, overlap copy on small screens, and lose visual hierarchy.",
      },
      decision: {
        pt: "Separar folha base (styles.css) e folha responsiva (responsive.css), ajustando grids, tipografia e espaçamentos por faixa de tela.",
        en: "Separate base styles (styles.css) and responsive rules (responsive.css) to tune grids, typography, and spacing per viewport.",
      },
      delivery: {
        pt: "Site completo publicado na Vercel com assets tratados e comportamento validado em desktop e celular.",
        en: "Full live site deployed on Vercel with custom assets validated on desktop and mobile.",
      },
    },
    origin: {
      pt: "Desenvolvido como segundo projeto prático de HTML5 e CSS3 para dominar layout responsivo sem depender de frameworks, incluindo produção e edição de mídia visual.",
      en: "Built as a hands-on HTML5 and CSS3 project to master responsive layouts without frameworks, including custom visual asset editing.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Hero & Planos", en: "Hero & Plans" },
        detail: {
          pt: "Chamada principal com contraste forte e hierarquia clara de assinatura.",
          en: "High-contrast hero section with clear subscription call-to-action hierarchy.",
        },
      },
      {
        step: "02",
        title: { pt: "Seções de Recursos", en: "Feature Sections" },
        detail: {
          pt: "Blocos alternados apresentando catálogo, telas compatíveis e download offline.",
          en: "Alternating feature blocks presenting catalog, supported devices, and offline viewing.",
        },
      },
      {
        step: "03",
        title: { pt: "Deploy Contínuo", en: "Live Deployment" },
        detail: {
          pt: "Publicado na Vercel para inspeção direta em qualquer dispositivo.",
          en: "Deployed live on Vercel for instant cross-device inspection.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Publicado", en: "Live" },
        title: {
          pt: "Layout responsivo 100% em CSS puro",
          en: "100% pure CSS responsive layout",
        },
        problem: {
          pt: "Entender profundamente Flexbox, Grid e media queries antes de abstrair com frameworks.",
          en: "Mastering Flexbox, Grid, and media queries directly before abstracting with frameworks.",
        },
        decision: {
          pt: "Construir toda a adaptação entre desktop, tablet e celular manualmente em responsive.css.",
          en: "Author all desktop, tablet, and mobile adaptations manually in responsive.css.",
        },
        why: {
          pt: "Consolidou domínio de layout nativo, aplicado depois nos projetos React e TypeScript.",
          en: "Solidified native layout mastery later applied across React and TypeScript projects.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Página inicial completa e responsiva no ar em site-filmes-plum.vercel.app",
          en: "Complete responsive landing page live at site-filmes-plum.vercel.app",
        },
      ],
      next: [
        {
          pt: "Otimização de imagens para WebP e melhoria de métricas Lighthouse",
          en: "Converting legacy assets to WebP and optimizing Lighthouse metrics",
        },
      ],
    },
  },
  {
    slug: "mundo-rpg",
    category: "frontend",
    indexLabel: "07",
    title: { pt: "Mundo RPG", en: "Mundo RPG" },
    subtitle: { pt: "Portal mobile-first de recursos de RPG", en: "Mobile-first RPG asset portal" },
    qualifier: {
      pt: "Front-end Mobile-first · Swiper 11 + Vanilla JS",
      en: "Mobile-first Front-end · Swiper 11 + Vanilla JS",
    },
    description: {
      pt: "Site mobile-first para explorar mapas, itens e criaturas de RPG, com carrosséis infinitos por categoria, busca em barra fixa, acordeão de FAQ e formulário com máscaras.",
      en: "Mobile-first site for browsing RPG maps, items, and creatures with category carousels, sticky search, FAQ accordion, and validated contact forms.",
    },
    cardSummary: {
      pt: "Interface mobile-first com Swiper 11, busca na navbar, FAQ em acordeão e validação de formulário.",
      en: "Mobile-first UI with Swiper 11 carousels, navbar search, FAQ accordion, and form validation.",
    },
    highlightValue: "100%",
    highlightText: {
      pt: "Projetado primeiro para telas móveis com carrosséis táteis Swiper 11 e interação completa em JavaScript.",
      en: "Designed mobile-first with touch-friendly Swiper 11 carousels and Vanilla JS interactions.",
    },
    problemLine: {
      pt: "Organizar catálogos visuais densos (mapas, itens e criaturas) de forma fluida em telas pequenas.",
      en: "Organize dense visual catalogs (maps, items, creatures) smoothly on small screens.",
    },
    role: { pt: "100% Autoral · UI, Front-end & Lógica Completa", en: "100% Solo Built · UI, Front-end & Full Logic" },
    platform: { pt: "Web Mobile-first (HTML + CSS + JS)", en: "Mobile-first Web (HTML + CSS + JS)" },
    statusKind: "implemented",
    statusLabel: { pt: "Implementado", en: "Implemented" },
    tags: ["HTML", "CSS", "JavaScript"],
    projectColor: "#754928",
    image: null,
    live: "",
    repo: "https://github.com/ZiicoB/Mundo_RPG",
    spine: {
      problem: {
        pt: "Vitrine com muitas categorias visuais perde usabilidade no celular quando tudo é empilhado em listas longas.",
        en: "Multi-category visual showcases lose mobile usability when stacked into endless vertical lists.",
      },
      decision: {
        pt: "Adotar abordagem mobile-first com Swiper 11 para navegação horizontal por categoria, alternador Mensal/Anual e FAQ interativo.",
        en: "Adopt a mobile-first approach with Swiper 11 horizontal category sliders, billing toggles, and interactive FAQ.",
      },
      delivery: {
        pt: "Páginas Home e Contato funcionais com modal de login, máscara de telefone e contador de caracteres.",
        en: "Functional Home and Contact pages featuring login modal, phone mask, and character counter.",
      },
    },
    origin: {
      pt: "Construído para exercitar arquitetura mobile-first real, combinando navegação fixa com busca, carrosséis infinitos e formulários validados sem bibliotecas de estado.",
      en: "Built to practice true mobile-first architecture, combining sticky search navigation, infinite sliders, and validated forms without state frameworks.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Exploração por Carrossel", en: "Carousel Exploration" },
        detail: {
          pt: "Mapas, itens e criaturas navegáveis por gesto de toque com Swiper 11.",
          en: "Touch-navigable maps, items, and creatures powered by Swiper 11.",
        },
      },
      {
        step: "02",
        title: { pt: "Planos & FAQ", en: "Plans & FAQ" },
        detail: {
          pt: "Alternador Mensal/Anual e acordeão de dúvidas com manipulação direta do DOM.",
          en: "Monthly/Annual toggle and FAQ accordion driven by clean DOM state.",
        },
      },
      {
        step: "03",
        title: { pt: "Contato Validado", en: "Validated Contact" },
        detail: {
          pt: "Página dedicada com máscara de telefone, validação e contagem de caracteres.",
          en: "Dedicated contact page with phone input mask, validation, and character counter.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Fluxo mobile-first antes da expansão para desktop",
          en: "Mobile-first CSS progression before desktop expansion",
        },
        problem: {
          pt: "Adaptar layouts desktop para celular no final costuma gerar overflow horizontal e toques apertados.",
          en: "Shrinking desktop layouts at the end often causes horizontal overflow and cramped touch targets.",
        },
        decision: {
          pt: "Projetar espaçamento, botões e carrosséis primeiro para viewport móvel e escalar com breakpoints.",
          en: "Design spacing, buttons, and carousels for mobile viewports first and scale upward.",
        },
        why: {
          pt: "Garante conforto tátil no celular sem sacrificar densidade em telas maiores.",
          en: "Guarantees comfortable touch ergonomics on phones without losing desktop density.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Home mobile-first, página de contato com validação e modal de login",
          en: "Mobile-first Home, validated contact page, and login modal",
        },
      ],
      next: [
        {
          pt: "Publicação de build atualizado no GitHub Pages e páginas internas de catálogo",
          en: "Publishing updated build to GitHub Pages and adding catalog detail views",
        },
      ],
    },
  },
  {
    slug: "lista-de-gastos",
    category: "systems",
    indexLabel: "08",
    title: { pt: "Lista de Gastos", en: "Lista de Gastos" },
    subtitle: { pt: "Finanças pessoais em Python (GUI + CLI)", en: "Personal finance in Python (GUI + CLI)" },
    qualifier: {
      pt: "CESAR School · Tkinter + PBKDF2 + Windows DPAPI + unittest",
      en: "CESAR School · Tkinter + PBKDF2 + Windows DPAPI + unittest",
    },
    description: {
      pt: "Aplicativo financeiro em Python com interface desktop Tkinter e modo CLI, autenticação via PBKDF2-HMAC-SHA256, sessão protegida por Windows DPAPI, precisão com Decimal e suíte unittest.",
      en: "Python personal finance app with Tkinter desktop GUI and CLI mode, PBKDF2-HMAC-SHA256 auth, Windows DPAPI session protection, Decimal precision, and unittest suite.",
    },
    cardSummary: {
      pt: "App Python (Tkinter + CLI) com PBKDF2-HMAC-SHA256, Windows DPAPI, Decimal e testes unittest.",
      en: "Python app (Tkinter + CLI) with PBKDF2-HMAC-SHA256, Windows DPAPI, Decimal math, and unittest.",
    },
    highlightValue: "PBKDF2",
    highlightText: {
      pt: "Senhas com hash PBKDF2-HMAC-SHA256 + salt, token persistente via CryptProtectData (DPAPI) e cálculos em Decimal.",
      en: "Passwords hashed with PBKDF2-HMAC-SHA256 + salt, session tokens via Windows DPAPI, and Decimal math.",
    },
    problemLine: {
      pt: "Garantir segurança local, precisão monetária sem erros de ponto flutuante e usabilidade fora do terminal.",
      en: "Ensure local credential security, exact currency math without float drift, and desktop usability.",
    },
    role: { pt: "100% Autoral · UI Tkinter, CLI & Back-end Python", en: "100% Solo Built · Tkinter UI, CLI & Python Back-end" },
    platform: { pt: "Desktop Python 3.10+ (Tkinter & CLI)", en: "Desktop Python 3.10+ (Tkinter & CLI)" },
    statusKind: "implemented",
    statusLabel: { pt: "Implementado + Testado", en: "Implemented + Tested" },
    tags: ["Python", "Authentication", "CSV"],
    projectColor: "#195B56",
    image: null,
    live: "",
    repo: "https://github.com/ZiicoB/Projeto_Lista_De_Gasto",
    spine: {
      problem: {
        pt: "Projetos iniciais em CSV costumam salvar senhas em texto puro, sofrer erros de arredondamento com float e depender exclusivamente do CMD.",
        en: "Basic CSV apps often store plaintext passwords, suffer float rounding bugs, and trap users in a terminal.",
      },
      decision: {
        pt: "Implementar módulo de storage isolado com PBKDF2-HMAC-SHA256, proteção contra path traversal, Decimal e interface Tkinter na paleta Holst.",
        en: "Implement an isolated storage layer with PBKDF2-HMAC-SHA256, path traversal guards, Decimal math, and a Tkinter GUI.",
      },
      delivery: {
        pt: "Aplicação dual (Menu.py / --cli), máscara de moeda em tempo real, resumo anual de 12 meses e testes em tests/test_app.py.",
        en: "Dual GUI/CLI app, live currency masking, 12-month annual breakdown, and automated tests in tests/test_app.py.",
      },
    },
    origin: {
      pt: "Originalmente desenvolvido como projeto avaliativo na CESAR School, evoluído para incluir interface desktop nativa sem console (ListaDeGastos.pyw), hardening de segurança e testes unitários completos.",
      en: "Originally built for Python coursework at CESAR School, later evolved with a console-free desktop GUI (ListaDeGastos.pyw), security hardening, and unit tests.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Auth & Sessão DPAPI", en: "Auth & DPAPI Session" },
        detail: {
          pt: "Login validado com PBKDF2 + salt e opção Salvar login cifrada pelo DPAPI do Windows.",
          en: "Login verified via salted PBKDF2 and optional persistent token sealed with Windows DPAPI.",
        },
      },
      {
        step: "02",
        title: { pt: "Orçamento com Decimal", en: "Decimal Budget Engine" },
        detail: {
          pt: "Máscara monetária em reais, barra de progresso salarial e comparativo mensal/anual exato.",
          en: "Live currency mask, salary progress bar, and exact monthly/annual comparisons via Decimal.",
        },
      },
      {
        step: "03",
        title: { pt: "Suíte unittest", en: "unittest Suite" },
        detail: {
          pt: "Testes unitários e de fluxo validando persistência CSV, cálculos e segurança de caminhos.",
          en: "Unit and flow tests verifying CSV persistence, financial math, and path traversal safety.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Testado", en: "Tested" },
        title: {
          pt: "Precisão Decimal e proteção criptográfica usando apenas stdlib",
          en: "Decimal precision and cryptographic protection using Python stdlib only",
        },
        problem: {
          pt: "Dependências externas complicam a execução em ambientes acadêmicos e Windows sem pip.",
          en: "External dependencies complicate execution in restricted environments without pip.",
        },
        decision: {
          pt: "Usar apenas biblioteca padrão Python (tkinter, hashlib, decimal, csv, ctypes para DPAPI e unittest).",
          en: "Rely strictly on Python standard library (tkinter, hashlib, decimal, csv, DPAPI via ctypes, unittest).",
        },
        why: {
          pt: "Roda imediatamente em qualquer Python 3.10+ mantendo segurança e cálculos financeiros exatos.",
          en: "Runs out-of-the-box on any Python 3.10+ while keeping security and currency math solid.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "Interface Tkinter + modo CLI (--cli), autenticação PBKDF2/DPAPI, resumo de 12 meses e testes unittest",
          en: "Tkinter GUI + CLI mode (--cli), PBKDF2/DPAPI auth, 12-month overview, and unittest suite",
        },
      ],
      next: [
        {
          pt: "Exportação de relatórios mensais em CSV/PDF e suporte multi-moeda",
          en: "Monthly CSV/PDF report export and multi-currency support",
        },
      ],
    },
  },
  {
    slug: "biblioteca-de-livros",
    category: "systems",
    indexLabel: "09",
    title: { pt: "Biblioteca de Livros", en: "Biblioteca de Livros" },
    subtitle: { pt: "Catálogo pessoal em Python (GUI + CLI)", en: "Personal catalog in Python (GUI + CLI)" },
    qualifier: {
      pt: "Desktop Python · Tkinter + Atalhos + unittest",
      en: "Python Desktop · Tkinter + Shortcuts + unittest",
    },
    description: {
      pt: "Gerenciador de coleção de livros e lista de desejos em Python com interface Tkinter (capas, ordenação por coluna, categorias paginadas e atalhos), modo terminal e testes unitários.",
      en: "Python owned-books & wish-list manager featuring a Tkinter GUI (covers, column sorting, paginated categories, keyboard shortcuts), terminal mode, and unit tests.",
    },
    cardSummary: {
      pt: "Catálogo Python (Tkinter + CLI) com capas, ordenação por coluna, atalhos de teclado e unittest.",
      en: "Python catalog (Tkinter + CLI) with book covers, sortable columns, shortcuts, and unittest.",
    },
    highlightValue: "07",
    highlightText: {
      pt: "Atalhos produtivos de teclado (Ctrl+N, Ctrl+E, Ctrl+F, Ctrl+M, F, Delete, Esc) na interface desktop.",
      en: "Productivity keyboard shortcuts (Ctrl+N, Ctrl+E, Ctrl+F, Ctrl+M, F, Delete, Esc) in desktop GUI.",
    },
    problemLine: {
      pt: "Organizar livros adquiridos e desejados com busca rápida, categorias customizadas e persistência CSV segura.",
      en: "Organize owned and wish-list books with fast search, custom categories, and safe CSV persistence.",
    },
    role: { pt: "100% Autoral · UI Tkinter, CLI & Back-end Python", en: "100% Solo Built · Tkinter UI, CLI & Python Back-end" },
    platform: { pt: "Desktop Python (Tkinter & CLI)", en: "Desktop Python (Tkinter & CLI)" },
    statusKind: "implemented",
    statusLabel: { pt: "Implementado + Testado", en: "Implemented + Tested" },
    tags: ["Python", "CSV"],
    projectColor: "#634473",
    image: null,
    live: "",
    repo: "https://github.com/ZiicoB/Projeto_Biblioteca_de_livros",
    spine: {
      problem: {
        pt: "Registros em CSV quebram facilmente com vírgulas em títulos/autores e menus de terminal travam com entradas inválidas.",
        en: "CSV records easily break on commas inside titles/authors, and terminal menus fail on malformed input.",
      },
      decision: {
        pt: "Normalizar leitura/escrita CSV preservando vírgulas, adicionar interface gráfica Tkinter com atalhos e cobrir regras centrais com unittest.",
        en: "Harden CSV parsing preserving commas, build a shortcut-driven Tkinter GUI, and cover core flows with unittest.",
      },
      delivery: {
        pt: "App com barra lateral retrátil, anexação de capas (PNG/JPG/GIF/BMP), transferência direta de Desejos para Meus Livros e manual em PDF.",
        en: "App with collapsible sidebar, cover image attachment, one-key Wish-to-Owned transfer, and PDF manual.",
      },
    },
    origin: {
      pt: "Desenvolvido para a disciplina Fundamentos da Programação e expandido de um menu de terminal clássico para uma aplicação desktop completa com documentação, fluxograma e testes automatizados.",
      en: "Created for Programming Fundamentals and expanded from a terminal script into a full desktop app with manual, flowchart, and automated tests.",
    },
    flowSteps: [
      {
        step: "01",
        title: { pt: "Coleções Separadas", en: "Split Collections" },
        detail: {
          pt: "Meus Livros e Lista de Desejos integrados com transferência instantânea via Ctrl+M.",
          en: "Owned Books and Wish List connected with instant transfer via Ctrl+M.",
        },
      },
      {
        step: "02",
        title: { pt: "Filtros & Ordenação", en: "Filters & Sorting" },
        detail: {
          pt: "Busca por título/autor, filtro por categoria/favoritos e ordenação crescente/decrescente por coluna.",
          en: "Title/author search, category & favorites filter, and ascending/descending column sorting.",
        },
      },
      {
        step: "03",
        title: { pt: "Persistência & Testes", en: "Persistence & Tests" },
        detail: {
          pt: "Gravação CSV segura e validação via python -m unittest discover -s tests.",
          en: "Safe CSV serialization verified via python -m unittest discover -s tests.",
        },
      },
    ],
    decisions: [
      {
        status: "implemented",
        statusLabel: { pt: "Implementado", en: "Implemented" },
        title: {
          pt: "Modo dual GUI (--gui / Interface.py) + Terminal clássico",
          en: "Dual GUI (--gui / Interface.py) + Classic Terminal mode",
        },
        problem: {
          pt: "Manter compatibilidade com a avaliação em terminal sem limitar a experiência visual no desktop.",
          en: "Keep compatibility with terminal evaluation while offering a richer desktop experience.",
        },
        decision: {
          pt: "Isolar persistência e validações para serem compartilhadas tanto pela CLI quanto pela GUI Tkinter.",
          en: "Isolate persistence and validation so both CLI and Tkinter GUI share the exact same rules.",
        },
        why: {
          pt: "Evita duplicação de lógica e garante o mesmo comportamento nas duas interfaces.",
          en: "Eliminates duplicated logic and keeps behavior identical across both interfaces.",
        },
      },
    ],
    scope: {
      implemented: [
        {
          pt: "GUI Tkinter completa, modo CLI, gerenciamento paginado de categorias, capas e testes unitários",
          en: "Full Tkinter GUI, CLI mode, paginated categories, book covers, and unit tests",
        },
      ],
      next: [
        {
          pt: "Migração opcional de CSV para SQLite mantendo compatibilidade de importação",
          en: "Optional SQLite backend migration while keeping CSV import compatibility",
        },
      ],
    },
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    stage: "built",
    project: "morse-chat-web",
    date: { pt: "2026", en: "2026" },
    title: { pt: "Bibliotecas Rich-Text Morse (Chat & Fórum)", en: "Morse Rich-Text Libraries (Chat & Forum)" },
    role: {
      pt: "100% Autoral · Front-end, arquitetura TypeScript e contrato back-end.",
      en: "100% Solo Built · Front-end, TypeScript architecture & back-end contract.",
    },
    description: {
      pt: "Projetei e construí do zero dois editores independentes (Morse Chat-Web e MorseJs_Forum) para o ecossistema TottemCamp, assumindo toda a camada de interface, sanitização e integração back-end.",
      en: "Architected and built two standalone TypeScript editors (Morse Chat-Web and MorseJs_Forum) from scratch for TottemCamp, owning the entire UI layer, sanitization, and back-end integration.",
    },
    points: {
      pt: [
        "Implementei serialização ::tottem-rich:: com allowlist estrita, lazy-loading de Shiki e PDF.js e spoilers animados em <canvas> respeitando prefers-reduced-motion.",
        "Garanti qualidade com ESLint strict, Stylelint (sem cores fixas) e testes round-trip em Vitest + jsdom.",
      ],
      en: [
        "Implemented ::tottem-rich:: allowlist serialization, lazy-loaded Shiki & PDF.js, and <canvas> spoilers respecting prefers-reduced-motion.",
        "Enforced quality with strict ESLint, zero-hardcoded-color Stylelint, and Vitest + jsdom round-trip tests.",
      ],
    },
    tech: ["TypeScript", "React", "Shiki", "Vitest"],
  },
  {
    stage: "ongoing",
    project: "tottemcamp",
    date: { pt: "2026 — em andamento", en: "2026 — ongoing" },
    title: { pt: "TottemCamp & Portfólio", en: "TottemCamp & Portfolio" },
    role: {
      pt: "100% Autoral · Front-end, Design System e Back-end completo.",
      en: "100% Solo Built · Front-end, Design System & Full Back-end.",
    },
    description: {
      pt: "Desenvolvo integralmente — do front-end ao back-end — toda a plataforma de comunidades, fóruns e chat em React e TypeScript integrada a APIs FastAPI, PostgreSQL e Supabase (RLS).",
      en: "Building 100% of the community chat and forum platform end-to-end — Front-end in React/TypeScript and Back-end in FastAPI, PostgreSQL, and Supabase (RLS).",
    },
    points: {
      pt: [
        "Estruturei 4 categorias dedicadas de servidor (Comunidades, Jogos & RPG, Escolar com proteção extra e Trabalho), personalização e acessibilidade com prévia ao vivo.",
        "Implementei verificação de maioridade +18 sem retenção biométrica, desfoque automático em câmeras/telas, console global com RBAC/2FA e entrega de contato neste portfólio com Web3Forms + hCaptcha.",
      ],
      en: [
        "Built 4 audience-scoped server categories (Communities, Gaming & RPG, Education with minor safeguards, and Work), UI personalization, and live-preview accessibility.",
        "Implemented zero-retention 18+ age verification, auto-blur live stream moderation, RBAC/2FA global admin console, and Web3Forms + hCaptcha contact delivery in this portfolio.",
      ],
    },
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
  },
  {
    stage: "next",
    date: { pt: "Próximo passo", en: "Next chapter" },
    title: { pt: "Atuação em Produto & Engenharia", en: "Product & Engineering Teams" },
    role: {
      pt: "Desenvolvedor Front-end / Full Stack",
      en: "Front-end / Full-Stack Developer",
    },
    description: {
      pt: "Pronto para contribuir em times de produto construindo interfaces escaláveis, Design Systems, bibliotecas TypeScript e integrações back-end confiáveis.",
      en: "Ready to contribute to product engineering teams building scalable interfaces, Design Systems, TypeScript libraries, and reliable back-end integrations.",
    },
    points: {
      pt: [
        "Foco principal em React, TypeScript, acessibilidade (WCAG 2.2), testes automatizados e experiência do usuário.",
        "Autonomia ponta a ponta para modelar APIs REST, SQL e fluxos seguros quando a entrega exigir.",
      ],
      en: [
        "Primary focus on React, TypeScript, accessibility (WCAG 2.2), automated testing, and user experience.",
        "End-to-end autonomy to design REST APIs, SQL schemas, and secure workflows whenever needed.",
      ],
    },
    tech: ["React", "TypeScript", "Accessibility", "Full stack"],
  },
];

export const SKILLS: Record<SkillCategory, SkillEntry[]> = {
  frontend: [
    { name: "React", desc: { pt: "Arquitetura de componentes", en: "Component architecture" } },
    { name: "TypeScript", desc: { pt: "Tipagem estrita e bibliotecas", en: "Strict typing & libraries" } },
    { name: "HTML", desc: { pt: "Semântica e WCAG 2.2", en: "Semantics & WCAG 2.2" } },
    { name: "CSS", desc: { pt: "Grid, tokens e micro-interações", en: "Grid, tokens & motion" } },
    { name: "Tailwind CSS", desc: { pt: "Sistemas utilitários", en: "Utility systems" } },
  ],
  language: [
    { name: "TypeScript", desc: { pt: "Front-end e SDKs", en: "Front-end & SDKs" } },
    { name: "JavaScript", desc: { pt: "DOM, Web APIs e Electron", en: "DOM, Web APIs & Electron" } },
    { name: "Python", desc: { pt: "APIs, desktop e automação", en: "APIs, desktop & automation" } },
  ],
  backend: [
    { name: "FastAPI", desc: { pt: "APIs tipadas em Python", en: "Typed Python APIs" } },
    { name: "Node.js", desc: { pt: "Serviços e tooling", en: "Services & tooling" } },
    { name: "Express", desc: { pt: "Rotas e middlewares", en: "Routes & middlewares" } },
    { name: "REST API", desc: { pt: "Contratos e integração", en: "Contracts & integration" } },
    { name: "Autenticação", desc: { pt: "PBKDF2, DPAPI, RLS", en: "PBKDF2, DPAPI, RLS" } },
  ],
  database: [
    { name: "PostgreSQL", desc: { pt: "Modelagem relacional e RLS", en: "Relational modeling & RLS" } },
    { name: "MySQL", desc: { pt: "Persistência relacional", en: "Relational persistence" } },
    { name: "MongoDB", desc: { pt: "Documentos flexíveis", en: "Flexible documents" } },
    { name: "SQL", desc: { pt: "Consultas e RPCs", en: "Queries & RPCs" } },
  ],
  testing: [
    { name: "Vitest", desc: { pt: "Testes unitários e jsdom", en: "Unit & jsdom tests" } },
    { name: "Playwright", desc: { pt: "Testes E2E no navegador", en: "Browser E2E tests" } },
    { name: "Jest", desc: { pt: "Testes automatizados JS/TS", en: "JS/TS test suites" } },
    { name: "Lighthouse", desc: { pt: "Performance e acessibilidade", en: "Performance & a11y" } },
  ],
  dev: [
    { name: "GitHub", desc: { pt: "CI/CD, Releases e Actions", en: "CI/CD, Releases & Actions" } },
    { name: "Figma", desc: { pt: "Protótipos e handoff de UI", en: "Prototypes & UI handoff" } },
    { name: "Cloudflare", desc: { pt: "Pages e entrega web", en: "Pages & web delivery" } },
    { name: "Docker", desc: { pt: "Ambientes isolados", en: "Isolated environments" } },
  ],
  ai: [
    { name: "OpenAI API", desc: { pt: "Integrações com LLMs", en: "LLM integrations" } },
    { name: "n8n", desc: { pt: "Automação de fluxos", en: "Workflow automation" } },
    { name: "Prompt Engineering", desc: { pt: "Fluxos estruturados", en: "Structured workflows" } },
    { name: "LLM Tooling", desc: { pt: "Ferramentas assistidas por IA", en: "AI-assisted tooling" } },
  ],
};

export const TECH_CATEGORIES: Record<SkillCategory, { color: string; names: string[] }> = {
  language: {
    color: "--skill-language",
    names: ["javascript", "js", "typescript", "ts", "python", "java", "c", "c++", "c#", "go", "golang", "rust", "php", "kotlin", "swift", "csv"],
  },
  frontend: {
    color: "--skill-frontend",
    names: ["html", "html5", "css", "css3", "react", "react.js", "next.js", "vue", "angular", "svelte", "astro", "tailwind", "tailwind css", "bootstrap", "responsive", "front-end", "shiki", "swiper"],
  },
  backend: {
    color: "--skill-backend",
    names: ["node.js", "nodejs", "express", "nestjs", "fastapi", "fastify", "spring boot", "django", "flask", "laravel", "rest api", "authentication", "autenticação", "electron", "desktop"],
  },
  database: {
    color: "--skill-database",
    names: ["postgresql", "postgres", "mysql", "sqlite", "mongodb", "redis", "mariadb", "supabase", "sql", "design system"],
  },
  dev: {
    color: "--skill-dev",
    names: ["git", "github", "docker", "kubernetes", "vite", "webpack", "figma", "vs code", "cloudflare", "vercel", "npm", "pnpm", "ui design", "ui / ux", "full stack"],
  },
  testing: {
    color: "--skill-testing",
    names: ["jest", "vitest", "playwright", "cypress", "testing library", "lighthouse", "accessibility", "acessibilidade", "i18n", "qa"],
  },
  ai: {
    color: "--skill-ai",
    names: ["openai api", "anthropic api", "langchain", "llamaindex", "prompt engineering", "llm tooling", "ai assistants", "n8n", "concept", "web app"],
  },
};

export const TECH_LOOKUP = new Map<string, SkillCategory>(
  Object.entries(TECH_CATEGORIES).flatMap(([family, config]) =>
    config.names.map((name): [string, SkillCategory] => [name, family as SkillCategory]),
  ),
);

export function techFamily(value: string): SkillCategory | "other" {
  return TECH_LOOKUP.get(value.trim().toLocaleLowerCase("en-US").replace(/\s+/g, " ")) ?? "other";
}

/** Resolves relative public asset paths cleanly across local dev (/) and GitHub Pages subpaths (/Portfolio/). */
export function resolveAssetUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;
  return `${import.meta.env.BASE_URL}${trimmed.replace(/^\//, "")}`;
}
