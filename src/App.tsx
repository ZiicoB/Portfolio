import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import {
  EXPERIENCE, PROFILE, PREVIOUS_CASES, PROJECTS, SKILLS, THEMES, TRANSLATIONS,
  resolveAssetUrl, techFamily, validLevel,
  type Locale, type Panel, type ProjectKind, type ProjectViewMode, type SkillCategory,
  type Localized, type Theme, type TranslationKey, type PortfolioProject
} from './data';
import { ChapterRail, scrollToChapterAligned, type ChapterItem } from './ChapterRail';
import { HCaptchaWidget } from './HCaptchaWidget';
import { HeroStudioPanel } from './HeroStudioPanel';
import { ProjectCasePage } from './ProjectCasePage';
import { ProjectShowcaseVisual } from './ProjectShowcaseVisual';
import { ProjectTags } from './ProjectTags';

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
function Icon({name,size=18,brand=false}:{name:string;size?:number;brand?:boolean}){
  const props = {width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,'aria-hidden':true as const};
  switch(name){
    case 'send': return <svg {...props}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
    case 'layers': return <svg {...props}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>;
    case 'github':
      if (brand) {
        return (
          <svg {...props} stroke="none" className="brand-icon-github">
            <circle cx="12" cy="11.6" r="9.4" fill="#ffffff" />
            <path fill="#181717" d="M12 .85a11.15 11.15 0 0 0-3.525 21.728c.557.102.761-.243.761-.539 0-.266-.01-.97-.015-1.906-3.097.673-3.75-1.493-3.75-1.493-.507-1.29-1.237-1.635-1.237-1.635-1.01-.69.076-.677.076-.677 1.118.079 1.706 1.148 1.706 1.148.994 1.703 2.607 1.211 3.242.927.101-.72.39-1.211.709-1.488-2.472-.281-5.072-1.236-5.072-5.509 0-1.217.436-2.211 1.147-2.991-.116-.282-.497-1.415.11-2.951 0 0 .935-.299 3.066 1.142A10.69 10.69 0 0 1 12 6.224c.949.005 1.904.129 2.795.376 2.13-1.441 3.064-1.142 3.064-1.142.609 1.536.227 2.669.112 2.95.713.781 1.145 1.775 1.145 2.992 0 4.283-2.604 5.224-5.084 5.5.4.346.754 1.027.754 2.07 0 1.497-.014 2.704-.014 3.07 0 .3.2.647.767.537A11.15 11.15 0 0 0 12 .85Z" />
          </svg>
        );
      }
      return <svg {...props} fill="currentColor" stroke="none"><path d="M12 .85a11.15 11.15 0 0 0-3.525 21.728c.557.102.761-.243.761-.539 0-.266-.01-.97-.015-1.906-3.097.673-3.75-1.493-3.75-1.493-.507-1.29-1.237-1.635-1.237-1.635-1.01-.69.076-.677.076-.677 1.118.079 1.706 1.148 1.706 1.148.994 1.703 2.607 1.211 3.242.927.101-.72.39-1.211.709-1.488-2.472-.281-5.072-1.236-5.072-5.509 0-1.217.436-2.211 1.147-2.991-.116-.282-.497-1.415.11-2.951 0 0 .935-.299 3.066 1.142A10.69 10.69 0 0 1 12 6.224c.949.005 1.904.129 2.795.376 2.13-1.441 3.064-1.142 3.064-1.142.609 1.536.227 2.669.112 2.95.713.781 1.145 1.775 1.145 2.992 0 4.283-2.604 5.224-5.084 5.5.4.346.754 1.027.754 2.07 0 1.497-.014 2.704-.014 3.07 0 .3.2.647.767.537A11.15 11.15 0 0 0 12 .85Z" /></svg>;
    case 'linkedin':
      if (brand) {
        return (
          <svg {...props} stroke="none" className="brand-icon-linkedin">
            <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#ffffff" />
            <path fill="#0A66C2" d="M20.5 2H3.5C2.67 2 2 2.67 2 3.5v17C2 21.33 2.67 22 3.5 22h17c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5ZM8 18.5H5V9h3v9.5ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18.5h-3V14c0-1.07-.02-2.44-1.49-2.44-1.5 0-1.73 1.16-1.73 2.36v4.58h-3V9h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.46 2 3.46 4.6v5.16Z"/>
          </svg>
        );
      }
      return <svg {...props} fill="currentColor" stroke="none"><path d="M20.5 2H3.5C2.67 2 2 2.67 2 3.5v17C2 21.33 2.67 22 3.5 22h17c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5ZM8 18.5H5V9h3v9.5ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18.5h-3V14c0-1.07-.02-2.44-1.49-2.44-1.5 0-1.73 1.16-1.73 2.36v4.58h-3V9h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.46 2 3.46 4.6v5.16Z"/></svg>;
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
    case 'list':return <svg {...props}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none"/></svg>;
    case 'grid':return <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
    default:return null;
  }
}





function translated(key: TranslationKey): Localized {
  return { pt: TRANSLATIONS.pt[key], en: TRANSLATIONS.en[key], es: TRANSLATIONS.es[key], fr: TRANSLATIONS.fr[key] };
}

// The grid takes the height of the longest translation at the current width.
function SizedText({ text, lang }: { text: Localized; lang: Locale }) {
  const current = text[lang] ?? text.pt;
  const alternatives = [...new Set(Object.values(text).filter((value): value is string => typeof value === 'string'))].filter(value => value !== current);
  if (!alternatives.length) return <>{current}</>;
  return <span className="localized-text">
    <span>{current}</span>
    {alternatives.map(value => <span key={value} aria-hidden="true" className="text-measure">{value}</span>)}
  </span>;
}

function SectionHeading({ heading }: { heading: string }) {
  return <div className="section-title centered"><h2>{heading}</h2></div>;
}
function InfoCard({icon,title,items,index,lang}:{icon:string;title:TranslationKey;items:[TranslationKey,TranslationKey][];index:number;lang:Locale}){
  return <article className={`info-card info-card-${index}`}>
    <div className="info-card-top">
      <div className="info-icon" aria-hidden="true"><Icon name={icon} size={18}/></div>
      <span className="info-card-num">0{index + 1}</span>
    </div>
    <h4><SizedText text={translated(title)} lang={lang} /></h4>
    <ul>{items.map(([label,value],i)=><li key={i}><span><SizedText text={translated(label)} lang={lang} /></span><b><SizedText text={translated(value)} lang={lang} /></b></li>)}</ul>
  </article>;
}
function ProjectCard({
  project,
  index,
  lang,
  tr,
  onOpenDetails,
}: {
  project: PortfolioProject;
  index: number;
  lang: Locale;
  tr: (key: TranslationKey) => string;
  onOpenDetails: (slug: string) => void;
}) {
  const github = safeExternalUrl(project.repo);
  const reversed = index % 2 === 1;
  const style = {
    '--project-color': /^#[0-9a-fA-F]{6}$/.test(project.projectColor) ? project.projectColor : '#7a52ff',
  } as CSSProperties;
  const l = (value: { pt: string; en: string; fr?: string; es?: string }) => value[lang] || value.pt;

  return (
    <article
      id={`projeto-${project.slug}`}
      className={reversed ? 'showcase-card is-reversed' : 'showcase-card'}
      style={style}
    >
      <div className="showcase-copy">
        <span className="showcase-index">{project.indexLabel}</span>
        <h3 className="showcase-title"><SizedText text={project.title} lang={lang} /></h3>
        <p className="showcase-qualifier"><SizedText text={'qualifier' in project ? project.qualifier : project.subtitle} lang={lang} /></p>
        <p className="showcase-desc"><SizedText text={project.description} lang={lang} /></p>

        {'spine' in project && <>
        <div className="showcase-stat">
          <span className="showcase-stat-num">{project.highlightValue}</span>
          <p><SizedText text={project.highlightText} lang={lang} /></p>
        </div>

        <div className="showcase-meta">
          <div>
            <span className="showcase-meta-label">{tr('caseProblemLabel')}</span>
            <p><SizedText text={project.problemLine} lang={lang} /></p>
          </div>
        </div>
        </>}

        <ProjectTags tags={project.tags} label={tr('caseStackLabel')} />

        <div className="showcase-actions">
          <button
            type="button"
            className="btn btn-primary showcase-btn-details"
            onClick={() => onOpenDetails(project.slug)}
          >
            <SizedText text={translated('projectDetails')} lang={lang} />
            <Icon name="arrow-right" size={16} />
          </button>

          {github ? (
            <a
              className="btn btn-outline showcase-btn-github"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" size={16} />
              {tr('projectCode')}
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-outline showcase-btn-github"
              disabled
              title={tr('missingLink')}
            >
              <Icon name="github" size={16} />
              {tr('projectCode')}
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        className="showcase-media"
        onClick={() => onOpenDetails(project.slug)}
        aria-label={`${tr('projectDetails')}: ${l(project.title)}`}
      >
        <ProjectShowcaseVisual project={project} lang={lang} />
      </button>
    </article>
  );
}

function CompactProjectCard({
  project,
  lang,
  tr,
  onOpenDetails,
}: {
  project: PortfolioProject;
  lang: Locale;
  tr: (key: TranslationKey) => string;
  onOpenDetails: (slug: string) => void;
}) {
  const github = safeExternalUrl(project.repo);
  const style = {
    '--project-color': /^#[0-9a-fA-F]{6}$/.test(project.projectColor) ? project.projectColor : '#7a52ff',
  } as CSSProperties;
  const l = (value: { pt: string; en: string; fr?: string; es?: string }) => value[lang] || value.pt;

  return (
    <article className="project-card" style={style}>
      <button
        type="button"
        className="project-thumb project-thumb-btn"
        onClick={() => onOpenDetails(project.slug)}
        aria-label={`${tr('projectDetails')}: ${l(project.title)}`}
      >
        <ProjectShowcaseVisual project={project} lang={lang} compact />
      </button>
      <div className="project-body">
        <div className="project-card-head">
          <span className="showcase-index">{project.indexLabel}</span>
          {'statusKind' in project && <span className={`case-status-badge is-${project.statusKind}`}>
            <i aria-hidden="true" />
            <SizedText text={project.statusLabel} lang={lang} />
          </span>}
        </div>
        <h3><SizedText text={project.title} lang={lang} /></h3>
        <p><SizedText text={project.description} lang={lang} /></p>
        <div className="project-technologies">
          <ProjectTags tags={project.tags} label={tr('caseStackLabel')} />
        </div>
      </div>
      <div className="project-actions">
        <button
          type="button"
          className="project-action demo"
          onClick={() => onOpenDetails(project.slug)}
        >
          <Icon name="arrow-right" size={16} />
          <SizedText text={translated('projectDetails')} lang={lang} />
        </button>
        {github ? (
          <a
            className="project-action github"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" size={16} />
            {tr('projectCode')}
          </a>
        ) : (
          <button
            type="button"
            className="project-action github"
            disabled
            title={tr('missingLink')}
          >
            <Icon name="github" size={16} />
            {tr('projectCode')}
          </button>
        )}
      </div>
    </article>
  );
}
function Hexes({level,label}:{level:number;label:string}){
  const valid=validLevel(level);
  return <div className="hex-rating" role="img" aria-label={`${label} — ${valid} / 5`}>
    {Array.from({length:5},(_,i)=><span key={i} aria-hidden="true" className={i<valid?'hex active':'hex'}/>)}
  </div>;
}

function readProjectSlugFromUrl(): string | null {
  const hashMatch = window.location.hash.match(/^#\/projeto\/([^/]+)\/?$/);
  if (hashMatch) return decodeURIComponent(hashMatch[1]);
  const pathMatch = window.location.pathname.match(/\/projeto\/([^/]+)\/?$/);
  return pathMatch ? decodeURIComponent(pathMatch[1]) : null;
}

export default function App(){
  const [lang,setLang] = useState<Locale>(()=>storedChoice('portfolio-language',['pt','en','fr','es'] as const,'en'));
  const [theme,setTheme] = useState<Theme>(()=>storedChoice('portfolio-theme',THEMES,'mist'));
  const [activeSlug,setActiveSlug] = useState<string | null>(() => readProjectSlugFromUrl());
  const [panel,setPanel] = useState<Panel>('projects');
  const [projectFilter,setProjectFilter] = useState<ProjectKind>('personal');
  const [projectViewMode,setProjectViewMode] = useState<ProjectViewMode>('card');
  const [skillCategory,setSkillCategory] = useState<SkillCategory>('frontend');
  const [navOpen,setNavOpen] = useState(false);
  const [languageOpen,setLanguageOpen] = useState(false);
  const [activeNav,setActiveNav] = useState('inicio');
  const [activeChapter,setActiveChapter] = useState('inicio');
  const [toast,setToast] = useState('');
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [message,setMessage] = useState('');
  const [botcheck,setBotcheck] = useState('');
  const [sending,setSending] = useState(false);
  const [showCaptcha,setShowCaptcha] = useState(false);
  const [captchaToken,setCaptchaToken] = useState('');
  const [captchaReset,setCaptchaReset] = useState(0);
  const [contactFeedback,setContactFeedback] = useState<{kind:'success'|'error';text:string}|null>(null);
  const toastTimer=useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = useCallback((key:TranslationKey)=>TRANSLATIONS[lang][key], [lang]);
  const notify=useCallback((msg:string)=>{
    setToast(msg);
    if(toastTimer.current)clearTimeout(toastTimer.current);
    toastTimer.current=setTimeout(()=>setToast(''),4000);
  },[]);

  const allProjects = useMemo(() => [...PROJECTS.personal, ...PROJECTS.company], []);
  const activeProjectIndex = activeSlug ? allProjects.findIndex(p => p.slug === activeSlug) : -1;
  const activeProject = activeProjectIndex >= 0 ? allProjects[activeProjectIndex] : PREVIOUS_CASES.find(project => project.slug === activeSlug) ?? null;
  const nextProject = activeProjectIndex >= 0
    ? allProjects[(activeProjectIndex + 1) % allProjects.length]
    : allProjects[0];

  const openProject = useCallback((slug: string) => {
    window.history.pushState({ slug }, '', `${import.meta.env.BASE_URL}#/projeto/${encodeURIComponent(slug)}`);
    setActiveSlug(slug);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goHome = useCallback((sectionId?: string) => {
    const base = import.meta.env.BASE_URL;
    const targetUrl = sectionId ? `${base}#${sectionId}` : base;
    window.history.pushState({}, '', targetUrl);
    setActiveSlug(null);
    setNavOpen(false);
    if (sectionId) {
      setActiveNav(sectionId);
      setActiveChapter(sectionId);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scrollToChapterAligned(sectionId);
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const syncFromUrl = () => setActiveSlug(readProjectSlugFromUrl());
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    if (!showCaptcha) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !sending) {
        setShowCaptcha(false);
        setCaptchaToken('');
        setContactFeedback(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCaptcha, sending]);

  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme==='light'?'#e6e8f0':theme==='mist'?'#56585d':'#0e091d');
    try {localStorage.setItem('portfolio-theme',theme)}catch{/* disabled storage */}
  },[theme]);
  useEffect(()=>{
    document.documentElement.lang=lang==='pt'?'pt-BR':lang;
    if (activeProject) {
      document.title = `${activeProject.title[lang] || activeProject.title.pt} · Adriano Barnard`;
    } else {
      document.title = 'Adriano Barnard — ' + TRANSLATIONS[lang].heroRole;
    }
    try{localStorage.setItem('portfolio-language',lang)}catch{/* disabled storage */}
  },[lang, activeProject]);
  useEffect(()=>()=>{if(toastTimer.current)clearTimeout(toastTimer.current)},[]);
  const homeChapters: ChapterItem[] = useMemo(() => {
    const base: ChapterItem[] = [
      { id: 'inicio', num: '01', label: t('chapterHome') },
      { id: 'sobre', num: '02', label: t('chapterAbout') },
      { id: 'portfolio', num: '03', label: t('chapterPortfolio') },
    ];
    if (panel === 'projects' && projectViewMode === 'list' && PROJECTS[projectFilter].length > 0) {
      for (const project of PROJECTS[projectFilter]) {
        base.push({
          id: `projeto-${project.slug}`,
          num: project.indexLabel,
          label: project.title[lang] || project.title.pt,
          isSub: true,
        });
      }
    }
    base.push({ id: 'contato', num: '04', label: t('chapterContact') });
    return base;
  }, [t, panel, projectViewMode, projectFilter, lang]);

  useEffect(()=>{
    if(activeProject)return;
    const chapterIds = homeChapters.map(c => c.id);
    let rafId = 0;
    const computeActiveSection = () => {
      rafId = 0;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveNav('contato');
        setActiveChapter('contato');
        return;
      }
      const probeY = Math.max(160, window.innerHeight * 0.36);
      let current = chapterIds[0] ?? 'inicio';
      for (const id of chapterIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = id;
        }
      }
      setActiveChapter(current);
      setActiveNav(current.startsWith('projeto-') ? 'portfolio' : current);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeActiveSection);
    };
    computeActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  },[activeProject, homeChapters]);

  const scrollToHomeSection = useCallback((id: string) => {
    setActiveChapter(id);
    setActiveNav(id.startsWith('projeto-') ? 'portfolio' : id);
    scrollToChapterAligned(id);
  }, []);
  const cycleTheme=()=>setTheme(prev=>THEMES[(THEMES.indexOf(prev)+1)%THEMES.length]);
  const socialClick=(kind:'linkedin'|'github')=>{
    const url=safeExternalUrl(PROFILE[kind]);
    if(!url){notify(t('missingLink'));return;}
    window.open(url,'_blank','noopener,noreferrer');
  };
  const downloadResume=()=>{
    const resumeUrl = resolveAssetUrl(PROFILE.resume);
    if(!resumeUrl){notify(t('resumeMissing'));return;}
    const link=document.createElement('a');link.href=resumeUrl;link.download='curriculo-adriano-barnard.pdf';
    if(/^https?:\/\//i.test(resumeUrl)){link.target='_blank';link.rel='noopener noreferrer';}
    document.body.appendChild(link);link.click();link.remove();
  };
  const submitWeb3Forms = async (token: string) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!trimmedName || !validEmail || !trimmedMessage) {
      const msg = t('invalidForm');
      setContactFeedback({ kind: 'error', text: msg });
      notify(msg);
      return;
    }
    if (botcheck || sending) return;
    if (PROFILE.hcaptchaSitekey && !token) {
      const msg = t('captchaRequired');
      setShowCaptcha(true);
      setContactFeedback({ kind: 'error', text: msg });
      notify(msg);
      return;
    }

    setSending(true);
    setContactFeedback(null);
    try {
      const payload: Record<string, unknown> = {
        access_key: PROFILE.web3formsKey,
        subject: `Contato pelo portfólio — ${trimmedName}`,
        from_name: trimmedName,
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
        botcheck: false,
      };
      if (token) {
        payload['h-captcha-response'] = token;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { success?: boolean };
      if (response.ok && data.success) {
        const okMsg = t('formSent');
        setName('');
        setEmail('');
        setMessage('');
        setCaptchaToken('');
        setShowCaptcha(false);
        setContactFeedback({ kind: 'success', text: okMsg });
        notify(okMsg);
      } else {
        const errMsg = t('formError');
        setCaptchaToken('');
        setCaptchaReset((n) => n + 1);
        setContactFeedback({ kind: 'error', text: errMsg });
        notify(errMsg);
      }
    } catch {
      const errMsg = t('formError');
      setCaptchaToken('');
      setCaptchaReset((n) => n + 1);
      setContactFeedback({ kind: 'error', text: errMsg });
      notify(errMsg);
    } finally {
      setSending(false);
    }
  };

  const onContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!trimmedName || !validEmail || !trimmedMessage) {
      const msg = t('invalidForm');
      setContactFeedback({ kind: 'error', text: msg });
      notify(msg);
      return;
    }
    if (PROFILE.web3formsKey) {
      if (PROFILE.hcaptchaSitekey && !captchaToken) {
        if (!showCaptcha) {
          setShowCaptcha(true);
          setContactFeedback(null);
          return;
        }
        const msg = t('captchaRequired');
        setContactFeedback({ kind: 'error', text: msg });
        notify(msg);
        return;
      }
      await submitWeb3Forms(captchaToken);
      return;
    }
    const body = `${trimmedName} <${trimmedEmail}>\n\n${trimmedMessage}`;
    if (PROFILE.email) {
      location.href = `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent('Contato pelo portfólio — ' + trimmedName)}&body=${encodeURIComponent(body)}`;
      return;
    }
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(body).then(() => notify(t('copiedMessage'))).catch(() => notify(t('missingEmail')));
    } else notify(t('missingEmail'));
  };
  const nav=[['inicio','navHome'],['sobre','navAbout'],['portfolio','navPortfolio'],['contato','navContact']] as const;
  const aboutItems:[TranslationKey,[TranslationKey,TranslationKey][]][] = [
    ['aboutCard1Title',[['aboutCard1A','aboutCard1ALabel'],['aboutCard1B','aboutCard1BLabel'],['aboutCard1C','aboutCard1CLabel']]],
    ['aboutCard2Title',[['aboutCard2A','aboutCard2ALabel'],['aboutCard2B','aboutCard2BLabel'],['aboutCard2C','aboutCard2CLabel']]],
    ['aboutCard3Title',[['aboutCard3A','aboutCard3ALabel'],['aboutCard3B','aboutCard3BLabel'],['aboutCard3C','aboutCard3CLabel']]]
  ];
  const skillLabel = (key: SkillCategory) => {
    if (key === 'dev' || key === 'language') {
      return <SizedText lang={lang} text={translated(key === 'dev' ? 'skillCategoryTools' : 'skillCategoryLanguages')} />;
    }
    if (key === 'ai') return <SizedText lang={lang} text={{ pt: 'IA', en: 'AI', fr: 'IA', es: 'IA' }} />;
    return key.charAt(0).toUpperCase() + key.slice(1);
  };

  return <>
    <header className="navbar site-header" id="topo">
      <div className="navbar-inner nav-wrap">
        <div className="navbar-logo">
          <a
            href="#inicio"
            className="brand"
            aria-label="AB — início"
            onClick={(e) => {
              e.preventDefault();
              goHome('inicio');
            }}
          >
            <span className="brand-monogram">A<span>B</span></span>
          </a>
        </div>
        <nav className={navOpen ? 'navbar-menu main-nav open' : 'navbar-menu main-nav'} aria-label={lang==='pt'?'Navegação principal':'Main navigation'}>
          {nav.map(([id,key])=>{
            const isCurrent = (!activeProject && activeNav === id) || (Boolean(activeProject) && id === 'portfolio');
            return (
              <a
                key={id}
                href={`#${id}`}
                className={isCurrent ? 'nav-link active' : 'nav-link'}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={(e)=>{
                  e.preventDefault();
                  goHome(id);
                }}
              >
                {t(key)}
              </a>
            );
          })}
        </nav>
        <div className="navbar-actions nav-actions">
          <div className="lang-select">
            <button
              className="lang-trigger flag-only-trigger"
              type="button"
              aria-expanded={languageOpen}
              aria-haspopup="true"
              onClick={() => setLanguageOpen(v => !v)}
              title={lang === 'pt' ? 'Mudar idioma' : 'Change language'}
            >
              <span className="flag-icon" aria-hidden="true">
                {lang === 'en' ? (<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#012169"/><path d="M0 0L20 15M20 0L0 15" stroke="#FFFFFF" strokeWidth="2.2"/><path d="M0 0L20 15M20 0L0 15" stroke="#C8102E" strokeWidth="1.2"/><path d="M10 0V15M0 7.5H20" stroke="#FFFFFF" strokeWidth="4.2"/><path d="M10 0V15M0 7.5H20" stroke="#C8102E" strokeWidth="2.4"/></svg>) : lang === 'fr' ? (<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#FFFFFF"/><rect width="6.6" height="15" rx="1" fill="#002395"/><rect x="13.4" width="6.6" height="15" rx="1" fill="#ED2939"/></svg>) : lang === 'es' ? (<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#AA151B"/><rect y="3.75" width="20" height="7.5" fill="#F1BF00"/><circle cx="5.5" cy="7.5" r="1.5" fill="#AA151B"/></svg>) : (<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#009C3B"/><path d="M10 2L18 7.5L10 13L2 7.5Z" fill="#FFDF00"/><circle cx="10" cy="7.5" r="3" fill="#002776"/></svg>)}
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={languageOpen ? 'chevron-svg open' : 'chevron-svg'}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {languageOpen && (
              <div className="lang-menu" role="menu">
                <button
                  className={lang === 'en' ? 'lang-option active' : 'lang-option'}
                  type="button"
                  onClick={() => { setLang('en'); setLanguageOpen(false); }}
                >
                  <span className="lang-flag">{<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#012169"/><path d="M0 0L20 15M20 0L0 15" stroke="#FFFFFF" strokeWidth="2.2"/><path d="M0 0L20 15M20 0L0 15" stroke="#C8102E" strokeWidth="1.2"/><path d="M10 0V15M0 7.5H20" stroke="#FFFFFF" strokeWidth="4.2"/><path d="M10 0V15M0 7.5H20" stroke="#C8102E" strokeWidth="2.4"/></svg>}</span>
                  <span className="lang-name">Inglês</span>
                </button>
                <button
                  className={lang === 'fr' ? 'lang-option active' : 'lang-option'}
                  type="button"
                  onClick={() => { setLang('fr'); setLanguageOpen(false); }}
                >
                  <span className="lang-flag">{<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#FFFFFF"/><rect width="6.6" height="15" rx="1" fill="#002395"/><rect x="13.4" width="6.6" height="15" rx="1" fill="#ED2939"/></svg>}</span>
                  <span className="lang-name">Francês</span>
                </button>
                <button
                  className={lang === 'es' ? 'lang-option active' : 'lang-option'}
                  type="button"
                  onClick={() => { setLang('es'); setLanguageOpen(false); }}
                >
                  <span className="lang-flag">{<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#AA151B"/><rect y="3.75" width="20" height="7.5" fill="#F1BF00"/><circle cx="5.5" cy="7.5" r="1.5" fill="#AA151B"/></svg>}</span>
                  <span className="lang-name">Espanhol</span>
                </button>
                <button
                  className={lang === 'pt' ? 'lang-option active' : 'lang-option'}
                  type="button"
                  onClick={() => { setLang('pt'); setLanguageOpen(false); }}
                >
                  <span className="lang-flag">{<svg width="20" height="15" viewBox="0 0 20 15" fill="none" className="flag-svg"><rect width="20" height="15" rx="2" fill="#009C3B"/><path d="M10 2L18 7.5L10 13L2 7.5Z" fill="#FFDF00"/><circle cx="10" cy="7.5" r="3" fill="#002776"/></svg>}</span>
                  <span className="lang-name">Português</span>
                </button>
              </div>
            )}
          </div>
          <button type="button" className="icon-btn theme-toggle-btn" onClick={cycleTheme} title={lang==='pt'?'Alternar tema':'Change theme'} aria-label={lang==='pt'?'Alternar tema':'Change theme'}>
            <Icon name={theme==='night'?'moon':theme==='light'?'sun':'palette'} size={19}/>
          </button>
          <button type="button" className="icon-btn mobile-toggle" aria-expanded={navOpen} onClick={()=>setNavOpen(v=>!v)} aria-label={navOpen?'Fechar menu':'Abrir menu'}><Icon name={navOpen?'close':'menu'} size={21}/></button>
        </div>
      </div>
    </header>
    <main>
      {activeProject ? (
        <ProjectCasePage
          project={activeProject}
          nextProject={nextProject}
          lang={lang}
          tr={t}
          onBack={() => goHome('portfolio')}
          onOpenProject={openProject}
          repoUrl={safeExternalUrl(activeProject.repo)}
          liveUrl={safeExternalUrl(activeProject.live)}
        />
      ) : (
        <>
          <section className="section hero" id="inicio"><div className="container hero-grid">
        <div className="hero-copy" data-enter="copy">
          <div className="status-badge" role="status">
            <span className="status-dot">
              <span className="status-ping" aria-hidden="true" />
            </span>
            <span>{t('heroStatus')}</span>
          </div>
          <h1 className="hero-title">
            <span className="hero-firstname">Adriano</span>
            <span className="hero-lastname">Barnard</span>
          </h1>
          <div className="hero-intro">
            <p className="hero-profession">
              <span className="hero-code-mark" aria-hidden="true">&lt;/&gt;</span>
              <SizedText text={translated('heroRole')} lang={lang} />
            </p>
            <p className="hero-summary"><SizedText text={translated('heroSummary')} lang={lang} /></p>
          </div>
          <div className="hero-cta">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToHomeSection('portfolio')}
            >
              <SizedText text={translated('heroPrimary')} lang={lang} />
              <Icon name="arrow-right" size={16} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => scrollToHomeSection('contato')}
            >
              <Icon name="send" size={16} />
              <SizedText text={translated('heroSecondary')} lang={lang} />
            </button>
          </div>
          <div className="hero-social-icons">
            {socialKeys.map(key => (
              <button
                key={key}
                type="button"
                className="hero-social-btn social-button"
                data-social={key}
                onClick={() => socialClick(key)}
                aria-label={key === 'github' ? 'GitHub' : 'LinkedIn'}
              >
                <Icon name={key} size={20} brand />
              </button>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <HeroStudioPanel
            theme={theme}
            lang={lang}
            onCycleTheme={cycleTheme}
            onOpenFeatured={() => openProject('tottemcamp')}
          />
        </div>
      </div></section>
      <section className="section about-section" id="sobre"><div className="container">
        <SectionHeading heading={t('aboutHeading')}/>
        <div className="about-top">
          <figure className="about-avatar">
            <div className="avatar-ring">
              <div className="avatar-core">
                {PROFILE.photo ? (
                  <img src={resolveAssetUrl(PROFILE.photo)} alt="" />
                ) : (
                  <div className="avatar-placeholder" aria-hidden="true"><Icon name="image" size={44} /></div>
                )}
              </div>
            </div>
            <figcaption>
              <strong className="about-name">{t('aboutName')} <span className="gradient-text">{t('aboutSurname')}</span></strong>
            </figcaption>
          </figure>
          <div className="about-main">
            <div className="localized-text">
              {(['pt', 'en', 'fr', 'es'] as const).map(locale => (
                <div key={locale} className={locale === lang ? undefined : 'text-measure'} aria-hidden={locale !== lang || undefined}>
                  {TRANSLATIONS[locale].aboutText.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="about-cards">{aboutItems.map(([title,items],i)=><InfoCard key={title} lang={lang} title={title} items={items} index={i} icon={['layers','user','briefcase'][i]}/>)}</div>
      </div></section>
      <section className="section portfolio-section" id="portfolio"><div className="container">
        <SectionHeading heading={t('portfolioHeading')}/>
        <div className="portfolio-switch" role="tablist" aria-label="Portfólio">
          {(['projects','experience','skills'] as const).map((key)=><button type="button" key={key} role="tab" aria-selected={panel===key} className={panel===key?'portfolio-tab active':'portfolio-tab'} onClick={() => {
              if (key === 'projects' && panel !== key) setProjectViewMode('card');
              setPanel(key);
            }}>{t(key==='projects'?'portfolioTabProjects':key==='experience'?'portfolioTabExperience':'portfolioTabSkills')}</button>)}
        </div>
        {panel==='projects'&&<div className="portfolio-panel" role="tabpanel">
          <div className="project-controls-row">
            <p className="project-count" aria-live="polite">
              <strong>{PROJECTS[projectFilter].length}</strong>{' '}
              {t(PROJECTS[projectFilter].length === 1 ? 'projectSingular' : 'projectPlural')}
            </p>
            <div className="project-segmented-switch" role="group" aria-label={lang==='pt'?'Tipo de projeto':'Project type'}>
              {(['company','personal'] as const).map(key=><button type="button" key={key} aria-pressed={projectFilter===key} className={projectFilter===key?'segmented-btn active':'segmented-btn'} onClick={()=>setProjectFilter(key)}>{t(key)}</button>)}
            </div>
            <div className="project-segmented-switch project-view-switch" role="group" aria-label={lang==='pt'?'Modo de visualização':'View mode'}>
              <button
                type="button"
                aria-pressed={projectViewMode==='list'}
                aria-label={t('viewList')}
                title={t('viewList')}
                className={projectViewMode==='list'?'segmented-btn is-icon-only active':'segmented-btn is-icon-only'}
                onClick={()=>setProjectViewMode('list')}
              >
                <Icon name="list" size={16} />
              </button>
              <button
                type="button"
                aria-pressed={projectViewMode==='card'}
                aria-label={t('viewCard')}
                title={t('viewCard')}
                className={projectViewMode==='card'?'segmented-btn is-icon-only active':'segmented-btn is-icon-only'}
                onClick={()=>setProjectViewMode('card')}
              >
                <Icon name="grid" size={16} />
              </button>
            </div>
          </div>

          {PROJECTS[projectFilter].length === 0 ? (
            <article className="project-card">
              <div className="project-body">
                <h3>{t('emptyCompanyTitle')}</h3>
                <p><SizedText text={translated('emptyCompanyText')} lang={lang} /></p>
              </div>
            </article>
          ) : projectViewMode === 'card' ? (
            <div className="project-grid">
              {PROJECTS[projectFilter].map(project => (
                <CompactProjectCard key={project.slug} project={project} lang={lang} tr={t} onOpenDetails={openProject} />
              ))}
            </div>
          ) : (
            <div className="showcase-list">
              {PROJECTS[projectFilter].map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} lang={lang} tr={t} onOpenDetails={openProject} />
              ))}
            </div>
          )}
        </div>}
        {panel==='experience'&&<div className="portfolio-panel" role="tabpanel"><div className="roadmap">
          {EXPERIENCE.map(item=><article className="road-item" key={item.title.pt}>
            <span className="road-date"><SizedText text={item.date} lang={lang} /></span><h3><SizedText text={item.title} lang={lang} /></h3><p className="road-role"><SizedText text={item.role} lang={lang} /></p><p><SizedText text={item.description} lang={lang} /></p>
            <ul className="road-points">{(item.points[lang] || item.points.pt).map((point,i)=><li key={point}><SizedText lang={lang} text={{pt:item.points.pt[i], en:item.points.en[i], fr:item.points.fr?.[i], es:item.points.es?.[i]}} /></li>)}</ul>
            <div className="road-tech">{item.tech.map(tag=><span key={tag} className={`tech-tag tech-${techFamily(tag)}`}>{tag}</span>)}</div>
          </article>)}
        </div></div>}
        {panel==='skills'&&<div className="portfolio-panel" role="tabpanel">
          <div className="skill-categories" role="tablist" aria-label={lang==='pt'?'Categorias das habilidades':'Skill categories'}>
            {skillSections.map(key=><button type="button" role="tab" key={key} aria-selected={skillCategory===key} className={skillCategory===key?`skill-tab active category-${key}`:`skill-tab category-${key}`} onClick={()=>setSkillCategory(key)}><span className="category-dot"/>{skillLabel(key)}</button>)}
          </div>
          <div className="skills-grid" data-category={skillCategory} role="tabpanel">
            {SKILLS[skillCategory].map(item=><article className="skill-card" key={item.name}>
              <div className="skill-card-info"><h4>{item.name}</h4><p><SizedText text={item.desc} lang={lang} /></p></div>
              <Hexes level={item.level} label={`${item.name} — ${t('skillLevelLabel')}`}/>
            </article>)}
          </div>
          <p className="skills-disclaimer"><SizedText text={translated('skillsDisclaimer')} lang={lang} /></p>
        </div>}
      </div></section>
      <section className="section contact-section" id="contato"><div className="container">
        <SectionHeading heading={t('contactHeading')}/>
        <div className="contact-grid">
          <form className="contact-form-card" onSubmit={onContact}>
            <input type="text" name="botcheck" className="contact-honeypot" value={botcheck} onChange={e=>setBotcheck(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label htmlFor="formName">{t('formName')}</label><input id="formName" value={name} onChange={e=>{setName(e.target.value);if(contactFeedback)setContactFeedback(null);}} placeholder={t('formNamePlaceholder')} autoComplete="name" maxLength={80} required/>
            <label htmlFor="formEmail">{t('formEmail')}</label><input id="formEmail" type="email" value={email} onChange={e=>{setEmail(e.target.value);if(contactFeedback)setContactFeedback(null);}} placeholder={t('formEmailPlaceholder')} autoComplete="email" maxLength={160} required/>
            <label htmlFor="formMessage">{t('formMessage')}</label><textarea id="formMessage" value={message} onChange={e=>{setMessage(e.target.value);if(contactFeedback)setContactFeedback(null);}} placeholder={t('formMessagePlaceholder')} rows={7} maxLength={2500} required/>
            <button type="submit" className="btn btn-primary full" disabled={sending} aria-busy={sending}><Icon name="mail"/>{sending?t('formSending'):t('formButton')}</button>
            {contactFeedback && (
              <p className={`contact-feedback ${contactFeedback.kind === 'success' ? 'is-success' : 'is-error'}`} role="status" aria-live="polite">
                {contactFeedback.text}
              </p>
            )}
          </form>
          <aside className="contact-side-card">
            <h3>{t('contactTitle')}</h3>
            <div className="contact-links">{socialKeys.map(key=><button type="button" key={key} className="contact-link" data-social={key} onClick={()=>socialClick(key)}>
              <span className="contact-icon"><Icon name={key} size={34} brand/></span><span><strong>{key==='github'?'GitHub':'LinkedIn'}</strong><small>{PROFILE[key] || (lang === 'pt' ? 'Link em configuração' : 'Profile link pending')}</small></span>
            </button>)}
              <button type="button" className="contact-link" onClick={downloadResume} disabled={!PROFILE.resume}>
                <span className="contact-icon"><Icon name="download" size={34}/></span>
                <span><strong>{t('aboutCta')}</strong><small>{PROFILE.resume ? 'PDF' : t('resumeMissing')}</small></span>
              </button>
            </div>
            {PROFILE.email && <p className="contact-mail">
              {t('contactMailLabel')} <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </p>}
          </aside>
        </div>
      </div></section>
      <ChapterRail
        chapters={homeChapters}
        activeId={activeChapter}
        ariaLabel={t('chaptersLabel')}
        onSelect={scrollToHomeSection}
      />
        </>
      )}
    </main>

    {showCaptcha && PROFILE.web3formsKey && PROFILE.hcaptchaSitekey && (
      <div
        className="captcha-popover-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="hCaptcha"
        onClick={(e) => {
          if (e.target === e.currentTarget && !sending) {
            setShowCaptcha(false);
            setCaptchaToken('');
            setContactFeedback(null);
          }
        }}
      >
        <div className="captcha-popover-bare">
          <HCaptchaWidget
            sitekey={PROFILE.hcaptchaSitekey}
            theme={theme}
            lang={lang}
            resetSignal={captchaReset}
            onVerify={(token) => {
              setCaptchaToken(token);
              void submitWeb3Forms(token);
            }}
            onExpire={() => setCaptchaToken('')}
            onLoadError={() => {
              const errMsg = t('captchaLoadError');
              setShowCaptcha(false);
              setContactFeedback({ kind: 'error', text: errMsg });
              notify(errMsg);
            }}
          />
        </div>
      </div>
    )}

    <div className={toast?'toast visible':'toast'} role="status" aria-live="polite">{toast}</div>
  </>;
}
