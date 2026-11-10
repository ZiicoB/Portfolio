import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import {
  EXPERIENCE, PROFILE, PROJECTS, SKILLS, THEMES, TRANSLATIONS,
  techFamily, validLevel,
  type Locale, type Panel, type ProjectKind, type SkillCategory,
  type Theme, type TranslationKey, type PortfolioProject
} from './data';

const skillSections: SkillCategory[] = ['language','frontend','backend','database','dev','testing','ai'];
const socialKeys = ['linkedin','github'] as const;

function storedChoice<T extends string>(key:string, allowed: readonly T[], fallback:T):T {
  try {
    const val = localStorage.getItem(key);
    return allowed.includes(val as T) ? val as T : fallback;
  } catch { return fallback; }
}
function safeExternalUrl(value:string):string | null {
  if(!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch { return null; }
}
function Icon({name,size=18}:{name:string;size?:number}){
  const props = {width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,'aria-hidden':true as const};
  switch(name){
    case 'github': return <svg {...props} fill="currentColor" stroke="none"><path d="M12 .85a11.15 11.15 0 0 0-3.525 21.728c.557.102.761-.243.761-.539 0-.266-.01-.97-.015-1.906-3.097.673-3.75-1.493-3.75-1.493-.507-1.29-1.237-1.635-1.237-1.635-1.01-.69.076-.677.076-.677 1.118.079 1.706 1.148 1.706 1.148.994 1.703 2.607 1.211 3.242.927.101-.72.39-1.211.709-1.488-2.472-.281-5.072-1.236-5.072-5.509 0-1.217.436-2.211 1.147-2.991-.116-.282-.497-1.415.11-2.951 0 0 .935-.299 3.066 1.142A10.69 10.69 0 0 1 12 6.224c.949.005 1.904.129 2.795.376 2.13-1.441 3.064-1.142 3.064-1.142.609 1.536.227 2.669.112 2.95.713.781 1.145 1.775 1.145 2.992 0 4.283-2.604 5.224-5.084 5.5.4.346.754 1.027.754 2.07 0 1.497-.014 2.704-.014 3.07 0 .3.2.647.767.537A11.15 11.15 0 0 0 12 .85Z" /></svg>;
    case 'linkedin': return <svg {...props} fill="currentColor" stroke="none"><path d="M20.5 2H3.5C2.67 2 2 2.67 2 3.5v17C2 21.33 2.67 22 3.5 22h17c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5ZM8 18.5H5V9h3v9.5ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18.5h-3V14c0-1.07-.02-2.44-1.49-2.44-1.5 0-1.73 1.16-1.73 2.36v4.58h-3V9h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.46 2 3.46 4.6v5.16Z"/></svg>;
    case 'moon':return <svg {...props}><path d="M20.4 14.7A8.8 8.8 0 0 1 9.3 3.6 8.8 8.8 0 1 0 20.4 14.7Z"/></svg>;
    case 'sun':return <svg {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>;
    case 'palette':return <svg {...props}><path d="M12 3a9 9 0 0 0 0 18h1.3a2.3 2.3 0 0 0 1.58-3.98 1.6 1.6 0 0 1 1.1-2.78h1.82C20.2 14.24 21 12.55 21 11A8 8 0 0 0 12 3Z"/><circle cx="7.8" cy="11" r="1"/><circle cx="10.5" cy="6.8" r="1"/><circle cx="15.5" cy="7.5" r="1"/></svg>;
    case 'menu':return <svg {...props}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case 'close':return <svg {...props}><path d="M5 5l14 14M19 5 5 19"/></svg>;
    case 'arrow':return <svg {...props}><path d="M7 17 17 7M7 7h10v10"/></svg>;
    case 'arrow-right':return <svg {...props}><path d="M5 12h14m-6-6 6 6-6 6"/></svg>;
    case 'mail':return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
    case 'download':return <svg {...props}><path d="M12 4v10m0 0 4-4m-4 4-4-4M4 18h16"/></svg>;
    case 'briefcase':return <svg {...props}><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>;
    case 'user':return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>;
    case 'image':return <svg {...props}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m5 18 5-5 4 3 3-4 3 6"/></svg>;
    default:return null;
  }
}

function SocialButtons({onClick,compact=false}:{onClick:(kind:'linkedin'|'github')=>void;compact?:boolean}){
  return <div className={compact?'footer-social':'hero-social'} aria-label="Redes sociais">
    {socialKeys.map(key=><button className="social-chip" key={key} onClick={()=>onClick(key)} type="button">
      <Icon name={key} size={17}/>{key==='github'?'GitHub':'LinkedIn'}
    </button>)}
  </div>;
}
function TechTags({tags}:{tags:string[]}){
  return <div className="project-tags">{tags.map((tag)=><span key={tag} className={`tech-tag tech-${techFamily(tag)}`}>{tag}</span>)}</div>;
}
function SectionHeading({heading,subtitle}:{heading:string;subtitle:string}){
  return <div className="section-title centered"><h2>{heading}</h2><p className="section-subtitle">{subtitle}</p></div>;
}
function InfoCard({icon,title,items,index}:{icon:string;title:string;items:[string,string][];index:number}){
  return <article className={`info-card info-card-${index}`}>
    <div className="info-icon" aria-hidden="true">{icon}</div>
    <h4>{title}</h4>
    <ul>{items.map(([label,value],i)=><li key={i}><span>{label}</span><b>{value}</b></li>)}</ul>
  </article>;
}
function ProjectCard({project,lang,tr}:{project:PortfolioProject;lang:Locale;tr:(key:TranslationKey)=>string}){
  const demo=safeExternalUrl(project.live);const github=safeExternalUrl(project.repo);
  const style={'--project-color':/^#[0-9a-fA-F]{6}$/.test(project.projectColor)?project.projectColor:'#7a52ff'} as CSSProperties;
  const image=project.image?`/${project.image.replace(/^\//,'')}`:null;
  const action = (href:string|null,title:string,icon:string,kind:string):ReactNode => href ?
    <a className={`project-action ${kind}`} href={href} target="_blank" rel="noopener noreferrer"><Icon name={icon} size={16}/>{title}</a> :
    <button type="button" className={`project-action ${kind}`} disabled title={tr('missingLink')}><Icon name={icon} size={16}/>{title}</button>;
  return <article className="project-card" style={style}>
    <div className="project-thumb">
      {image ? <img className="project-shot" src={image} loading="lazy" decoding="async" alt={`${project.title[lang]} — captura de tela`}/>:
        <div className="project-placeholder" aria-label={tr('projectNoImage')}>
          <Icon name="image" size={22}/>
          <span className="project-placeholder-name">{project.title[lang]}</span>
          <span className="project-placeholder-sub">{tr('projectNoImage')}</span>
        </div>}
    </div>
    <div className="project-body"><h3>{project.title[lang]}</h3><p>{project.description[lang]}</p>
      <div className="project-technologies"><TechTags tags={project.tags}/></div>
    </div>
    <div className="project-actions">
      {action(demo,tr('projectVisit'),'arrow','demo')}
      {action(github,tr('projectCode'),'github','github')}
    </div>
  </article>;
}
function Hexes({level,label}:{level:number;label:string}){
  const valid=validLevel(level);
  return <div className="hex-rating" role="img" aria-label={`${label} — ${valid} / 5`}>
    {Array.from({length:5},(_,i)=><span key={i} aria-hidden="true" className={i<valid?'hex active':'hex'}/>)}
  </div>;
}

export default function App(){
  const [lang,setLang] = useState<Locale>(()=>storedChoice('portfolio-language',['pt','en'] as const,'pt'));
  const [theme,setTheme] = useState<Theme>(()=>storedChoice('portfolio-theme',THEMES,'night'));
  const [panel,setPanel] = useState<Panel>('projects');
  const [projectFilter,setProjectFilter] = useState<ProjectKind>('personal');
  const [skillCategory,setSkillCategory] = useState<SkillCategory>('frontend');
  const [navOpen,setNavOpen] = useState(false);
  const [languageOpen,setLanguageOpen] = useState(false);
  const [activeNav,setActiveNav] = useState('inicio');
  const [toast,setToast] = useState('');
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [message,setMessage] = useState('');
  const toastTimer=useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = useCallback((key:TranslationKey)=>TRANSLATIONS[lang][key], [lang]);
  const notify=useCallback((msg:string)=>{
    setToast(msg);
    if(toastTimer.current)clearTimeout(toastTimer.current);
    toastTimer.current=setTimeout(()=>setToast(''),4000);
  },[]);

  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme==='light'?'#f4f3f8':theme==='amethyst'?'#171323':'#0b0d15');
    try {localStorage.setItem('portfolio-theme',theme)}catch{/* disabled storage */}
  },[theme]);
  useEffect(()=>{
    document.documentElement.lang=lang==='pt'?'pt-BR':'en';
    document.title=lang==='pt'?'Adriano Barnard — Desenvolvedor Front-end':'Adriano Barnard — Front-end Developer';
    try{localStorage.setItem('portfolio-language',lang)}catch{/* disabled storage */}
  },[lang]);
  useEffect(()=>()=>{if(toastTimer.current)clearTimeout(toastTimer.current)},[]);
  useEffect(()=>{
    if(typeof IntersectionObserver==='undefined')return;
    const observer=new IntersectionObserver(entries=>{
      const current=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(current)setActiveNav(current.target.id);
    },{threshold:[0.1,0.3,0.5],rootMargin:'-20% 0px -55% 0px'});
    ['inicio','sobre','portfolio','contato'].forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el)});
    return ()=>observer.disconnect();
  },[]);
  const cycleTheme=()=>setTheme(prev=>THEMES[(THEMES.indexOf(prev)+1)%THEMES.length]);
  const socialClick=(kind:'linkedin'|'github')=>{
    const url=safeExternalUrl(PROFILE[kind]);
    if(!url){notify(t('missingLink'));return;}
    window.open(url,'_blank','noopener,noreferrer');
  };
  const downloadResume=()=>{
    if(!PROFILE.resume){notify(t('resumeMissing'));return;}
    const link=document.createElement('a');link.href=PROFILE.resume;link.download='curriculo-adriano-barnard.pdf';
    if(PROFILE.resume.startsWith('https://')){link.target='_blank';link.rel='noopener noreferrer';}
    document.body.appendChild(link);link.click();link.remove();
  };
  const onContact=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if(!name.trim() || !validEmail || !message.trim()){notify(t('invalidForm'));return;}
    const body=`${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    if(PROFILE.email){
      location.href=`mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent('Contato pelo portfólio — '+name.trim())}&body=${encodeURIComponent(body)}`;
      return;
    }
    // No form backend configured: do not imply the message was sent.
    if(navigator.clipboard?.writeText){
      void navigator.clipboard.writeText(body).then(()=>notify(t('copiedMessage'))).catch(()=>notify(t('missingEmail')));
    }else notify(t('missingEmail'));
  };
  const nav=[['inicio','navHome'],['sobre','navAbout'],['portfolio','navPortfolio'],['contato','navContact']] as const;
  const aboutItems:[string,[string,string][]][] = [
    [t('aboutCard1Title'),[[t('aboutCard1A'),t('aboutCard1ALabel')],[t('aboutCard1B'),t('aboutCard1BLabel')],[t('aboutCard1C'),t('aboutCard1CLabel')]]],
    [t('aboutCard2Title'),[[t('aboutCard2A'),t('aboutCard2ALabel')],[t('aboutCard2B'),t('aboutCard2BLabel')],[t('aboutCard2C'),t('aboutCard2CLabel')]]],
    [t('aboutCard3Title'),[[t('aboutCard3A'),t('aboutCard3ALabel')],[t('aboutCard3B'),t('aboutCard3BLabel')],[t('aboutCard3C'),t('aboutCard3CLabel')]]]
  ];
  const skillLabel=(key:SkillCategory)=>key==='language'?t('skillCategoryLanguages'):key==='dev'?t('skillCategoryTools'):key==='ai'?'IA':key.charAt(0).toUpperCase()+key.slice(1);

  return <>
    <header className="site-header" id="topo">
      <div className="container nav-wrap">
        <a href="#inicio" className="brand" aria-label="AB — início"><span className="brand-monogram">A<span>B</span></span></a>
        <nav className={navOpen?'main-nav open':'main-nav'} aria-label={lang==='pt'?'Navegação principal':'Main navigation'}>
          {nav.map(([id,key])=><a key={id} href={`#${id}`} className={activeNav===id?'nav-link active':'nav-link'} onClick={()=>setNavOpen(false)}>{t(key)}</a>)}
        </nav>
        <div className="nav-actions">
          <button type="button" className="icon-btn" onClick={cycleTheme} title={lang==='pt'?'Alternar tema':'Change theme'} aria-label={lang==='pt'?'Alternar tema':'Change theme'}><Icon name={theme==='night'?'moon':theme==='light'?'sun':'palette'} size={19}/></button>
          <div className="lang-select">
            <button className="lang-trigger" type="button" aria-expanded={languageOpen} aria-haspopup="true" onClick={()=>setLanguageOpen(v=>!v)}>
              <span aria-hidden="true">{lang==='pt'?'🇧🇷':'🇬🇧'}</span><span className="lang-code">{lang.toUpperCase()}</span><span className="chevron">⌄</span>
            </button>
            {languageOpen&&<div className="lang-menu">
              <button className="lang-option" type="button" onClick={()=>{setLang('pt');setLanguageOpen(false)}}><span>🇧🇷</span>Português</button>
              <button className="lang-option" type="button" onClick={()=>{setLang('en');setLanguageOpen(false)}}><span>🇬🇧</span>English</button>
            </div>}
          </div>
          <button type="button" className="icon-btn mobile-toggle" aria-expanded={navOpen} onClick={()=>setNavOpen(v=>!v)} aria-label={navOpen?'Fechar menu':'Abrir menu'}><Icon name={navOpen?'close':'menu'} size={21}/></button>
        </div>
      </div>
    </header>
    <main>
      <section className="section hero" id="inicio"><div className="container hero-grid">
        <div className="hero-copy">
          <p className="mini-label">{t('heroMini')}</p>
          <h1><span>{t('heroHello')}</span><span className="accent-line">{t('heroRole')}</span></h1>
          <p className="hero-text">{t('heroText')}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#portfolio">{t('heroPrimary')}<Icon name="arrow"/></a>
            <a className="btn btn-secondary" href="#contato">{t('heroSecondary')}<Icon name="arrow-right"/></a>
          </div>
          <SocialButtons onClick={socialClick}/>
        </div>
        <div className="hero-visual" aria-hidden="true"><div className="code-card"><div className="code-dots"><i/><i/><i/></div>
          <pre>{`const developer = {\n  name: "Adriano Barnard",\n  role: "Front-end",\n  stack: ["React", "TypeScript"],\n  focus: "UI & UX"\n};`}</pre></div>
        </div>
      </div></section>
      <section className="section about-section" id="sobre"><div className="container">
        <SectionHeading heading={t('aboutHeading')} subtitle={t('aboutSub')}/>
        <div className="about-top">
          <div className="about-avatar"><div className="avatar-ring"><div className="avatar-core"><Icon name="image" size={50}/></div></div></div>
          <div className="about-main"><h3>{t('aboutName')} <span className="gradient-text">{t('aboutSurname')}</span></h3>
            <strong className="about-role">{t('aboutRole')}</strong><p>{t('aboutText')}</p>
            <button className="btn btn-primary about-button" type="button" onClick={downloadResume}><Icon name="download"/>{t('aboutCta')}</button>
          </div>
        </div>
        <div className="about-cards">{aboutItems.map(([title,items],i)=><InfoCard key={title} title={title} items={items} index={i} icon={['▣','◈','◎'][i]}/>)}</div>
      </div></section>
      <section className="section portfolio-section" id="portfolio"><div className="container">
        <SectionHeading heading={t('portfolioHeading')} subtitle={t('portfolioSub')}/>
        <div className="portfolio-switch" role="tablist" aria-label="Portfólio">
          {(['projects','experience','skills'] as const).map((key)=><button type="button" key={key} role="tab" aria-selected={panel===key} className={panel===key?'portfolio-tab active':'portfolio-tab'} onClick={()=>setPanel(key)}>{t(key==='projects'?'portfolioTabProjects':key==='experience'?'portfolioTabExperience':'portfolioTabSkills')}</button>)}
        </div>
        {panel==='projects'&&<div className="portfolio-panel" role="tabpanel">
          <div className="project-filters" role="group" aria-label={lang==='pt'?'Tipo de projeto':'Project type'}>
            {(['company','personal'] as const).map(key=><button type="button" key={key} aria-pressed={projectFilter===key} className={projectFilter===key?'filter-btn active':'filter-btn'} onClick={()=>setProjectFilter(key)}><Icon name={key==='company'?'briefcase':'user'} size={16}/>{t(key)}</button>)}
          </div>
          <div className="project-grid">
            {PROJECTS[projectFilter].length===0?<div className="project-empty"><h3>{t('emptyCompanyTitle')}</h3><p>{t('emptyCompanyText')}</p></div>:
              PROJECTS[projectFilter].map(project=><ProjectCard key={project.title.pt} project={project} lang={lang} tr={t}/>)}
          </div>
        </div>}
        {panel==='experience'&&<div className="portfolio-panel" role="tabpanel"><div className="roadmap">
          {EXPERIENCE.map(item=><article className="road-item" key={item.title.pt}>
            <span className="road-date">{item.date[lang]}</span><h3>{item.title[lang]}</h3><p className="road-role">{item.role[lang]}</p><p>{item.description[lang]}</p>
            <ul className="road-points">{item.points[lang].map(point=><li key={point}>{point}</li>)}</ul>
            <div className="road-tech">{item.tech.map(tag=><span key={tag}>{tag}</span>)}</div>
          </article>)}
        </div></div>}
        {panel==='skills'&&<div className="portfolio-panel" role="tabpanel">
          <div className="skill-categories" role="tablist" aria-label={lang==='pt'?'Categorias das habilidades':'Skill categories'}>
            {skillSections.map(key=><button type="button" role="tab" key={key} aria-selected={skillCategory===key} className={skillCategory===key?`skill-tab active category-${key}`:`skill-tab category-${key}`} onClick={()=>setSkillCategory(key)}><span className="category-dot"/>{skillLabel(key)}</button>)}
          </div>
          <div className="skills-grid" data-category={skillCategory} role="tabpanel">
            {SKILLS[skillCategory].map(item=><article className="skill-card" key={item.name}>
              <div className="skill-card-info"><h4>{item.name}</h4><p>{item.desc[lang]}</p></div>
              <Hexes level={item.level} label={`${item.name} — ${t('skillLevelLabel')}`}/>
            </article>)}
          </div>
          <p className="skills-disclaimer">{t('skillsDisclaimer')}</p>
        </div>}
      </div></section>
      <section className="section contact-section" id="contato"><div className="container contact-grid">
        <form className="contact-form-card" onSubmit={onContact}>
          <label htmlFor="formName">{t('formName')}</label><input id="formName" value={name} onChange={e=>setName(e.target.value)} placeholder={t('formNamePlaceholder')} autoComplete="name" maxLength={80} required/>
          <label htmlFor="formEmail">{t('formEmail')}</label><input id="formEmail" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder={t('formEmailPlaceholder')} autoComplete="email" maxLength={160} required/>
          <label htmlFor="formMessage">{t('formMessage')}</label><textarea id="formMessage" value={message} onChange={e=>setMessage(e.target.value)} placeholder={t('formMessagePlaceholder')} rows={7} maxLength={2500} required/>
          <button type="submit" className="btn btn-primary full"><Icon name="mail"/>{t('formButton')}</button>
        </form>
        <aside className="contact-side-card"><h3>{t('contactTitle')}</h3><p>{t('contactText')}</p>
          <div className="contact-links">{socialKeys.map(key=><button type="button" key={key} className="contact-link" onClick={()=>socialClick(key)}>
            <span className="contact-icon"><Icon name={key} size={19}/></span><span><strong>{key==='github'?'GitHub':'LinkedIn'}</strong><small>{PROFILE[key] || (key==='github'?'/seu-usuario':'/in/seu-perfil')}</small></span>
          </button>)}</div>
          <p className="contact-mail">{t('contactMailLabel')} <a href={PROFILE.email?`mailto:${PROFILE.email}`:undefined}>{PROFILE.email || 'seuemail@exemplo.com'}</a></p>
        </aside>
      </div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner">
      <a href="#inicio" className="brand" aria-label="AB — início"><span className="brand-monogram">A<span>B</span></span></a>
      <SocialButtons onClick={socialClick} compact/>
      <a href="#topo" className="back-top">{t('backTop')}</a>
    </div></footer>
    <div className={toast?'toast visible':'toast'} role="status" aria-live="polite">{toast}</div>
  </>;
}
