// Centralized editable portfolio content (migrated from original JavaScript).
// Skill levels are illustrative and MUST be verified before publishing.
export type Locale = 'pt' | 'en';
export type Theme = 'night' | 'amethyst' | 'light';
export type Panel = 'projects' | 'experience' | 'skills';
export type ProjectKind = 'company' | 'personal';
export type SkillCategory = 'language' | 'frontend' | 'backend' | 'database' | 'dev' | 'testing' | 'ai';
export type Localized = Record<Locale, string>;
export interface PortfolioProject {
  title: Localized;
  subtitle: Localized;
  description: Localized;
  tags: string[];
  projectColor: string;
  image: string | null;
  live: string;
  repo: string;
}
export interface ExperienceEntry {
  date: Localized;
  title: Localized;
  role: Localized;
  description: Localized;
  points: Record<Locale, string[]>;
  tech: string[];
}
export interface SkillEntry {name:string; desc: Localized; level:number}
export const THEMES: Theme[] = ['night','amethyst','light'];
export const PROFILE: { github:string; linkedin:string; email:string; resume:string } = {
  github: '',
  linkedin: '',
  email: '',
  resume: '' // local path or HTTPS link to actual CV PDF (leave empty until provided)
};

export const TRANSLATIONS = {
  pt: {
    navHome:'Casa', navAbout:'Sobre', navPortfolio:'Portfólio', navContact:'Contato', backTop:'Voltar ao topo',
    heroMini:'DESENVOLVEDOR FRONT-END', heroHello:'Olá, eu sou Adriano', heroRole:'Eu crio experiências para a web.',
    heroText:'Desenvolvo interfaces modernas, responsivas e bem pensadas para transformar ideias em produtos digitais claros, úteis e agradáveis de usar.',
    heroPrimary:'Ver meu portfólio', heroSecondary:'Entrar em contato',
    aboutHeading:'Sobre mim', aboutSub:'✦ Transformando ideias em experiências digitais ✦',
    aboutName:'Adriano', aboutSurname:'Barnard', aboutRole:'Desenvolvedor Front-end',
    aboutText:'Sou apaixonado por desenvolvimento web e por criar interfaces que transformam ideias em experiências digitais envolventes. Tenho foco em organização visual, responsividade, clareza de navegação e qualidade na entrega.',
    aboutCta:'Baixe meu currículo',
    aboutCard1Title:'Foco profissional', aboutCard1A:'Desenvolvimento Front-end', aboutCard1ALabel:'Principal', aboutCard1B:'Interfaces e experiência do usuário', aboutCard1BLabel:'UI / UX', aboutCard1C:'Busca por oportunidade na área', aboutCard1CLabel:'Objetivo',
    aboutCard2Title:'Aprendizado e formação', aboutCard2A:'Projetos próprios e estudo contínuo', aboutCard2ALabel:'Atual', aboutCard2B:'Componentes, arquitetura e design', aboutCard2BLabel:'Foco', aboutCard2C:'React, TypeScript e Tailwind', aboutCard2CLabel:'Stack',
    aboutCard3Title:'Idiomas e formato', aboutCard3A:'Português', aboutCard3ALabel:'Nativo', aboutCard3B:'Inglês', aboutCard3BLabel:'Em evolução', aboutCard3C:'Remoto / híbrido / presencial', aboutCard3CLabel:'Flexível',
    portfolioHeading:'Portfólio', portfolioSub:'✦ Confira meus projetos, experiências e habilidades ✦',
    portfolioTabProjects:'Projetos', portfolioTabExperience:'Experiências', portfolioTabSkills:'Habilidades', company:'Empresa', personal:'Pessoal',
    emptyCompanyTitle:'Projetos de empresa', emptyCompanyText:'Adicione aqui somente trabalhos reais feitos para empresas ou clientes. Esta área está pronta para receber seus cases profissionais.',
    projectVisit:'Demonstração', projectCode:'GitHub', projectDetails:'Detalhes', projectNoImage:'Captura em breve', skillCategoryLanguages:'Linguagens', skillCategoryTools:'Ferramentas', skillsDisclaimer:'Níveis demonstrativos de 1 a 5. Ajuste os valores em app.js para refletirem suas habilidades reais.',
    contactTitle:'Conecte-se comigo', contactText:'Sinta-se à vontade para se conectar comigo em qualquer uma dessas plataformas.', contactMailLabel:'Prefere e-mail? Entre em contato diretamente em:',
    formName:'Nome', formEmail:'E-mail', formMessage:'Mensagem', formButton:'Enviar mensagem',
    formNamePlaceholder:'Seu nome', formEmailPlaceholder:'Seu endereço de e-mail', formMessagePlaceholder:'Sua mensagem',
    invalidForm:'Preencha nome, e-mail válido e mensagem para continuar.',
    missingLink:'Adicione seus links reais no arquivo app.js para ativar este botão.',
    missingEmail:'Adicione seu e-mail real no arquivo app.js para preparar o envio por e-mail.',
    copiedMessage:'Mensagem copiada. Cole no seu e-mail preferido.',
    skillAreaLabel:'Área', skillLevelLabel:'Nível',
    resumeMissing:'Currículo ainda não configurado. Adicione o arquivo em PROFILE.resume.', dialogClose:'Fechar'
  },
  en: {
    navHome:'Home', navAbout:'About', navPortfolio:'Portfolio', navContact:'Contact', backTop:'Back to top',
    heroMini:'FRONT-END DEVELOPER', heroHello:"Hi, I'm Adriano", heroRole:'I build experiences for the web.',
    heroText:'I develop modern, responsive, well-crafted interfaces that transform ideas into clear, useful and enjoyable digital products.',
    heroPrimary:'See my portfolio', heroSecondary:'Get in touch',
    aboutHeading:'About me', aboutSub:'✦ Turning ideas into digital experiences ✦',
    aboutName:'Adriano', aboutSurname:'Barnard', aboutRole:'Front-end Developer',
    aboutText:'I am passionate about web development and about creating interfaces that turn ideas into engaging digital experiences. I focus on visual organization, responsiveness, navigation clarity and quality delivery.',
    aboutCta:'Download my resume',
    aboutCard1Title:'Professional focus', aboutCard1A:'Front-end development', aboutCard1ALabel:'Main', aboutCard1B:'Interfaces and user experience', aboutCard1BLabel:'UI / UX', aboutCard1C:'Looking for opportunities in the field', aboutCard1CLabel:'Goal',
    aboutCard2Title:'Learning and background', aboutCard2A:'Personal projects and continuous study', aboutCard2ALabel:'Current', aboutCard2B:'Components, architecture and design', aboutCard2BLabel:'Focus', aboutCard2C:'React, TypeScript and Tailwind', aboutCard2CLabel:'Stack',
    aboutCard3Title:'Languages and format', aboutCard3A:'Portuguese', aboutCard3ALabel:'Native', aboutCard3B:'English', aboutCard3BLabel:'Growing', aboutCard3C:'Remote / hybrid / on-site', aboutCard3CLabel:'Flexible',
    portfolioHeading:'Portfolio', portfolioSub:'✦ Explore my projects, experience and skills ✦',
    portfolioTabProjects:'Projects', portfolioTabExperience:'Experience', portfolioTabSkills:'Skills', company:'Company', personal:'Personal',
    emptyCompanyTitle:'Company projects', emptyCompanyText:'Add only real work done for companies or clients here. This area is ready for your professional case studies.',
    projectVisit:'Live demo', projectCode:'GitHub', projectDetails:'Details', projectNoImage:'Screenshot coming soon', skillCategoryLanguages:'Languages', skillCategoryTools:'Tools', skillsDisclaimer:'Sample 1–5 ratings. Update the values in app.js to match your actual experience.',
    contactTitle:'Connect with me', contactText:'Feel free to connect with me through any of these platforms.', contactMailLabel:'Prefer email? Reach me directly at:',
    formName:'Name', formEmail:'E-mail', formMessage:'Message', formButton:'Send message',
    formNamePlaceholder:'Your name', formEmailPlaceholder:'Your e-mail address', formMessagePlaceholder:'Your message',
    invalidForm:'Fill in your name, a valid e-mail and a message.',
    missingLink:'Add your real profile links in app.js to activate this button.',
    missingEmail:'Add your real e-mail in app.js to prepare mail sending.',
    copiedMessage:'Message copied. Paste it into your preferred e-mail app.',
    skillAreaLabel:'Area', skillLevelLabel:'Level',
    resumeMissing:'Resume not configured yet. Add the file path to PROFILE.resume.', dialogClose:'Close'
  }
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.pt;

export const PROJECTS: Record<ProjectKind, PortfolioProject[]> = {
  company: [],
  personal: [
    {
      title:{pt:'TottemCamp',en:'TottemCamp'},
      subtitle:{pt:'Plataforma de comunidades',en:'Community platform'},
      description:{pt:'Projeto em desenvolvimento com foco em interface, navegação entre servidores, fóruns, chats e experiência de comunidade.',en:'Project in development focused on interface, navigation across servers, forums, chats and community experience.'},
      tags:['React','TypeScript','Tailwind'],
      projectColor:'#7A52FF',
      image:null,
      live:'',
      repo:''
    },
    {
      title:{pt:'Portfólio profissional',en:'Professional portfolio'},
      subtitle:{pt:'Site pessoal para recrutamento',en:'Personal site for job applications'},
      description:{pt:'Portfólio bilíngue com temas, filtros de conteúdo, roadmap de experiências e sistema de habilidades organizado por áreas.',en:'Bilingual portfolio with themes, content filters, experience roadmap and area-based skills system.'},
      tags:['HTML','CSS','JavaScript'],
      projectColor:'#7950D9',
      image:'assets/portfolio-preview.webp',
      live:'',
      repo:''
    },
    {
      title:{pt:'Battery Monitor',en:'Battery Monitor'},
      subtitle:{pt:'Conceito de aplicativo desktop',en:'Desktop application concept'},
      description:{pt:'Conceito visual para monitorar bateria de periféricos conectados ao computador, com indicadores claros e leitura rápida.',en:'Visual concept to monitor battery levels of peripherals connected to the computer, with clear indicators and quick reading.'},
      tags:['UI Design','Desktop','Concept'],
      projectColor:'#9B684A',
      image:null,
      live:'',
      repo:''
    }
  ]
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    date:{pt:'2026 — Atualmente',en:'2026 — Present'},
    title:{pt:'TottemCamp',en:'TottemCamp'},
    role:{pt:'Projeto autoral',en:'Personal project'},
    description:{pt:'Planejamento e construção de uma plataforma de comunidades, com foco em UI, organização de recursos, identidade visual e experiência do usuário.',en:'Planning and building a community platform focused on UI, feature organization, visual identity and user experience.'},
    points:{
      pt:['Estruturação de telas, componentes e fluxos principais.','Definição visual de chat, fóruns, perfis e elementos de interação.','Decisões de produto e melhoria contínua do sistema.'],
      en:['Structuring screens, components and core flows.','Visual definition for chat, forums, profiles and interaction elements.','Product decisions and continuous system improvement.']
    },
    tech:['UI / UX','Web App','Design System']
  },
  {
    date:{pt:'2026',en:'2026'},
    title:{pt:'Portfólio profissional',en:'Professional portfolio'},
    role:{pt:'Projeto pessoal',en:'Personal project'},
    description:{pt:'Criação de um portfólio com visual profissional para apresentar meus projetos, minha trajetória e minhas habilidades para oportunidades na área.',en:'Building a professionally styled portfolio to present my projects, journey and skills for job opportunities.'},
    points:{
      pt:['Layout responsivo com foco em clareza e apresentação.','Tema customizável e suporte a português / inglês.','Cards, roadmap e organização visual orientada a recrutadores.'],
      en:['Responsive layout focused on clarity and presentation.','Customizable theme and Portuguese / English support.','Cards, roadmap and recruiter-oriented visual organization.']
    },
    tech:['Responsive','i18n','Front-end']
  },
  {
    date:{pt:'Próxima etapa',en:'Next step'},
    title:{pt:'Atuação profissional',en:'Professional role'},
    role:{pt:'Objetivo de carreira',en:'Career goal'},
    description:{pt:'Busco uma oportunidade para atuar em produtos reais, colaborar com equipes e evoluir como desenvolvedor front-end e dev web.',en:'I am looking for an opportunity to work on real products, collaborate with teams and grow as a front-end / web developer.'},
    points:{
      pt:['Contribuir em interfaces modernas e bem construídas.','Aprender com projetos reais e equipes multidisciplinares.','Ampliar experiência prática e qualidade técnica.'],
      en:['Contribute to modern, well-crafted interfaces.','Learn through real projects and multidisciplinary teams.','Expand practical experience and technical quality.']
    },
    tech:['Career','Teamwork','Growth']
  }
];

export const SKILLS: Record<SkillCategory, SkillEntry[]> = {
  language:[
    {name:'JavaScript',desc:{pt:'Interatividade',en:'Interactivity'},level:4},
    {name:'TypeScript',desc:{pt:'Tipagem e escala',en:'Typing and scale'},level:4}
  ],
  frontend:[
    {name:'HTML',desc:{pt:'Estrutura semântica',en:'Semantic structure'},level:5},
    {name:'CSS',desc:{pt:'Estilização e layout',en:'Styling and layout'},level:5},
    {name:'React',desc:{pt:'Componentes',en:'Components'},level:4},
    {name:'Tailwind CSS',desc:{pt:'Produtividade visual',en:'Visual productivity'},level:4}
  ],
  backend:[
    {name:'Node.js',desc:{pt:'Serviços e scripts',en:'Services and scripts'},level:3},
    {name:'Express',desc:{pt:'APIs básicas',en:'Basic APIs'},level:3},
    {name:'REST API',desc:{pt:'Integração',en:'Integration'},level:3},
    {name:'Autenticação',desc:{pt:'Fluxos de acesso',en:'Access flows'},level:2}
  ],
  database:[
    {name:'PostgreSQL',desc:{pt:'Modelagem e consultas',en:'Modeling and queries'},level:3},
    {name:'MySQL',desc:{pt:'Persistência relacional',en:'Relational persistence'},level:3},
    {name:'MongoDB',desc:{pt:'Dados flexíveis',en:'Flexible data'},level:2},
    {name:'SQL',desc:{pt:'Consultas e filtros',en:'Queries and filters'},level:3}
  ],
  dev:[
    {name:'Git',desc:{pt:'Versionamento',en:'Version control'},level:4},
    {name:'GitHub',desc:{pt:'Repositórios e colaboração',en:'Repositories and collaboration'},level:4},
    {name:'Figma',desc:{pt:'Protótipos e UI',en:'Prototypes and UI'},level:4},
    {name:'Cloudflare',desc:{pt:'Deploy e entrega',en:'Deploy and delivery'},level:3},
    {name:'Docker',desc:{pt:'Ambientes',en:'Environments'},level:2}
  ],
  ai:[
    {name:'OpenAI API',desc:{pt:'Integrações com IA',en:'AI integrations'},level:2},
    {name:'Prompt Engineering',desc:{pt:'Fluxos e instruções',en:'Workflows and prompts'},level:3},
    {name:'LLM Tooling',desc:{pt:'Ferramentas de IA',en:'AI tools'},level:2},
    {name:'AI Assistants',desc:{pt:'Apoio ao desenvolvimento',en:'Development assistance'},level:3}
  ],
  testing:[
    {name:'Lighthouse',desc:{pt:'Qualidade e performance',en:'Quality and performance'},level:4},
    {name:'Playwright',desc:{pt:'Testes E2E',en:'E2E tests'},level:2},
    {name:'Vitest',desc:{pt:'Testes unitários',en:'Unit tests'},level:2},
    {name:'Jest',desc:{pt:'Cobertura básica',en:'Basic coverage'},level:2}
  ]
};

export const TECH_CATEGORIES: Record<SkillCategory, {color:string;names:string[]}> = {
  language:{ color:'--skill-language', names:[
    'javascript','js','typescript','ts','python','java','c','c++','c#','go','golang','rust','php','kotlin','swift'
  ]},
  frontend:{ color:'--skill-frontend', names:[
    'html','html5','css','css3','react','react.js','next.js','vue','angular','svelte','astro','tailwind','tailwind css','bootstrap'
  ]},
  backend:{ color:'--skill-backend', names:[
    'node.js','nodejs','express','nestjs','fastify','spring boot','django','flask','laravel','rest api'
  ]},
  database:{ color:'--skill-database', names:[
    'postgresql','postgres','mysql','sqlite','mongodb','redis','mariadb','supabase','sql'
  ]},
  dev:{ color:'--skill-dev', names:[
    'git','github','docker','kubernetes','vite','webpack','figma','vs code','visual studio code','cloudflare','vercel','npm','pnpm','ui design'
  ]},
  testing:{ color:'--skill-testing', names:[
    'jest','vitest','playwright','cypress','testing library','lighthouse'
  ]},
  ai:{ color:'--skill-ai', names:[
    'openai api','anthropic api','langchain','llamaindex','prompt engineering','llm tooling','ai assistants'
  ]}
};

export const TECH_LOOKUP = new Map<string, SkillCategory>(
  Object.entries(TECH_CATEGORIES).flatMap(([family, config]) =>
    config.names.map((name): [string, SkillCategory] => [name, family as SkillCategory]))
);
export function techFamily(value:string): SkillCategory | 'other' {
  return TECH_LOOKUP.get(value.trim().toLocaleLowerCase('en-US').replace(/\s+/g, ' ')) ?? 'other';
}
export function validLevel(level:number): 1|2|3|4|5 {
  return (Number.isInteger(level) && level >= 1 && level <= 5 ? level : 1) as 1|2|3|4|5;
}
