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
export interface PortfolioProject {
  slug: string;
  indexLabel: string;
  title: Localized;
  subtitle: Localized;
  qualifier: Localized;
  description: Localized;
  highlightValue: string;
  highlightText: Localized;
  problemLine: Localized;
  role: Localized;
  platform: Localized;
  statusKind: CaseStatusKind;
  statusLabel: Localized;
  tags: string[];
  focusPills: string[];
  projectColor: string;
  image: string | null;
  live: string;
  repo: string;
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
    heroMini: "DESENVOLVEDOR FRONT-END",
    heroHello: "Adriano Barnard",
    heroRole: "Eu crio experiências para a web.",
    heroText: "Desenvolvo interfaces modernas, responsivas e bem pensadas para transformar ideias em produtos digitais elegantes e de alto desempenho, combinando inovação e qualidade.",
    heroPrimary: "Ver meu portfólio",
    heroSecondary: "Entrar em contato",
    aboutHeading: "Sobre mim",
    aboutSub: "✦ Transformando ideias em experiências digitais ✦",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutRole: "Desenvolvedor Front-end",
    aboutText:
      "Sou apaixonado por desenvolvimento web e por criar interfaces que transformam ideias em experiências digitais envolventes. Tenho foco em organização visual, responsividade, clareza de navegação e qualidade na entrega.",
    aboutCta: "Baixe meu currículo",
    aboutCard1Title: "Foco profissional",
    aboutCard1A: "Desenvolvimento Front-end",
    aboutCard1ALabel: "Principal",
    aboutCard1B: "Interfaces e experiência do usuário",
    aboutCard1BLabel: "UI / UX",
    aboutCard1C: "Busca por oportunidade na área",
    aboutCard1CLabel: "Objetivo",
    aboutCard2Title: "Aprendizado e formação",
    aboutCard2A: "Projetos próprios e estudo contínuo",
    aboutCard2ALabel: "Atual",
    aboutCard2B: "Componentes, arquitetura e design",
    aboutCard2BLabel: "Foco",
    aboutCard2C: "React, TypeScript e Tailwind",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Idiomas e formato",
    aboutCard3A: "Português",
    aboutCard3ALabel: "Nativo",
    aboutCard3B: "Inglês",
    aboutCard3BLabel: "Em evolução",
    aboutCard3C: "Remoto / híbrido / presencial",
    aboutCard3CLabel: "Flexível",
    portfolioHeading: "Portfólio",
    portfolioSub: "✦ Confira meus projetos, experiências e habilidades ✦",
    portfolioTabProjects: "Projetos",
    portfolioTabExperience: "Experiências",
    portfolioTabSkills: "Habilidades",
    company: "Empresa",
    personal: "Pessoal",
    emptyCompanyTitle: "Projetos de empresa",
    emptyCompanyText: "Adicione aqui somente trabalhos reais feitos para empresas ou clientes. Esta área está pronta para receber seus cases profissionais.",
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
    skillsDisclaimer: "Níveis demonstrativos de 1 a 5. Ajuste os valores em app.js para refletirem suas habilidades reais.",
    contactHeading: "Contato",
    contactSub: "Aberto a oportunidades de front-end e novos projetos",
    contactTitle: "Conecte-se comigo",
    contactText: "Sinta-se à vontade para se conectar comigo em qualquer uma dessas plataformas.",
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
    resumeMissing: "Currículo ainda não configurado. Adicione o arquivo em PROFILE.resume.",
    dialogClose: "Fechar",
  },
  fr: {
    navHome: "Accueil",
    navAbout: "À propos",
    navPortfolio: "Portfolio",
    navContact: "Contact",
    backTop: "Retour en haut",
    heroStatus: "Disponible pour de nouveaux projets",
    heroMini: "DÉVELOPPEUR FRONT-END",
    heroHello: "Adriano Barnard",
    heroRole: "Je crée des expériences pour le web.",
    heroText: "Je développe des interfaces modernes, réactives et bien conçues pour transformer des idées en produits numériques élégants et performants.",
    heroPrimary: "Voir mon portfolio",
    heroSecondary: "Me contacter",
    aboutHeading: "À propos",
    aboutSub: "✦ Transformer des idées en expériences numériques ✦",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutRole: "Développeur Front-end",
    aboutText: "Passionné par le développement web et la création d'interfaces qui transforment des idées en expériences engageantes. Focus sur la clarté visuelle et la qualité.",
    aboutCta: "Télécharger mon CV",
    aboutCard1Title: "Focus professionnel",
    aboutCard1A: "Développement Front-end",
    aboutCard1ALabel: "Principal",
    aboutCard1B: "Interfaces & UX",
    aboutCard1BLabel: "UI / UX",
    aboutCard1C: "Recherche d'opportunités",
    aboutCard1CLabel: "Objectif",
    aboutCard2Title: "Apprentissage & formation",
    aboutCard2A: "Projets personnels et veille",
    aboutCard2ALabel: "Actuel",
    aboutCard2B: "Composants et architecture",
    aboutCard2BLabel: "Focus",
    aboutCard2C: "React, TypeScript & Tailwind",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Langues & format",
    aboutCard3A: "Portugais",
    aboutCard3ALabel: "Natif",
    aboutCard3B: "Anglais",
    aboutCard3BLabel: "B2",
    aboutCard3C: "Français",
    aboutCard3CLabel: "Courant",
    portfolioHeading: "Portfolio",
    portfolioSub: "✦ Découvrez mes projets, expériences et compétences ✦",
    portfolioTabProjects: "Projets",
    portfolioTabExperience: "Expériences",
    portfolioTabSkills: "Compétences",
    company: "Entreprise",
    personal: "Personnel",
    emptyCompanyTitle: "Projets d'entreprise",
    emptyCompanyText: "Ajoutez ici uniquement des réalisations pour entreprises ou clients.",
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
    contactSub: "Ouvert aux opportunités front-end et nouveaux projets",
    contactTitle: "Me contacter",
    contactText: "N'hésitez pas à me contacter via ces plateformes.",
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
    resumeMissing: "CV pas encore configuré.",
    dialogClose: "Fermer",
  },
  es: {
    navHome: "Inicio",
    navAbout: "Sobre mí",
    navPortfolio: "Portafolio",
    navContact: "Contacto",
    backTop: "Volver arriba",
    heroStatus: "Disponible para nuevos proyectos",
    heroMini: "DESARROLLADOR FRONT-END",
    heroHello: "Adriano Barnard",
    heroRole: "Creo experiencias para la web.",
    heroText: "Desarrollo interfaces modernas, receptivas y bien pensadas para transformar ideas en productos digitales elegantes y de alto rendimiento.",
    heroPrimary: "Ver mi portafolio",
    heroSecondary: "Ponerse en contacto",
    aboutHeading: "Sobre mí",
    aboutSub: "✦ Transformando ideas en experiencias digitales ✦",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutRole: "Desarrollador Front-end",
    aboutText: "Soy un apasionado del desarrollo web y de crear interfaces que transforman ideas en experiencias digitales atractivas. Me enfoco en organización visual, responsividad y calidad.",
    aboutCta: "Descargar mi CV",
    aboutCard1Title: "Enfoque profesional",
    aboutCard1A: "Desarrollo Front-end",
    aboutCard1ALabel: "Principal",
    aboutCard1B: "Interfaces y UX",
    aboutCard1BLabel: "UI / UX",
    aboutCard1C: "Búsqueda de oportunidades",
    aboutCard1CLabel: "Objetivo",
    aboutCard2Title: "Aprendizaje y formación",
    aboutCard2A: "Proyectos propios y estudio",
    aboutCard2ALabel: "Actual",
    aboutCard2B: "Componentes, arquitectura y diseño",
    aboutCard2BLabel: "Foco",
    aboutCard2C: "React, TypeScript y Tailwind",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Idiomas y formato",
    aboutCard3A: "Portugués",
    aboutCard3ALabel: "Nativo",
    aboutCard3B: "Inglés",
    aboutCard3BLabel: "B2",
    aboutCard3C: "Español",
    aboutCard3CLabel: "Fluido",
    portfolioHeading: "Portafolio",
    portfolioSub: "✦ Explora mis proyectos, experiencia y habilidades ✦",
    portfolioTabProjects: "Proyectos",
    portfolioTabExperience: "Experiencia",
    portfolioTabSkills: "Habilidades",
    company: "Empresa",
    personal: "Personal",
    emptyCompanyTitle: "Proyectos de empresa",
    emptyCompanyText: "Agregue aquí solo trabajos reales realizados para empresas o clientes.",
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
    contactSub: "Abierto a oportunidades front-end y nuevos proyectos",
    contactTitle: "Conéctate conmigo",
    contactText: "No dudes en conectarte conmigo en cualquiera de estas plataformas.",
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
    resumeMissing: "Currículum no configurado aún.",
    dialogClose: "Cerrar",
  },
  en: {
    navHome: "Home",
    navAbout: "About",
    navPortfolio: "Portfolio",
    navContact: "Contact",
    backTop: "Back to top",
    heroStatus: "Available for new projects",
    heroMini: "FRONT-END DEVELOPER",
    heroHello: "Hi, I'm Adriano",
    heroRole: "I build experiences for the web.",
    heroText: "I develop modern, responsive, well-crafted interfaces that transform ideas into clear, useful and enjoyable digital products.",
    heroPrimary: "See my portfolio",
    heroSecondary: "Get in touch",
    aboutHeading: "About me",
    aboutSub: "✦ Turning ideas into digital experiences ✦",
    aboutName: "Adriano",
    aboutSurname: "Barnard",
    aboutRole: "Front-end Developer",
    aboutText:
      "I am passionate about web development and about creating interfaces that turn ideas into engaging digital experiences. I focus on visual organization, responsiveness, navigation clarity and quality delivery.",
    aboutCta: "Download my resume",
    aboutCard1Title: "Professional focus",
    aboutCard1A: "Front-end development",
    aboutCard1ALabel: "Main",
    aboutCard1B: "Interfaces and user experience",
    aboutCard1BLabel: "UI / UX",
    aboutCard1C: "Looking for opportunities in the field",
    aboutCard1CLabel: "Goal",
    aboutCard2Title: "Learning and background",
    aboutCard2A: "Personal projects and continuous study",
    aboutCard2ALabel: "Current",
    aboutCard2B: "Components, architecture and design",
    aboutCard2BLabel: "Focus",
    aboutCard2C: "React, TypeScript and Tailwind",
    aboutCard2CLabel: "Stack",
    aboutCard3Title: "Languages and format",
    aboutCard3A: "Portuguese",
    aboutCard3ALabel: "Native",
    aboutCard3B: "English",
    aboutCard3BLabel: "Growing",
    aboutCard3C: "Remote / hybrid / on-site",
    aboutCard3CLabel: "Flexible",
    portfolioHeading: "Portfolio",
    portfolioSub: "✦ Explore my projects, experience and skills ✦",
    portfolioTabProjects: "Projects",
    portfolioTabExperience: "Experience",
    portfolioTabSkills: "Skills",
    company: "Company",
    personal: "Personal",
    emptyCompanyTitle: "Company projects",
    emptyCompanyText: "Add only real work done for companies or clients here. This area is ready for your professional case studies.",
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
    skillsDisclaimer: "Sample 1–5 ratings. Update the values in app.js to match your actual experience.",
    contactHeading: "Contact",
    contactSub: "Open to front-end opportunities and new products",
    contactTitle: "Connect with me",
    contactText: "Feel free to connect with me through any of these platforms.",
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
    resumeMissing: "Resume not configured yet. Add the file path to PROFILE.resume.",
    dialogClose: "Close",
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.pt;

export const PROJECTS: Record<ProjectKind, PortfolioProject[]> = {
  company: [],
  personal: [
    {
      slug: "tottemcamp",
      indexLabel: "01",
      title: { pt: "TottemCamp", en: "TottemCamp" },
      subtitle: { pt: "Plataforma de comunidades", en: "Community platform" },
      qualifier: {
        pt: "Projeto autoral · plataforma em desenvolvimento",
        en: "Personal project · platform in progress",
      },
      description: {
        pt: "Projeto em desenvolvimento com foco em interface, navegação entre servidores, fóruns, chats e experiência de comunidade.",
        en: "Project in development focused on interface, navigation across servers, forums, chats and community experience.",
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
      role: { pt: "UI / UX & Front-end", en: "UI / UX & Front-end" },
      platform: { pt: "Web App (React + TypeScript)", en: "Web App (React + TypeScript)" },
      statusKind: "partial",
      statusLabel: { pt: "Em desenvolvimento", en: "In progress" },
      tags: ["React", "TypeScript", "Tailwind", "Figma", "Design System"],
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
    },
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
  ],
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    date: { pt: "2026 — Atualmente", en: "2026 — Present" },
    title: { pt: "TottemCamp", en: "TottemCamp" },
    role: { pt: "Projeto autoral", en: "Personal project" },
    description: {
      pt: "Planejamento e construção de uma plataforma de comunidades, com foco em UI, organização de recursos, identidade visual e experiência do usuário.",
      en: "Planning and building a community platform focused on UI, feature organization, visual identity and user experience.",
    },
    points: {
      pt: ["Estruturação de telas, componentes e fluxos principais.", "Definição visual de chat, fóruns, perfis e elementos de interação.", "Decisões de produto e melhoria contínua do sistema."],
      en: ["Structuring screens, components and core flows.", "Visual definition for chat, forums, profiles and interaction elements.", "Product decisions and continuous system improvement."],
    },
    tech: ["UI / UX", "Web App", "Design System"],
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
    tech: ["Responsive", "i18n", "Front-end"],
  },
  {
    date: { pt: "Próxima etapa", en: "Next step" },
    title: { pt: "Atuação profissional", en: "Professional role" },
    role: { pt: "Objetivo de carreira", en: "Career goal" },
    description: {
      pt: "Busco uma oportunidade para atuar em produtos reais, colaborar com equipes e evoluir como desenvolvedor front-end e dev web.",
      en: "I am looking for an opportunity to work on real products, collaborate with teams and grow as a front-end / web developer.",
    },
    points: {
      pt: ["Contribuir em interfaces modernas e bem construídas.", "Aprender com projetos reais e equipes multidisciplinares.", "Ampliar experiência prática e qualidade técnica."],
      en: ["Contribute to modern, well-crafted interfaces.", "Learn through real projects and multidisciplinary teams.", "Expand practical experience and technical quality."],
    },
    tech: ["Career", "Teamwork", "Growth"],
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
