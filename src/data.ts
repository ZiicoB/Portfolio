// Centralized editable portfolio content (migrated from original JavaScript).
// Skill levels are illustrative and MUST be verified before publishing.
export type Locale = "pt" | "en" | "fr" | "es";
export type BaseLocale = "pt" | "en";
export type Theme = "night" | "mist" | "light";
export type Panel = "projects" | "experience" | "skills";
export type ProjectKind = "company" | "personal";
export type ProjectViewMode = "list" | "card";
export type SkillCategory = "language" | "frontend" | "backend" | "database" | "dev" | "testing" | "ai";
export type Localized = Record<BaseLocale, string> & Partial<Record<Locale, string>>;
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
export interface ProjectSummary {
  slug: string;
  indexLabel: string;
  title: Localized;
  subtitle: Localized;
  description: Localized;
  tags: string[];
  projectColor: string;
  image: string | null;
  live: string;
  repo: string;
}

interface ProjectCase extends ProjectSummary {
  qualifier: Localized;
  role: Localized;
  platform: Localized;
  statusKind: CaseStatusKind;
  statusLabel: Localized;
  highlightValue: string;
  highlightText: Localized;
  problemLine: Localized;
  focusPills: string[];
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
export type PortfolioProject = ProjectCase | ProjectSummary;
export interface ExperienceEntry {
  date: Localized;
  title: Localized;
  role: Localized;
  description: Localized;
  points: Record<BaseLocale, string[]> & Partial<Record<Locale, string[]>>;
  tech: string[];
}
export interface SkillEntry {
  name: string;
  desc: Localized;
  level: number;
}
export const THEMES: Theme[] = ["mist", "night", "light"];
export const PROFILE: {
  github: string;
  linkedin: string;
  email: string;
  resume: string;
  photo: string;
  web3formsKey: string;
  hcaptchaSitekey: string;
} = {
  github: "",
  linkedin: "",
  email: "",
  resume: "", // local path or HTTPS link to actual CV PDF (leave empty until provided)
  photo: "", // local path or HTTPS link to your profile photo
  web3formsKey: "b147b665-c8c2-4c81-a8d5-45376365bded",
  hcaptchaSitekey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2",
};

export const TRANSLATIONS = {
  pt: {
    navHome: "Casa",
    navAbout: "Sobre",
    navPortfolio: "Portfólio",
    navContact: "Contato",
    backTop: "Voltar ao topo",
    heroStatus: "Disponível para novos projetos",
    heroRole: "Desenvolvedor full stack",
    heroSummary: "Crio interfaces e APIs em TypeScript. Exploro automação e inteligência artificial nos meus projetos.",
    projectSingular: "projeto",
    projectPlural: "projetos",
    heroPrimary: "Ver meu portfólio",
    heroSecondary: "Entrar em contato",
    aboutHeading: "Sobre mim",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutText: "Sou desenvolvedor de software Full Stack com foco em Back-end. Transformo ideias e necessidades em soluções tecnológicas, desde o planejamento e a arquitetura de sistemas até o desenvolvimento de APIs, interfaces, bancos de dados e integração de serviços.\n\nTenho interesse em automação, inteligência artificial, infraestrutura e segurança de software, buscando construir aplicações eficientes, escaláveis e de fácil manutenção.\n\nDesenvolvo projetos independentes, como o TottemCamp, Morse Editor, Morse Chat-Web, Morse Forum e Camp-Auditor, nos quais aplico meus conhecimentos, exploro novas tecnologias e enfrento diferentes desafios de desenvolvimento.\n\nSou autodidata, criativo e organizado, com raciocínio lógico e interesse constante em compreender o funcionamento das tecnologias e encontrar soluções para problemas complexos.",
    aboutCta: "Baixe meu currículo",
    aboutCard1Title: "Foco profissional",
    aboutCard1A: "Desenvolvimento full stack",
    aboutCard1ALabel: "Principal",
    aboutCard1B: "APIs e integração de serviços",
    aboutCard1BLabel: "Back-end",
    aboutCard1C: "Busca por oportunidade na área",
    aboutCard1CLabel: "Objetivo",
    aboutCard2Title: "Aprendizado e formação",
    aboutCard2A: "Front-end, back-end e qualidade de software (QA)",
    aboutCard2ALabel: "Interesses",
    aboutCard2B: "Desenvolvimento mobile",
    aboutCard2BLabel: "Quero aprender",
    aboutCard2C: "React, TypeScript e PostgreSQL",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Idiomas e formato",
    aboutCard3A: "Português",
    aboutCard3ALabel: "Nativo",
    aboutCard3B: "Inglês",
    aboutCard3BLabel: "Em evolução",
    aboutCard3C: "Remoto / híbrido / presencial",
    aboutCard3CLabel: "Flexível",
    portfolioHeading: "Portfólio",
    portfolioTabProjects: "Projetos",
    portfolioTabExperience: "Experiências",
    portfolioTabSkills: "Habilidades",
    company: "Empresa",
    personal: "Pessoal",
    emptyCompanyTitle: "Projetos de empresa",
    emptyCompanyText: "Os projetos para empresas estarão disponíveis aqui em breve.",
    projectVisit: "Demonstração",
    projectCode: "GitHub",
    projectDetails: "Detalhes do projeto",
    projectNoImage: "Captura em breve",
    backAllProjects: "Todos os projetos",
    nextProject: "Próximo projeto",
    zoomImage: "Ampliar captura",
    zoomOriginal: "Tamanho original",
    zoomTitle: "Imagem ampliada",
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
    caseDecisionsHeading: "Decisões de design e produto",
    caseScopeHeading: "Escopo atual e próximos passos",
    caseImplementedTitle: "O que já está estruturado",
    caseNextTitle: "Próxima etapa",
    footerRole: "Front-end & UI",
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
    skillCategoryTools: "Ferramentas",
    skillsDisclaimer: "Níveis demonstrativos de 1 a 5.",
    contactHeading: "Contato",
    contactTitle: "Outros canais",
    contactMailLabel: "Prefere e-mail? Entre em contato diretamente em:",
    formName: "Nome",
    formEmail: "E-mail",
    formMessage: "Mensagem",
    formButton: "Enviar mensagem",
    formSending: "Enviando...",
    formSent: "Mensagem enviada com sucesso! Em breve entro em contato.",
    formError: "Não foi possível enviar agora. Tente novamente em instantes.",
    captchaPrompt: "Confirme no hCaptcha abaixo para enviar sua mensagem:",
    captchaRequired: "Complete o hCaptcha para concluir o envio.",
    captchaLoadError: "Não foi possível carregar o hCaptcha. Verifique sua conexão e tente novamente.",
    captchaCancel: "Cancelar",
    formNamePlaceholder: "Seu nome",
    formEmailPlaceholder: "Seu endereço de e-mail",
    formMessagePlaceholder: "Sua mensagem",
    invalidForm: "Preencha nome, e-mail válido e mensagem para continuar.",
    missingLink: "Adicione seus links reais no arquivo app.js para ativar este botão.",
    missingEmail: "Adicione seu e-mail real no arquivo app.js para preparar o envio por e-mail.",
    copiedMessage: "Mensagem copiada. Cole no seu e-mail preferido.",
    skillAreaLabel: "Área",
    skillLevelLabel: "Nível",
    resumeMissing: "Currículo em breve",
    dialogClose: "Fechar",
  },
  fr: {
    navHome: "Accueil",
    navAbout: "À propos",
    navPortfolio: "Portfolio",
    navContact: "Contact",
    backTop: "Retour en haut",
    heroStatus: "Disponible pour de nouveaux projets",
    heroRole: "Développeur full stack",
    heroSummary: "Je développe des interfaces et des API en TypeScript et j’explore l’automatisation et l’IA dans mes projets.",
    projectSingular: "projet",
    projectPlural: "projets",
    heroPrimary: "Voir mon portfolio",
    heroSecondary: "Me contacter",
    aboutHeading: "À propos",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutText: "Je suis développeur logiciel full stack, spécialisé en back-end. Je transforme des idées et des besoins en solutions techniques, de la planification et de l’architecture des systèmes au développement d’API, d’interfaces et de bases de données, ainsi qu’à l’intégration de services.\n\nJe m’intéresse à l’automatisation, à l’intelligence artificielle, à l’infrastructure et à la sécurité logicielle pour construire des applications performantes, évolutives et faciles à maintenir.\n\nJe développe des projets indépendants comme TottemCamp, Morse Editor, Morse Chat-Web, Morse Forum et Camp-Auditor. Ils me permettent de mettre mes connaissances en pratique, d’explorer de nouvelles technologies et de relever des défis variés.\n\nAutodidacte, créatif et organisé, j’aime comprendre le fonctionnement des technologies et m’appuyer sur un raisonnement logique pour résoudre des problèmes complexes.",
    aboutCta: "Télécharger mon CV",
    aboutCard1Title: "Focus professionnel",
    aboutCard1A: "Développement full stack",
    aboutCard1ALabel: "Principal",
    aboutCard1B: "API et intégration de services",
    aboutCard1BLabel: "Back-end",
    aboutCard1C: "Recherche d'opportunités",
    aboutCard1CLabel: "Objectif",
    aboutCard2Title: "Apprentissage & formation",
    aboutCard2A: "Front-end, back-end et qualité logicielle (QA)",
    aboutCard2ALabel: "Intérêts",
    aboutCard2B: "Développement mobile",
    aboutCard2BLabel: "À explorer",
    aboutCard2C: "React, TypeScript et PostgreSQL",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Langues & format",
    aboutCard3A: "Portugais",
    aboutCard3ALabel: "Natif",
    aboutCard3B: "Anglais",
    aboutCard3BLabel: "En progression",
    aboutCard3C: "À distance / hybride / sur site",
    aboutCard3CLabel: "Flexible",
    portfolioHeading: "Portfolio",
    portfolioTabProjects: "Projets",
    portfolioTabExperience: "Expériences",
    portfolioTabSkills: "Compétences",
    company: "Entreprise",
    personal: "Personnel",
    emptyCompanyTitle: "Projets d'entreprise",
    emptyCompanyText: "Les projets réalisés en entreprise seront bientôt disponibles ici.",
    projectVisit: "Démo en direct",
    projectCode: "GitHub",
    projectDetails: "Détails du projet",
    projectNoImage: "Capture bientôt",
    backAllProjects: "Tous les projets",
    nextProject: "Projet suivant",
    zoomImage: "Agrandir la capture",
    zoomOriginal: "Taille réelle",
    zoomTitle: "Image agrandie",
    caseRoleLabel: "Rôle",
    casePlatformLabel: "Plateforme",
    caseStatusLabel: "État",
    caseStackLabel: "Stack",
    caseProblemLabel: "Problème",
    caseDecisionLabel: "Décision",
    caseDeliveryLabel: "Livraison",
    caseWhyLabel: "Pourquoi",
    caseOriginHeading: "Origine et problème",
    caseFlowHeading: "Architecture et flux",
    caseDecisionsHeading: "Décisions de design et produit",
    caseScopeHeading: "Périmètre actuel et suite",
    caseImplementedTitle: "Ce qui est déjà structuré",
    caseNextTitle: "Prochaine étape",
    footerRole: "Front-end & UI",
    viewList: "Liste",
    viewCard: "Cartes",
    chaptersLabel: "Chapitres de la page",
    chapterHome: "Accueil",
    chapterAbout: "À propos",
    chapterPortfolio: "Portfolio",
    chapterContact: "Contact",
    caseChapterOverview: "Aperçu",
    caseChapterOrigin: "Origine",
    caseChapterDecisions: "Décisions",
    caseChapterScope: "Périmètre",
    skillCategoryLanguages: "Langages",
    skillCategoryTools: "Outils",
    skillsDisclaimer: "Niveaux démonstratifs de 1 à 5.",
    contactHeading: "Contact",
    contactTitle: "Autres canaux",
    contactMailLabel: "Vous préférez un e-mail? Écrivez à :",
    formName: "Nom",
    formEmail: "E-mail",
    formMessage: "Message",
    formButton: "Envoyer le message",
    formSending: "Envoi...",
    formSent: "Message envoyé avec succès ! Je vous répondrai bientôt.",
    formError: "Impossible d'envoyer pour le moment. Réessayez dans un instant.",
    captchaPrompt: "Validez le hCaptcha ci-dessous pour envoyer votre message :",
    captchaRequired: "Complétez le hCaptcha pour finaliser l'envoi.",
    captchaLoadError: "Impossible de charger hCaptcha. Vérifiez votre connexion et réessayez.",
    captchaCancel: "Annuler",
    formNamePlaceholder: "Votre nom",
    formEmailPlaceholder: "Votre adresse e-mail",
    formMessagePlaceholder: "Votre message",
    invalidForm: "Veuillez remplir votre nom, un e-mail valide et un message.",
    missingLink: "Lien non configuré.",
    missingEmail: "E-mail non configuré.",
    copiedMessage: "Message copié dans le presse-papiers.",
    skillAreaLabel: "Domaine",
    skillLevelLabel: "Niveau",
    resumeMissing: "CV à venir",
    dialogClose: "Fermer",
  },
  es: {
    navHome: "Inicio",
    navAbout: "Sobre mí",
    navPortfolio: "Portafolio",
    navContact: "Contacto",
    backTop: "Volver arriba",
    heroStatus: "Disponible para nuevos proyectos",
    heroRole: "Desarrollador full stack",
    heroSummary: "Creo interfaces y API con TypeScript. Exploro la automatización y la inteligencia artificial en mis proyectos.",
    projectSingular: "proyecto",
    projectPlural: "proyectos",
    heroPrimary: "Ver mi portafolio",
    heroSecondary: "Ponerse en contacto",
    aboutHeading: "Sobre mí",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutText: "Soy desarrollador de software full stack con énfasis en back-end. Transformo ideas y necesidades en soluciones tecnológicas, desde la planificación y la arquitectura de sistemas hasta el desarrollo de API, interfaces y bases de datos y la integración de servicios.\n\nMe interesan la automatización, la inteligencia artificial, la infraestructura y la seguridad del software. Busco crear aplicaciones eficientes, escalables y fáciles de mantener.\n\nDesarrollo proyectos independientes como TottemCamp, Morse Editor, Morse Chat-Web, Morse Forum y Camp-Auditor, donde aplico mis conocimientos, exploro nuevas tecnologías y afronto distintos retos de desarrollo.\n\nSoy autodidacta, creativo y organizado. Me gusta entender cómo funciona la tecnología y utilizar el razonamiento lógico para resolver problemas complejos.",
    aboutCta: "Descargar mi CV",
    aboutCard1Title: "Enfoque profesional",
    aboutCard1A: "Desarrollo full stack",
    aboutCard1ALabel: "Principal",
    aboutCard1B: "API e integración de servicios",
    aboutCard1BLabel: "Back-end",
    aboutCard1C: "Búsqueda de oportunidades",
    aboutCard1CLabel: "Objetivo",
    aboutCard2Title: "Aprendizaje y formación",
    aboutCard2A: "Front-end, back-end y calidad de software (QA)",
    aboutCard2ALabel: "Intereses",
    aboutCard2B: "Desarrollo móvil",
    aboutCard2BLabel: "Por aprender",
    aboutCard2C: "React, TypeScript y PostgreSQL",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Idiomas y formato",
    aboutCard3A: "Portugués",
    aboutCard3ALabel: "Nativo",
    aboutCard3B: "Inglés",
    aboutCard3BLabel: "En progreso",
    aboutCard3C: "Remoto / híbrido / presencial",
    aboutCard3CLabel: "Flexible",
    portfolioHeading: "Portafolio",
    portfolioTabProjects: "Proyectos",
    portfolioTabExperience: "Experiencia",
    portfolioTabSkills: "Habilidades",
    company: "Empresa",
    personal: "Personal",
    emptyCompanyTitle: "Proyectos de empresa",
    emptyCompanyText: "Los proyectos para empresas estarán disponibles aquí pronto.",
    projectVisit: "Demostración",
    projectCode: "GitHub",
    projectDetails: "Detalles del proyecto",
    projectNoImage: "Captura pronto",
    backAllProjects: "Todos los proyectos",
    nextProject: "Siguiente proyecto",
    zoomImage: "Ampliar captura",
    zoomOriginal: "Tamaño original",
    zoomTitle: "Imagen ampliada",
    caseRoleLabel: "Rol",
    casePlatformLabel: "Plataforma",
    caseStatusLabel: "Estado",
    caseStackLabel: "Stack",
    caseProblemLabel: "Problema",
    caseDecisionLabel: "Decisión",
    caseDeliveryLabel: "Entrega",
    caseWhyLabel: "Por qué",
    caseOriginHeading: "Origen y problema",
    caseFlowHeading: "Arquitectura y flujo",
    caseDecisionsHeading: "Decisiones de diseño y producto",
    caseScopeHeading: "Alcance actual y próximos pasos",
    caseImplementedTitle: "Lo que ya está estructurado",
    caseNextTitle: "Siguiente etapa",
    footerRole: "Front-end & UI",
    viewList: "Lista",
    viewCard: "Tarjetas",
    chaptersLabel: "Capítulos de la página",
    chapterHome: "Inicio",
    chapterAbout: "Sobre mí",
    chapterPortfolio: "Portafolio",
    chapterContact: "Contacto",
    caseChapterOverview: "Resumen",
    caseChapterOrigin: "Origen",
    caseChapterDecisions: "Decisiones",
    caseChapterScope: "Alcance",
    skillCategoryLanguages: "Lenguajes",
    skillCategoryTools: "Herramientas",
    skillsDisclaimer: "Niveles demostrativos de 1 a 5.",
    contactHeading: "Contacto",
    contactTitle: "Otros canales",
    contactMailLabel: "Prefieres correo? Contáctame en:",
    formName: "Nombre",
    formEmail: "Correo electrónico",
    formMessage: "Mensaje",
    formButton: "Enviar mensaje",
    formSending: "Enviando...",
    formSent: "¡Mensaje enviado con éxito! Pronto te responderé.",
    formError: "No se pudo enviar ahora. Inténtalo de nuevo en un momento.",
    captchaPrompt: "Confirma en hCaptcha abajo para enviar tu mensaje:",
    captchaRequired: "Completa el hCaptcha para finalizar el envío.",
    captchaLoadError: "No se pudo cargar hCaptcha. Revisa tu conexión e inténtalo de nuevo.",
    captchaCancel: "Cancelar",
    formNamePlaceholder: "Tu nombre",
    formEmailPlaceholder: "Tu dirección de correo",
    formMessagePlaceholder: "Tu mensaje",
    invalidForm: "Complete su nombre, un correo válido y un mensaje.",
    missingLink: "Enlace no configurado.",
    missingEmail: "Correo no configurado.",
    copiedMessage: "Mensaje copiado al portapapeles.",
    skillAreaLabel: "Área",
    skillLevelLabel: "Nivel",
    resumeMissing: "CV próximamente",
    dialogClose: "Cerrar",
  },
  en: {
    navHome: "Home",
    navAbout: "About",
    navPortfolio: "Portfolio",
    navContact: "Contact",
    backTop: "Back to top",
    heroStatus: "Available for new projects",
    heroRole: "Full-stack developer",
    heroSummary: "I build interfaces and APIs in TypeScript and explore automation and AI in my projects.",
    projectSingular: "project",
    projectPlural: "projects",
    heroPrimary: "See my portfolio",
    heroSecondary: "Get in touch",
    aboutHeading: "About me",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutText: "I’m a full-stack software developer with a focus on back-end development. I turn ideas and requirements into working software, from planning and system architecture to building APIs, interfaces and databases and integrating services.\n\nI’m interested in automation, artificial intelligence, infrastructure and software security. I aim to build applications that run efficiently, scale and stay easy to maintain.\n\nI develop independent projects including TottemCamp, Morse Editor, Morse Chat-Web, Morse Forum and Camp-Auditor. They give me a place to apply what I know, explore new technologies and tackle different development challenges.\n\nI’m self-taught, creative and organized. I enjoy understanding how technology works and using logical reasoning to solve complex problems.",
    aboutCta: "Download my resume",
    aboutCard1Title: "Professional focus",
    aboutCard1A: "Full-stack development",
    aboutCard1ALabel: "Main",
    aboutCard1B: "APIs and service integration",
    aboutCard1BLabel: "Back-end",
    aboutCard1C: "Looking for opportunities in the field",
    aboutCard1CLabel: "Goal",
    aboutCard2Title: "Learning and background",
    aboutCard2A: "Front-end, back-end and software quality (QA)",
    aboutCard2ALabel: "Interests",
    aboutCard2B: "Mobile development",
    aboutCard2BLabel: "Up next",
    aboutCard2C: "React, TypeScript and PostgreSQL",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Languages and format",
    aboutCard3A: "Portuguese",
    aboutCard3ALabel: "Native",
    aboutCard3B: "English",
    aboutCard3BLabel: "Learning",
    aboutCard3C: "Remote / hybrid / on-site",
    aboutCard3CLabel: "Flexible",
    portfolioHeading: "Portfolio",
    portfolioTabProjects: "Projects",
    portfolioTabExperience: "Experience",
    portfolioTabSkills: "Skills",
    company: "Company",
    personal: "Personal",
    emptyCompanyTitle: "Company projects",
    emptyCompanyText: "Company projects will appear here soon.",
    projectVisit: "Live demo",
    projectCode: "GitHub",
    projectDetails: "Project details",
    projectNoImage: "Screenshot coming soon",
    backAllProjects: "All projects",
    nextProject: "Next project",
    zoomImage: "Zoom screenshot",
    zoomOriginal: "Original size",
    zoomTitle: "Zoomed screenshot",
    caseRoleLabel: "Role",
    casePlatformLabel: "Platform",
    caseStatusLabel: "Status",
    caseStackLabel: "Stack",
    caseProblemLabel: "Problem",
    caseDecisionLabel: "Decision",
    caseDeliveryLabel: "Delivery",
    caseWhyLabel: "Why",
    caseOriginHeading: "Origin and problem",
    caseFlowHeading: "Architecture & flow",
    caseDecisionsHeading: "Design & product decisions",
    caseScopeHeading: "Current scope & next phase",
    caseImplementedTitle: "What is already structured",
    caseNextTitle: "Next step",
    footerRole: "Front-end & UI",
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
    skillCategoryTools: "Tools",
    skillsDisclaimer: "Sample 1–5 ratings.",
    contactHeading: "Contact",
    contactTitle: "Other channels",
    contactMailLabel: "Prefer email? Reach me directly at:",
    formName: "Name",
    formEmail: "E-mail",
    formMessage: "Message",
    formButton: "Send message",
    formSending: "Sending...",
    formSent: "Message sent successfully! I will get back to you soon.",
    formError: "Could not send right now. Please try again in a moment.",
    captchaPrompt: "Complete the hCaptcha below to send your message:",
    captchaRequired: "Please complete the hCaptcha verification to send.",
    captchaLoadError: "Could not load hCaptcha. Check your connection and try again.",
    captchaCancel: "Cancel",
    formNamePlaceholder: "Your name",
    formEmailPlaceholder: "Your e-mail address",
    formMessagePlaceholder: "Your message",
    invalidForm: "Fill in your name, a valid e-mail and a message.",
    missingLink: "Add your real profile links in app.js to activate this button.",
    missingEmail: "Add your real e-mail in app.js to prepare mail sending.",
    copiedMessage: "Message copied. Paste it into your preferred e-mail app.",
    skillAreaLabel: "Area",
    skillLevelLabel: "Level",
    resumeMissing: "Résumé coming soon",
    dialogClose: "Close",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.pt;

const featuredCase: ProjectCase = {
  slug: "tottemcamp",
  indexLabel: "02",
  title: { pt: "TottemCamp", en: "TottemCamp" },
  subtitle: { pt: "Plataforma de comunidades", en: "Community platform" },
  qualifier: {
    pt: "Projeto autoral · plataforma em desenvolvimento",
    en: "Personal project · platform in progress",
  },
  description: {
    pt: "Plataforma para comunidades organizarem conversas e preservarem o histórico das discussões.",
    en: "A platform for communities to organize conversations and preserve the history of their discussions.",
  },
  highlightValue: "04",
  highlightText: {
    pt: "Espaços integrados na mesma interface: servidores, fóruns, chat em tempo real e perfis de membros.",
    en: "Integrated spaces inside one interface: servers, forums, real-time chat, and member profiles.",
  },
  problemLine: {
    pt: "Unificar conversas rápidas e discussões em fórum sem sobrecarregar a navegação entre comunidades.",
    en: "Unify fast chat and structured forum threads without cluttering navigation across communities.",
  },
  role: { pt: "Desenvolvimento full stack", en: "Full-stack development" },
  platform: { pt: "Web App (React + TypeScript)", en: "Web App (React + TypeScript)" },
  statusKind: "partial",
  statusLabel: { pt: "Em desenvolvimento", en: "In progress" },
  tags: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
  focusPills: ["ARQUITETURA DE UI", "NAVEGAÇÃO", "FÓRUNS & CHAT", "DESIGN SYSTEM"],
  projectColor: "#7A52FF",
  image: null,
  live: "",
  repo: "",
  spine: {
    problem: {
      pt: "Comunidades que misturam chat instantâneo e tópicos longos costumam perder contexto quando o usuário alterna entre servidores.",
      en: "Communities mixing instant chat and long-form topics often lose context when switching between servers.",
    },
    decision: {
      pt: "Estruturar colunas claras separando a lista de comunidades, o fluxo de canais/fóruns e a área de leitura ativa.",
      en: "Structure clear columns separating the server rail, channel/forum navigation, and the active reading area.",
    },
    delivery: {
      pt: "Protótipo funcional de telas, hierarquia visual roxa de alto contraste e componentes reutilizáveis em React e TypeScript.",
      en: "Functional UI layouts, high-contrast purple visual hierarchy, and reusable React + TypeScript components.",
    },
  },
  origin: {
    pt: "O TottemCamp nasceu da vontade de explorar como uma plataforma de comunidades pode equilibrar conversas rápidas em tempo real com fóruns organizados por assunto, mantendo a leitura limpa mesmo quando o servidor cresce.",
    en: "TottemCamp started from exploring how a community platform can balance fast real-time conversations with topic-organized forums while keeping reading clean as a server grows.",
  },
  flowSteps: [
    { step: "01", title: { pt: "Servidores", en: "Servers" }, detail: { pt: "Comunidades isoladas com identidade e cargos próprios.", en: "Isolated communities with dedicated identity and roles." } },
    { step: "02", title: { pt: "Canais & Fóruns", en: "Channels & Forums" }, detail: { pt: "Separação clara entre chat em tempo real e tópicos longos.", en: "Clear separation between real-time chat and long threads." } },
    { step: "03", title: { pt: "Threads & Perfis", en: "Threads & Profiles" }, detail: { pt: "Contexto preservado sem perder o ponto de leitura.", en: "Preserved reading context without losing where you were." } },
  ],
  decisions: [
    {
      status: "implemented",
      statusLabel: { pt: "Definido na UI", en: "Defined in UI" },
      title: {
        pt: "Navegação preservada entre servidores e canais",
        en: "Preserved navigation across servers and channels",
      },
      problem: {
        pt: "Trocar de comunidade ou abrir uma thread não pode fazer o usuário perder onde estava no servidor.",
        en: "Switching communities or opening a thread should not make the user lose track of their server context.",
      },
      decision: {
        pt: "Manter a barra lateral de servidores e o canal ativo sempre visíveis com indicação clara do contexto selecionado.",
        en: "Keep the server rail and active channel persistently visible with clear active-state indicators.",
      },
      why: {
        pt: "Reduz cliques repetidos de ida e volta e torna a troca entre fóruns e chat previsível.",
        en: "Reduces back-and-forth clicks and makes switching between forums and chat predictable.",
      },
    },
    {
      status: "partial",
      statusLabel: { pt: "Em evolução", en: "In progress" },
      title: {
        pt: "Separação visual entre chat e fórum",
        en: "Visual separation between chat and forum",
      },
      problem: {
        pt: "Mensagens curtas e tópicos com respostas longas exigem densidades de leitura diferentes.",
        en: "Short messages and long-form discussion threads require different reading densities.",
      },
      decision: {
        pt: "Aplicar cartões de tópico com resumo e contagem de respostas no fórum, mantendo o chat compacto e linear.",
        en: "Use topic cards with summaries and reply counts in forums while keeping chat compact and linear.",
      },
      why: {
        pt: "Permite escanear discussões antigas rapidamente sem misturar assuntos no mesmo fluxo.",
        en: "Makes scanning past discussions fast without mixing topics inside the same stream.",
      },
    },
  ],
  scope: {
    implemented: [
      { pt: "Estrutura visual de servidores, canais, fóruns e perfis", en: "Visual layout for servers, channels, forums, and profiles" },
      { pt: "Tokens de contraste e estados interativos em roxo", en: "Contrast tokens and interactive purple states" },
    ],
    next: [
      { pt: "Persistência em tempo real e testes de fluxos completos", en: "Real-time persistence and end-to-end flow testing" },
      { pt: "Publicação de demonstração interativa e repositório", en: "Publishing interactive demo and repository" },
    ],
  },
};

export const PREVIOUS_CASES: ProjectCase[] = [
    {
      slug: "portfolio-profissional",
      indexLabel: "02",
      title: { pt: "Portfólio profissional", en: "Professional portfolio" },
      subtitle: { pt: "Site pessoal para recrutamento", en: "Personal site for job applications" },
      qualifier: {
        pt: "Projeto pessoal · arquitetura editorial em produção",
        en: "Personal project · editorial architecture in production",
      },
      description: {
        pt: "Portfólio multilíngue com alternância de temas, filtros de conteúdo, roadmap de experiências e sistema de habilidades organizado por áreas.",
        en: "Multilingual portfolio with theme switching, content filters, experience roadmap and area-based skills system.",
      },
      highlightValue: "03",
      highlightText: {
        pt: "Temas integrados (Night, Light e Graphite) com suporte completo a 4 idiomas e navegação por estudos de caso.",
        en: "Integrated themes (Night, Light, and Graphite) with 4-language support and case-study navigation.",
      },
      problemLine: {
        pt: "Apresentar projetos, trajetória e nível técnico de forma clara e rápida para recrutadores.",
        en: "Present projects, background, and technical stack clearly and quickly for recruiters.",
      },
      role: { pt: "Design & Desenvolvimento Front-end", en: "Design & Front-end Development" },
      platform: { pt: "Web (React 19 + TypeScript + Vite)", en: "Web (React 19 + TypeScript + Vite)" },
      statusKind: "implemented",
      statusLabel: { pt: "Implementado", en: "Implemented" },
      tags: ["React", "TypeScript", "HTML", "CSS", "Vite", "i18n"],
      focusPills: ["MULTI-TEMA", "I18N (4 IDIOMAS)", "ACESSIBILIDADE", "CASE STUDIES"],
      projectColor: "#7950D9",
      image: "assets/portfolio-preview.webp",
      live: "",
      repo: "",
      spine: {
        problem: {
          pt: "Portfólios genéricos costumam esconder o raciocínio por trás dos projetos e dificultar a leitura rápida por quem recruta.",
          en: "Generic portfolios often hide the reasoning behind projects and slow down quick scanning by recruiters.",
        },
        decision: {
          pt: "Combinar paleta roxa plana sem ruído visual com cards editoriais amplos e páginas de detalhes dedicadas.",
          en: "Combine a flat, noise-free purple palette with large editorial showcase cards and dedicated detail pages.",
        },
        delivery: {
          pt: "Aplicação rápida em React + Vite com troca instantânea de tema, i18n em PT/EN/FR/ES e lightbox nativo.",
          en: "Fast React + Vite application with instant theme switching, PT/EN/FR/ES i18n, and native lightbox.",
        },
      },
      origin: {
        pt: "Este portfólio foi construído para ir além de uma vitrine estática: cada projeto ganhou espaço editorial para explicar problema, decisões de interface e estado real de implementação, mantendo a identidade roxa consistente nos modos escuro, claro e grafite.",
        en: "This portfolio was built to go beyond a static gallery: each project has dedicated editorial space to explain the problem, UI decisions, and implementation status while preserving a consistent purple identity across Night, Light, and Graphite themes.",
      },
      flowSteps: [
        { step: "01", title: { pt: "Tokens & Temas", en: "Tokens & Themes" }, detail: { pt: "Paleta roxa calibrada para Night, Light e Graphite.", en: "Purple palette calibrated for Night, Light, and Graphite." } },
        { step: "02", title: { pt: "Vitrine Flexível", en: "Flexible Showcase" }, detail: { pt: "Alternância imediata entre modo Lista editorial e modo Cards.", en: "Instant switching between editorial List mode and Card grid." } },
        { step: "03", title: { pt: "Páginas de Case", en: "Case Pages" }, detail: { pt: "Leitura aprofundada por projeto com zoom nativo em <dialog>.", en: "Deep-dive pages per project with native <dialog> zoom." } },
      ],
      decisions: [
        {
          status: "implemented",
          statusLabel: { pt: "Implementado", en: "Implemented" },
          title: {
            pt: "Cards editoriais alternados com leitura direta",
            en: "Alternating editorial showcase cards",
          },
          problem: {
            pt: "Grades pequenas apertam descrições e reduzem o destaque visual das interfaces criadas.",
            en: "Small card grids cram descriptions and shrink visual previews of the interfaces built.",
          },
          decision: {
            pt: "Dedicar faixas horizontais amplas para cada projeto, alternando a posição da área visual entre esquerda e direita.",
            en: "Dedicate wide horizontal bands to each project, alternating the visual showcase between left and right.",
          },
          why: {
            pt: "Cria ritmo de leitura na rolagem e valoriza as capturas de interface sem poluir a tela.",
            en: "Creates visual rhythm while scrolling and showcases UI previews without clutter.",
          },
        },
        {
          status: "implemented",
          statusLabel: { pt: "Implementado", en: "Implemented" },
          title: {
            pt: "Páginas de detalhes + Lightbox nativo acessível",
            en: "Detail pages + accessible native Lightbox",
          },
          problem: {
            pt: "Colocar toda a explicação técnica na página inicial deixaria o portfólio longo demais.",
            en: "Putting full technical explanations on the home page would make scrolling overwhelming.",
          },
          decision: {
            pt: "Separar cada projeto em uma rota própria de estudo de caso com inspeção de imagem em <dialog> nativo.",
            en: "Separate each project into its own case study route with native <dialog> image zoom inspection.",
          },
          why: {
            pt: "Mantém a página principal objetiva e oferece profundidade para quem quiser avaliar decisões técnicas.",
            en: "Keeps the home page concise while giving depth to reviewers evaluating technical choices.",
          },
        },
      ],
      scope: {
        implemented: [
          { pt: "3 temas persistentes (Night, Light, Graphite) e 4 idiomas", en: "3 persistent themes (Night, Light, Graphite) and 4 languages" },
          { pt: "Páginas individuais de projeto com Lightbox <dialog>", en: "Individual project pages with <dialog> Lightbox" },
        ],
        next: [
          { pt: "Publicação de capturas reais de todos os projetos", en: "Publishing real screenshots for every project" },
          { pt: "Conexão de links ao vivo e repositórios públicos", en: "Connecting live demos and public repositories" },
        ],
      },
    },
    {
      slug: "battery-monitor",
      indexLabel: "03",
      title: { pt: "Battery Monitor", en: "Battery Monitor" },
      subtitle: { pt: "Conceito de aplicativo desktop", en: "Desktop application concept" },
      qualifier: {
        pt: "Conceito de produto · interface utilitária desktop",
        en: "Product concept · desktop utility interface",
      },
      description: {
        pt: "Conceito visual para monitorar bateria de periféricos conectados ao computador, com indicadores claros e leitura rápida.",
        en: "Visual concept to monitor battery levels of peripherals connected to the computer, with clear indicators and quick reading.",
      },
      highlightValue: "1s",
      highlightText: {
        pt: "Leitura instantânea do estado de carga de mouse, teclado e headset sem abrir softwares pesados de cada fabricante.",
        en: "Instant battery readout for mouse, keyboard, and headset without opening heavy vendor suites.",
      },
      problemLine: {
        pt: "Checar a carga de vários periféricos sem depender de aplicativos separados e lentos.",
        en: "Check battery levels across multiple peripherals without relying on separate heavy vendor apps.",
      },
      role: { pt: "Product & UI Design", en: "Product & UI Design" },
      platform: { pt: "Desktop Utility (Concept)", en: "Desktop Utility (Concept)" },
      statusKind: "concept",
      statusLabel: { pt: "Conceito de UI", en: "UI Concept" },
      tags: ["UI Design", "Figma", "Desktop", "Concept"],
      focusPills: ["MICRO-INTERFACE", "LEITURA RÁPIDA", "ALERTAS VISUAIS", "SYSTEM TRAY"],
      projectColor: "#9B684A",
      image: null,
      live: "",
      repo: "",
      spine: {
        problem: {
          pt: "Cada periférico sem fio exige um software diferente apenas para conferir a porcentagem restante de bateria.",
          en: "Each wireless peripheral often requires its own bloated app just to check remaining battery percentage.",
        },
        decision: {
          pt: "Projetar um painel compacto na bandeja do sistema com barras limpas, status de carregamento e alerta discreto.",
          en: "Design a compact system-tray popover with clean meters, charging status, and discreet low-battery alerts.",
        },
        delivery: {
          pt: "Estudo visual de estados críticos, ícones de dispositivos e hierarquia numérica de alta legibilidade.",
          en: "Visual study of critical states, device iconography, and high-legibility numeric hierarchy.",
        },
      },
      origin: {
        pt: "Usar mouse, teclado e fone sem fio de marcas diferentes costuma obrigar o usuário a manter três utilitários em segundo plano. O Battery Monitor nasceu como um exercício de interface minimalista focado em uma única tarefa: mostrar quanto tempo de carga resta em cada dispositivo.",
        en: "Using wireless mice, keyboards, and headsets from different brands often forces users to keep three background utilities running. Battery Monitor started as a minimalist UI exercise focused on one job: showing remaining charge per device at a glance.",
      },
      flowSteps: [
        { step: "01", title: { pt: "Descoberta", en: "Discovery" }, detail: { pt: "Leitura unificada de periféricos via 2.4 GHz e Bluetooth.", en: "Unified peripheral readout over 2.4 GHz and Bluetooth." } },
        { step: "02", title: { pt: "Priorização", en: "Prioritization" }, detail: { pt: "Dispositivos abaixo de 20% sobem para o topo do popover.", en: "Devices under 20% automatically pin to the top." } },
        { step: "03", title: { pt: "System Tray HUD", en: "System Tray HUD" }, detail: { pt: "Consulta em menos de 1 segundo sem abrir janelas pesadas.", en: "Check charge in under 1 second without heavy windows." } },
      ],
      decisions: [
        {
          status: "concept",
          statusLabel: { pt: "Conceito", en: "Concept" },
          title: {
            pt: "Hierarquia por urgência de recarga",
            en: "Hierarchy by charging urgency",
          },
          problem: {
            pt: "Quando todos os indicadores parecem iguais, um periférico prestes a desligar passa despercebido.",
            en: "When every meter looks identical, a device about to run out of power goes unnoticed.",
          },
          decision: {
            pt: "Ordenar automaticamente dispositivos críticos no topo e destacar níveis abaixo de 20% com contraste imediato.",
            en: "Automatically pin low-battery devices to the top and highlight levels below 20% with high-contrast cues.",
          },
          why: {
            pt: "Garante que o usuário perceba o que precisa ir para o cabo em menos de um segundo.",
            en: "Ensures users notice which device needs charging in under a second.",
          },
        },
        {
          status: "concept",
          statusLabel: { pt: "Conceito", en: "Concept" },
          title: {
            pt: "Janela compacta orientada à bandeja do sistema",
            en: "Compact tray-anchored popover",
          },
          problem: {
            pt: "Janelas grandes interrompem o fluxo de trabalho apenas para checar uma porcentagem.",
            en: "Full-sized windows interrupt workflow just to check a battery percentage.",
          },
          decision: {
            pt: "Limitar a interface a um popover enxuto com status, conexão (2.4 GHz / Bluetooth) e tempo estimado.",
            en: "Keep the interface to a focused popover showing status, connection mode (2.4 GHz / Bluetooth), and estimate.",
          },
          why: {
            pt: "Mantém o utilitário leve visualmente e coerente com o sistema operacional.",
            en: "Keeps the utility lightweight and visually native to the desktop environment.",
          },
        },
      ],
      scope: {
        implemented: [
          { pt: "Exploração visual de cards de dispositivos e estados de alerta", en: "Visual exploration of device cards and alert states" },
          { pt: "Definição de tokens para leitura rápida em modo escuro", en: "Token definition for fast reading in dark mode" },
        ],
        next: [
          { pt: "Protótipo desktop em Electron ou Tauri lendo dispositivos HID", en: "Desktop prototype in Electron or Tauri reading HID devices" },
          { pt: "Testes de contraste e notificações nativas", en: "Contrast testing and native notifications" },
        ],
      },
    },
];

export const PROJECTS: Record<ProjectKind, PortfolioProject[]> = {
  company: [],
  personal: [
    {
      slug: "morse-editor",
      indexLabel: "01",
      title: { pt: "Morse Editor", en: "Morse Editor" },
      subtitle: { pt: "Editor de documentos", en: "Document editor", fr: "Éditeur de documents", es: "Editor de documentos" },
      description: { pt: "Editor de texto offline para Windows com suporte a documentos do Office e leitura de PDF.", en: "An offline Windows editor for Office documents and PDF reading.", fr: "Éditeur hors ligne pour Windows, compatible avec les documents Office et la lecture de PDF.", es: "Editor sin conexión para Windows con soporte para documentos de Office y lectura de PDF." },
      tags: ["Electron", "JavaScript"],
      projectColor: "#50479A",
      image: null, live: "",
      repo: "https://github.com/ZiicoB/Morse-Editor-App",
    },
    featuredCase,
    {
      slug: "morse-chat-web",
      indexLabel: "03",
      title: { pt: "Morse Chat-Web", en: "Morse Chat-Web" },
      subtitle: { pt: "Editor de mensagens", en: "Message composer", fr: "Éditeur de messages", es: "Editor de mensajes" },
      description: { pt: "Compositor de mensagens do TottemCamp com menções, anexos e blocos de código.", en: "TottemCamp’s chat composer supports mentions, attachments and code blocks.", fr: "Éditeur de messages pour TottemCamp avec mentions, pièces jointes et blocs de code.", es: "Editor de mensajes de TottemCamp con menciones, archivos adjuntos y bloques de código." },
      tags: ["TypeScript", "Shiki", "React"],
      projectColor: "#146168",
      image: null, live: "",
      repo: "https://github.com/ZiicoB/Morse_Chat-web",
    },
    {
      slug: "morse-forum",
      indexLabel: "04",
      title: { pt: "Morse Forum", en: "Morse Forum" },
      subtitle: { pt: "Editor de publicações", en: "Forum post editor", fr: "Éditeur de publications", es: "Editor de publicaciones" },
      description: { pt: "Biblioteca para escrever publicações no fórum do TottemCamp com tabelas, imagens e trechos de código.", en: "A library for writing TottemCamp forum posts with tables, images and code snippets.", fr: "Bibliothèque pour rédiger des publications du forum TottemCamp avec tableaux, images et extraits de code.", es: "Biblioteca para redactar publicaciones en el foro de TottemCamp con tablas, imágenes y fragmentos de código." },
      tags: ["TypeScript", "Shiki"],
      projectColor: "#254F82",
      image: null, live: "",
      repo: "https://github.com/ZiicoB/MorseJs_Forum",
    },
    {
      slug: "camp-auditor",
      indexLabel: "05",
      title: { pt: "Camp_Auditor.Nv3", en: "Camp_Auditor.Nv3" },
      subtitle: { pt: "Auditoria de projetos", en: "Project auditing", fr: "Audit de projets", es: "Auditoría de proyectos" },
      description: {
        pt: "Uma skill de auditoria que revisa código, interfaces, textos, planilhas, processos e instruções escritas para identificar riscos de segurança e outros possíveis problemas no projeto. Você escolhe entre dois modos: só avaliar ou avaliar e corrigir.",
        en: "An auditing skill that reviews code, interfaces, text, spreadsheets, processes and written instructions to identify security risks and other potential project issues. Choose between two modes: review only or review and fix.",
        fr: "Une skill d’audit qui examine le code, les interfaces, les textes, les feuilles de calcul, les processus et les consignes écrites pour repérer les risques de sécurité et d’autres problèmes éventuels dans un projet. Deux modes au choix : évaluer uniquement ou évaluer et corriger.",
        es: "Una skill de auditoría que revisa código, interfaces, textos, hojas de cálculo, procesos e instrucciones escritas para detectar riesgos de seguridad y otros posibles problemas del proyecto. Puedes elegir entre dos modos: solo evaluar o evaluar y corregir.",
      },
      tags: ["QA"],
      projectColor: "#485D38",
      image: null, live: "",
      repo: "",
    },
    {
      slug: "site-filmes",
      indexLabel: "06",
      title: { pt: "Filmes+", en: "Filmes+" },
      subtitle: { pt: "Página de streaming", en: "Streaming landing page", fr: "Page de streaming", es: "Página de streaming" },
      description: { pt: "Página inicial responsiva de um serviço fictício de filmes e séries, adaptada para desktop, tablet e celular.", en: "A responsive landing page for a fictional streaming service, built for desktop, tablet and mobile.", fr: "Page d’accueil d’un service fictif de streaming, adaptée aux ordinateurs, tablettes et mobiles.", es: "Página de inicio de un servicio ficticio de streaming, adaptada a ordenadores, tabletas y móviles." },
      tags: ["HTML", "CSS", "JavaScript"],
      projectColor: "#773650",
      image: null, live: "",
      repo: "https://github.com/ZiicoB/Site_Filmes",
    },
    {
      slug: "mundo-rpg",
      indexLabel: "07",
      title: { pt: "Mundo RPG", en: "Mundo RPG" },
      subtitle: { pt: "Recursos de RPG", en: "RPG resources", fr: "Ressources de JDR", es: "Recursos de rol" },
      description: { pt: "Site mobile-first para explorar mapas, itens e criaturas de RPG, com carrosséis por categoria.", en: "A mobile-first site for browsing RPG maps, items and creatures in category carousels.", fr: "Site pensé pour mobile pour explorer cartes, objets et créatures de jeu de rôle par catégorie.", es: "Sitio pensado para móviles que presenta mapas, objetos y criaturas de rol en carruseles por categoría." },
      tags: ["HTML", "CSS", "JavaScript"],
      projectColor: "#754928",
      image: null, live: "",
      repo: "https://github.com/ZiicoB/Mundo_RPG",
    },
    {
      slug: "lista-de-gastos",
      indexLabel: "08",
      title: { pt: "Lista de Gastos", en: "Lista de Gastos" },
      subtitle: { pt: "Finanças pessoais", en: "Personal finance", fr: "Finances personnelles", es: "Finanzas personales" },
      description: { pt: "Aplicativo em Python para registrar despesas e comparar os gastos mensais e anuais com o salário.", en: "A Python app for tracking expenses and comparing monthly and annual spending with income.", fr: "Application Python pour suivre les dépenses mensuelles et annuelles par rapport au salaire.", es: "Aplicación en Python para registrar gastos y comparar el total mensual y anual con el salario." },
      tags: ["Python", "CSV"],
      projectColor: "#195B56",
      image: null, live: "",
      repo: "https://github.com/ZiicoB/Projeto_Lista_De_Gasto",
    },
    {
      slug: "biblioteca-de-livros",
      indexLabel: "09",
      title: { pt: "Biblioteca de Livros", en: "Biblioteca de Livros" },
      subtitle: { pt: "Biblioteca pessoal", en: "Personal library", fr: "Bibliothèque personnelle", es: "Biblioteca personal" },
      description: { pt: "Catálogo em Python que separa os livros da coleção dos que estão na lista de desejos, com dados salvos em CSV.", en: "A Python catalog for keeping owned books and a wish list in separate collections, saved to CSV.", fr: "Catalogue Python pour séparer les livres possédés de la liste de souhaits, avec sauvegarde en CSV.", es: "Catálogo en Python que distingue la colección de libros de la lista de deseos y guarda los datos en CSV." },
      tags: ["Python", "CSV"],
      projectColor: "#634473",
      image: null, live: "",
      repo: "https://github.com/ZiicoB/Projeto_Biblioteca_de_livros",
    },
  ],
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    date: { pt: "2026 — Atualmente", en: "2026 — Present" },
    title: { pt: "TottemCamp", en: "TottemCamp" },
    role: { pt: "Projeto autoral", en: "Personal project" },
    description: {
      pt: "Plataforma de comunidades que reúne conversas em tempo real e fóruns por assunto.",
      en: "A community platform with real-time conversations and topic-based forums.",
    },
    points: {
      pt: ["Interfaces de navegação entre servidores e canais.", "API em FastAPI com persistência em PostgreSQL.", "Testes da API com uma base de dados isolada."],
      en: ["Navigation between servers and channels.", "FastAPI service backed by PostgreSQL.", "API tests against an isolated database."],
    },
    tech: ["React", "FastAPI", "PostgreSQL"],
  },
  {
    date: { pt: "2026", en: "2026" },
    title: { pt: "Portfólio profissional", en: "Professional portfolio" },
    role: { pt: "Projeto pessoal", en: "Personal project" },
    description: {
      pt: "Criação de um portfólio com visual profissional para apresentar meus projetos, minha trajetória e minhas habilidades para oportunidades na área.",
      en: "Building a professionally styled portfolio to present my projects, journey and skills for job opportunities.",
    },
    points: {
      pt: ["Layout responsivo com foco em clareza e apresentação.", "Tema customizável e suporte a português / inglês.", "Cards, roadmap e organização visual orientada a recrutadores."],
      en: ["Responsive layout focused on clarity and presentation.", "Customizable theme and Portuguese / English support.", "Cards, roadmap and recruiter-oriented visual organization."],
    },
    tech: ["Responsive", "Front-end"],
  },
  {
    date: { pt: "Próxima etapa", en: "Next step" },
    title: { pt: "Atuação profissional", en: "Professional role" },
    role: { pt: "Objetivo de carreira", en: "Career goal" },
    description: {
      pt: "Busco uma oportunidade para atuar em produtos reais, colaborar com equipes e evoluir no desenvolvimento full stack.",
      en: "I am looking for an opportunity to work on real products, collaborate with teams and grow as a full-stack developer.",
    },
    points: {
      pt: ["Contribuir em interfaces modernas e bem construídas.", "Aprender com projetos reais e equipes multidisciplinares.", "Ampliar experiência prática e qualidade técnica."],
      en: ["Contribute to modern, well-crafted interfaces.", "Learn through real projects and multidisciplinary teams.", "Expand practical experience and technical quality."],
    },
    tech: ["Career", "Teamwork"],
  },
];

export const SKILLS: Record<SkillCategory, SkillEntry[]> = {
  language: [
    { name: "JavaScript", desc: { pt: "Interatividade", en: "Interactivity" }, level: 4 },
    { name: "TypeScript", desc: { pt: "Tipagem e escala", en: "Typing and scale" }, level: 4 },
  ],
  frontend: [
    { name: "HTML", desc: { pt: "Estrutura semântica", en: "Semantic structure" }, level: 5 },
    { name: "CSS", desc: { pt: "Estilização e layout", en: "Styling and layout" }, level: 5 },
    { name: "React", desc: { pt: "Componentes", en: "Components" }, level: 4 },
    { name: "Tailwind CSS", desc: { pt: "Produtividade visual", en: "Visual productivity" }, level: 4 },
  ],
  backend: [
    { name: "Node.js", desc: { pt: "Serviços e scripts", en: "Services and scripts" }, level: 3 },
    { name: "Express", desc: { pt: "APIs básicas", en: "Basic APIs" }, level: 3 },
    { name: "REST API", desc: { pt: "Integração", en: "Integration" }, level: 3 },
    { name: "Autenticação", desc: { pt: "Fluxos de acesso", en: "Access flows" }, level: 2 },
  ],
  database: [
    { name: "PostgreSQL", desc: { pt: "Modelagem e consultas", en: "Modeling and queries" }, level: 3 },
    { name: "MySQL", desc: { pt: "Persistência relacional", en: "Relational persistence" }, level: 3 },
    { name: "MongoDB", desc: { pt: "Dados flexíveis", en: "Flexible data" }, level: 2 },
    { name: "SQL", desc: { pt: "Consultas e filtros", en: "Queries and filters" }, level: 3 },
  ],
  dev: [
    { name: "Git", desc: { pt: "Versionamento", en: "Version control" }, level: 4 },
    { name: "GitHub", desc: { pt: "Repositórios e colaboração", en: "Repositories and collaboration" }, level: 4 },
    { name: "Figma", desc: { pt: "Protótipos e UI", en: "Prototypes and UI" }, level: 4 },
    { name: "Cloudflare", desc: { pt: "Deploy e entrega", en: "Deploy and delivery" }, level: 3 },
    { name: "Docker", desc: { pt: "Ambientes", en: "Environments" }, level: 2 },
  ],
  ai: [
    { name: "OpenAI API", desc: { pt: "Integrações com IA", en: "AI integrations" }, level: 2 },
    { name: "Prompt Engineering", desc: { pt: "Fluxos e instruções", en: "Workflows and prompts" }, level: 3 },
    { name: "LLM Tooling", desc: { pt: "Ferramentas de IA", en: "AI tools" }, level: 2 },
    { name: "AI Assistants", desc: { pt: "Apoio ao desenvolvimento", en: "Development assistance" }, level: 3 },
  ],
  testing: [
    { name: "Lighthouse", desc: { pt: "Qualidade e performance", en: "Quality and performance" }, level: 4 },
    { name: "Playwright", desc: { pt: "Testes E2E", en: "E2E tests" }, level: 2 },
    { name: "Vitest", desc: { pt: "Testes unitários", en: "Unit tests" }, level: 2 },
    { name: "Jest", desc: { pt: "Cobertura básica", en: "Basic coverage" }, level: 2 },
  ],
};

export const TECH_CATEGORIES: Record<SkillCategory, { color: string; names: string[] }> = {
  language: { color: "--skill-language", names: ["javascript", "js", "typescript", "ts", "python", "java", "c", "c++", "c#", "go", "golang", "rust", "php", "kotlin", "swift"] },
  frontend: { color: "--skill-frontend", names: ["html", "html5", "css", "css3", "react", "react.js", "next.js", "vue", "angular", "svelte", "astro", "tailwind", "tailwind css", "bootstrap", "responsive", "front-end"] },
  backend: { color: "--skill-backend", names: ["node.js", "nodejs", "express", "nestjs", "fastify", "spring boot", "django", "flask", "laravel", "rest api", "desktop"] },
  database: { color: "--skill-database", names: ["postgresql", "postgres", "mysql", "sqlite", "mongodb", "redis", "mariadb", "supabase", "sql", "design system"] },
  dev: { color: "--skill-dev", names: ["git", "github", "docker", "kubernetes", "vite", "webpack", "figma", "vs code", "visual studio code", "cloudflare", "vercel", "npm", "pnpm", "ui design", "ui / ux", "career"] },
  testing: { color: "--skill-testing", names: ["jest", "vitest", "playwright", "cypress", "testing library", "lighthouse", "accessibility", "acessibilidade", "i18n", "teamwork"] },
  ai: { color: "--skill-ai", names: ["openai api", "anthropic api", "langchain", "llamaindex", "prompt engineering", "llm tooling", "ai assistants", "concept", "web app", "growth"] },
};

export const TECH_LOOKUP = new Map<string, SkillCategory>(
  Object.entries(TECH_CATEGORIES).flatMap(([family, config]) => config.names.map((name): [string, SkillCategory] => [name, family as SkillCategory])),
);
export function techFamily(value: string): SkillCategory | "other" {
  return TECH_LOOKUP.get(value.trim().toLocaleLowerCase("en-US").replace(/\s+/g, " ")) ?? "other";
}
export function validLevel(level: number): 1 | 2 | 3 | 4 | 5 {
  return (Number.isInteger(level) && level >= 1 && level <= 5 ? level : 1) as 1 | 2 | 3 | 4 | 5;
}
/** Resolves relative public asset paths cleanly across local dev (/) and GitHub Pages subpaths (/Portfolio/). */
export function resolveAssetUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;
  return `${import.meta.env.BASE_URL}${trimmed.replace(/^\//, "")}`;
}
