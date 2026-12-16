import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  THEMES,
  TRANSLATIONS,
  resolveAssetUrl,
  techFamily,
  type Locale,
  type Panel,
  type PortfolioProject,
  type ProjectViewMode,
  type Theme,
  type TranslationKey,
} from './data';
import { ChapterRail, bindChapterWheel, scrollToChapterAligned, type ChapterItem } from './ChapterRail';
import { HCaptchaWidget } from './HCaptchaWidget';
import { HeroStudioPanel } from './HeroStudioPanel';
import { ProjectCasePage } from './ProjectCasePage';
import { ProjectShowcaseVisual } from './ProjectShowcaseVisual';
import { SkillsLab } from './SkillsLab';
import { ProjectTags } from './ProjectTags';
import { FoldSend, PortfolioRelay } from './PortfolioInteractions';
import { regionalLanguage } from './regionalLanguage';

const socialKeys = ['linkedin', 'github'] as const;

function detectLanguage(): Locale {
  return regionalLanguage(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.language);
}

function safeExternalUrl(value: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function Icon({ name, size = 18, brand = false }: { name: string; size?: number; brand?: boolean }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };
  switch (name) {
    case 'send':
      return (
        <svg {...props}>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case 'github':
      if (brand) {
        return (
          <svg {...props} stroke="none" className="brand-icon-github">
            <circle cx="12" cy="11.6" r="9.4" fill="#ffffff" />
            <path
              fill="#181717"
              d="M12 .85a11.15 11.15 0 0 0-3.525 21.728c.557.102.761-.243.761-.539 0-.266-.01-.97-.015-1.906-3.097.673-3.75-1.493-3.75-1.493-.507-1.29-1.237-1.635-1.237-1.635-1.01-.69.076-.677.076-.677 1.118.079 1.706 1.148 1.706 1.148.994 1.703 2.607 1.211 3.242.927.101-.72.39-1.211.709-1.488-2.472-.281-5.072-1.236-5.072-5.509 0-1.217.436-2.211 1.147-2.991-.116-.282-.497-1.415.11-2.951 0 0 .935-.299 3.066 1.142A10.69 10.69 0 0 1 12 6.224c.949.005 1.904.129 2.795.376 2.13-1.441 3.064-1.142 3.064-1.142.609 1.536.227 2.669.112 2.95.713.781 1.145 1.775 1.145 2.992 0 4.283-2.604 5.224-5.084 5.5.4.346.754 1.027.754 2.07 0 1.497-.014 2.704-.014 3.07 0 .3.2.647.767.537A11.15 11.15 0 0 0 12 .85Z"
            />
          </svg>
        );
      }
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <path d="M12 .85a11.15 11.15 0 0 0-3.525 21.728c.557.102.761-.243.761-.539 0-.266-.01-.97-.015-1.906-3.097.673-3.75-1.493-3.75-1.493-.507-1.29-1.237-1.635-1.237-1.635-1.01-.69.076-.677.076-.677 1.118.079 1.706 1.148 1.706 1.148.994 1.703 2.607 1.211 3.242.927.101-.72.39-1.211.709-1.488-2.472-.281-5.072-1.236-5.072-5.509 0-1.217.436-2.211 1.147-2.991-.116-.282-.497-1.415.11-2.951 0 0 .935-.299 3.066 1.142A10.69 10.69 0 0 1 12 6.224c.949.005 1.904.129 2.795.376 2.13-1.441 3.064-1.142 3.064-1.142.609 1.536.227 2.669.112 2.95.713.781 1.145 1.775 1.145 2.992 0 4.283-2.604 5.224-5.084 5.5.4.346.754 1.027.754 2.07 0 1.497-.014 2.704-.014 3.07 0 .3.2.647.767.537A11.15 11.15 0 0 0 12 .85Z" />
        </svg>
      );
    case 'linkedin':
      if (brand) {
        return (
          <svg {...props} stroke="none" className="brand-icon-linkedin">
            <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#ffffff" />
            <path
              fill="#0A66C2"
              d="M20.5 2H3.5C2.67 2 2 2.67 2 3.5v17C2 21.33 2.67 22 3.5 22h17c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5ZM8 18.5H5V9h3v9.5ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18.5h-3V14c0-1.07-.02-2.44-1.49-2.44-1.5 0-1.73 1.16-1.73 2.36v4.58h-3V9h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.46 2 3.46 4.6v5.16Z"
            />
          </svg>
        );
      }
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <path d="M20.5 2H3.5C2.67 2 2 2.67 2 3.5v17C2 21.33 2.67 22 3.5 22h17c.83 0 1.5-.67 1.5-1.5v-17c0-.83-.67-1.5-1.5-1.5ZM8 18.5H5V9h3v9.5ZM6.5 7.7a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18.5h-3V14c0-1.07-.02-2.44-1.49-2.44-1.5 0-1.73 1.16-1.73 2.36v4.58h-3V9h2.88v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.46 2 3.46 4.6v5.16Z" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...props}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case 'close':
      return (
        <svg {...props}>
          <path d="M5 5l14 14M19 5 5 19" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...props}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M12 4v10m0 0 4-4m-4 4-4-4M4 18h16" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...props}>
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      );
    case 'user':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      );
    case 'list':
      return (
        <svg {...props}>
          <line x1="8" y1="6" x2="21" y2="6" />
          <line x1="8" y1="12" x2="21" y2="12" />
          <line x1="8" y1="18" x2="21" y2="18" />
          <circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" />
          <circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'grid':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    default:
      return null;
  }
}

function InfoCard({
  icon,
  title,
  items,
  index,
  lang,
}: {
  icon: string;
  title: TranslationKey;
  items: [TranslationKey, TranslationKey][];
  index: number;
  lang: Locale;
}) {
  return (
    <article className={`info-card info-card-${index}`}>
      <div className="info-card-top">
        <div className="info-icon" aria-hidden="true">
          <Icon name={icon} size={18} />
        </div>
        <h3>{TRANSLATIONS[lang][title]}</h3>
      </div>
      <ul>
        {items.map(([label, value]) => (
          <li key={label}>
            <span>{TRANSLATIONS[lang][label]}</span>
            <b>{TRANSLATIONS[lang][value]}</b>
          </li>
        ))}
      </ul>
    </article>
  );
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
  const live = safeExternalUrl(project.live);
  const reversed = index % 2 === 1;
  const style = {
    '--project-color': /^#[0-9a-fA-F]{6}$/.test(project.projectColor) ? project.projectColor : '#7a52ff',
  } as CSSProperties;

  return (
    <article id={`projeto-${project.slug}`} className={reversed ? 'showcase-card is-reversed' : 'showcase-card'} style={style}>
      <div className="showcase-copy">
        <span className={`case-status-badge is-${project.statusKind}`}>
          <i aria-hidden="true" />
          {project.statusLabel[lang]}
        </span>
        <h3 className="showcase-title">{project.title[lang]}</h3>
        <p className="showcase-qualifier">{project.qualifier[lang]}</p>
        <p className="showcase-desc">{project.description[lang]}</p>

        <div className="showcase-stat">
          <span className="showcase-stat-num">{project.highlightValue}</span>
          <p>{project.highlightText[lang]}</p>
        </div>

        <div className="showcase-meta">
          <div>
            <span className="showcase-meta-label">{tr('caseRoleLabel')}</span>
            <p>{project.role[lang]}</p>
          </div>
          <div>
            <span className="showcase-meta-label">{tr('caseProblemLabel')}</span>
            <p>{project.problemLine[lang]}</p>
          </div>
        </div>

        <ProjectTags tags={project.tags} label={tr('caseStackLabel')} />

        <div className="showcase-actions">
          <button type="button" className="btn btn-primary showcase-btn-details" onClick={() => onOpenDetails(project.slug)}>
            {tr('projectDetails')}
            <Icon name="arrow-right" size={16} />
          </button>

          {live && (
            <a className="btn btn-outline" href={live} target="_blank" rel="noopener noreferrer">
              {tr('projectVisit')} ↗
            </a>
          )}

          {github ? (
            <a className="btn btn-outline showcase-btn-github" href={github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={16} />
              {tr('projectCode')}
            </a>
          ) : (
            project.isPrivateRepo && <span className="case-private-pill">{tr('projectPrivate')}</span>
          )}
        </div>
      </div>

      <button
        type="button"
        className="showcase-media"
        onClick={() => onOpenDetails(project.slug)}
        aria-label={`${tr('projectDetails')}: ${project.title[lang]}`}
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
  const live = safeExternalUrl(project.live);
  const style = {
    '--project-color': /^#[0-9a-fA-F]{6}$/.test(project.projectColor) ? project.projectColor : '#7a52ff',
  } as CSSProperties;

  return (
    <article className="project-card" style={style}>
      <button
        type="button"
        className="project-thumb project-thumb-btn"
        onClick={() => onOpenDetails(project.slug)}
        aria-label={`${tr('projectDetails')}: ${project.title[lang]}`}
      >
        <ProjectShowcaseVisual project={project} lang={lang} compact />
      </button>
      <div className="project-body">
        <div className="project-card-head">
          <span className={`case-status-badge is-${project.statusKind}`}>
            <i aria-hidden="true" />
            {project.statusLabel[lang]}
          </span>
        </div>
        <h3>{project.title[lang]}</h3>
        <p>{project.cardSummary[lang]}</p>
        <div className="project-technologies">
          <ProjectTags tags={project.tags} label={tr('caseStackLabel')} />
        </div>
      </div>
      <div className="project-actions">
        <button type="button" className="project-action demo" onClick={() => onOpenDetails(project.slug)}>
          <Icon name="arrow-right" size={16} />
          {tr('projectDetails')}
        </button>
        {github ? (
          <a className="project-action github" href={github} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={16} />
            {tr('projectCode')}
          </a>
        ) : live ? (
          <a className="project-action github" href={live} target="_blank" rel="noopener noreferrer">
            {tr('projectVisit')} ↗
          </a>
        ) : (
          <span className="project-action is-private">{tr('projectPrivate')}</span>
        )}
      </div>
    </article>
  );
}

interface GalleryProps {
  projects: PortfolioProject[];
  lang: Locale;
  tr: (key: TranslationKey) => string;
  onOpenDetails: (slug: string) => void;
}

function ProjectGallery(props: GalleryProps) {
  const { projects } = props;
  const split = Math.ceil(projects.length / 2);
  const rows = projects.length > 3 ? [projects.slice(0, split), projects.slice(split)] : [projects];
  return (
    <div className="gallery-rows">
      {rows.map((row, index) => (
        <GalleryRow key={row[0].slug} {...props} projects={row} row={index + 1} />
      ))}
    </div>
  );
}

function galleryColumns() {
  if (matchMedia('(max-width: 640px)').matches) return 1;
  if (matchMedia('(max-width: 960px)').matches) return 2;
  return 3;
}

function GalleryRow({ projects, lang, tr, onOpenDetails, row }: GalleryProps & { row: number }) {
  const [columns, setColumns] = useState(galleryColumns);
  const [position, setPosition] = useState({ first: 0, direction: 0, step: 0 });
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const canScroll = projects.length > columns;

  const move = useCallback(
    (direction: number) => {
      if (!canScroll) return;
      setPosition(previous => ({
        first: (previous.first + direction + projects.length) % projects.length,
        direction,
        step: previous.step + 1,
      }));
    },
    [canScroll, projects.length],
  );

  useEffect(() => {
    const resize = () => setColumns(galleryColumns());
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    const element = windowRef.current;
    if (!element || !canScroll) return;
    let last = -Infinity;
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const now = performance.now();
      if (now - last > 140) move(Math.sign(event.deltaX));
      last = now;
    };
    element.addEventListener('wheel', wheel, { passive: false });
    return () => element.removeEventListener('wheel', wheel);
  }, [canScroll, move]);

  const direction = canScroll ? position.direction : 0;
  const offset = direction > 0 ? -1 : 0;
  const visible = Math.min(columns, projects.length);
  const slides = Array.from({ length: visible + Math.abs(direction) }, (_, index) =>
    projects[((canScroll ? position.first : 0) + offset + index + projects.length) % projects.length],
  );
  const style = { '--gallery-columns': columns } as CSSProperties;

  return (
    <div className="project-gallery" style={style} role="region" aria-label={`${tr('portfolioTabProjects')} ${row}`}>
      <button type="button" className="gallery-arrow gallery-prev" aria-label={tr('previousProject')} disabled={!canScroll} onClick={() => move(-1)}>
        <Icon name="arrow-right" />
      </button>
      <div
        className="gallery-window"
        ref={windowRef}
        onTouchStart={event => {
          touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
        onTouchEnd={event => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const dx = event.changedTouches[0].clientX - start.x;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(event.changedTouches[0].clientY - start.y)) move(-Math.sign(dx));
        }}
      >
        <div className="project-grid gallery-track" key={position.step} data-direction={direction}>
          {slides.map((project, index) => (
            <div className="gallery-slide" key={project.slug} inert={index + offset < 0 || index + offset >= visible}>
              <CompactProjectCard project={project} lang={lang} tr={tr} onOpenDetails={onOpenDetails} />
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="gallery-arrow gallery-next" aria-label={tr('nextProject')} disabled={!canScroll} onClick={() => move(1)}>
        <Icon name="arrow-right" />
      </button>
    </div>
  );
}

function readProjectSlugFromUrl(): string | null {
  const hashMatch = window.location.hash.match(/^#\/projeto\/([^/]+)\/?$/);
  if (hashMatch) return decodeURIComponent(hashMatch[1]);
  const pathMatch = window.location.pathname.match(/\/projeto\/([^/]+)\/?$/);
  return pathMatch ? decodeURIComponent(pathMatch[1]) : null;
}

export default function App() {
  const [lang, setLang] = useState<Locale>(detectLanguage);
  useEffect(() => {
    const update = () => setLang(detectLanguage());
    window.addEventListener('languagechange', update);
    window.addEventListener('focus', update);
    return () => {
      window.removeEventListener('languagechange', update);
      window.removeEventListener('focus', update);
    };
  }, []);

  const theme: Theme = THEMES[0];
  const [activeSlug, setActiveSlug] = useState<string | null>(() => readProjectSlugFromUrl());
  const [restoredChapter, setRestoredChapter] = useState<string | null>(null);
  const [panel, setPanel] = useState<Panel>('projects');
  const [openRoad, setOpenRoad] = useState<string | null>(EXPERIENCE[0]?.title.pt ?? null);
  const [projectViewMode, setProjectViewMode] = useState<ProjectViewMode>('card');
  const [avatarFailed, setAvatarFailed] = useState(false);

  const [navOpen, setNavOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('inicio');
  const [activeChapter, setActiveChapter] = useState('inicio');
  const [toast, setToast] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [sending, setSending] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaReset, setCaptchaReset] = useState(0);
  const [contactFeedback, setContactFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const captchaDialogRef = useRef<HTMLDialogElement>(null);

  const t = useCallback((key: TranslationKey) => TRANSLATIONS[lang][key], [lang]);
  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 4000);
  }, []);

  const activeProjectIndex = activeSlug ? PROJECTS.findIndex(p => p.slug === activeSlug) : -1;
  const activeProject = activeProjectIndex >= 0 ? PROJECTS[activeProjectIndex] : null;
  const nextProject = activeProjectIndex >= 0 ? PROJECTS[(activeProjectIndex + 1) % PROJECTS.length] : PROJECTS[0];

  const openProject = useCallback((slug: string) => {
    window.history.pushState({ slug }, '', `${import.meta.env.BASE_URL}#/projeto/${encodeURIComponent(slug)}`);
    setActiveSlug(slug);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goHome = useCallback((sectionId?: string) => {
    const base = import.meta.env.BASE_URL;
    const targetUrl = sectionId ? `${base}#${sectionId}` : base;
    if (location.pathname + location.hash !== targetUrl) window.history.pushState({}, '', targetUrl);
    setActiveSlug(null);
    setNavOpen(false);
    if (sectionId) {
      setActiveNav(sectionId);
      setActiveChapter(sectionId);
      if (document.getElementById(sectionId)) scrollToChapterAligned(sectionId);
      else requestAnimationFrame(() => requestAnimationFrame(() => scrollToChapterAligned(sectionId)));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      const slug = readProjectSlugFromUrl();
      if (slug && !PROJECTS.some(project => project.slug === slug)) {
        setActiveSlug(null);
        window.history.replaceState({}, '', import.meta.env.BASE_URL);
        return;
      }
      setActiveSlug(slug);
      if (!slug) {
        const id = location.hash.slice(1) || 'inicio';
        if (PROJECTS.some(project => id === `projeto-${project.slug}`)) {
          setPanel('projects');
          setProjectViewMode('list');
        }
        setRestoredChapter(id);
      }
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    if (!restoredChapter || activeProject) return;
    const frame = requestAnimationFrame(() => {
      scrollToChapterAligned(restoredChapter, 'instant');
      setRestoredChapter(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [restoredChapter, activeProject]);

  useEffect(() => {
    const dialog = captchaDialogRef.current;
    if (!dialog) return;
    if (showCaptcha) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [showCaptcha]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    if (activeProject) {
      document.title = `${activeProject.title[lang]} · Adriano Barnard`;
    } else {
      document.title = `Adriano Barnard — ${TRANSLATIONS[lang].heroRole}`;
    }
  }, [lang, activeProject]);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const homeChapters: ChapterItem[] = useMemo(() => {
    const base: ChapterItem[] = [
      { id: 'inicio', num: '01', label: t('chapterHome') },
      { id: 'sobre', num: '02', label: t('chapterAbout') },
      { id: 'competencias', num: '03', label: t('navSkills') },
      { id: 'portfolio', num: '04', label: t('chapterPortfolio') },
    ];
    if (panel === 'projects' && projectViewMode === 'list') {
      for (const project of PROJECTS) {
        base.push({
          id: `projeto-${project.slug}`,
          num: project.indexLabel,
          label: project.title[lang],
          isSub: true,
        });
      }
    }
    base.push({ id: 'contato', num: '05', label: t('chapterContact') });
    return base;
  }, [t, panel, projectViewMode, lang]);

  useEffect(() => {
    if (activeProject) return;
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
  }, [activeProject, homeChapters, projectViewMode]);

  const scrollToHomeSection = (id: string) => {
    if (projectViewMode === 'card' && id.startsWith('projeto-')) openProject(id.slice('projeto-'.length));
    else goHome(id);
  };

  useEffect(() => {
    if (!activeProject) return bindChapterWheel(goHome);
  }, [activeProject, goHome]);

  const downloadResume = () => {
    const resumeUrl = resolveAssetUrl(PROFILE.resume);
    if (!resumeUrl) return;
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'curriculo-adriano-barnard.pdf';
    if (/^https?:\/\//i.test(resumeUrl)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    link.remove();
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
      if (token) payload['h-captcha-response'] = token;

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
        setCaptchaReset(n => n + 1);
        setContactFeedback({ kind: 'error', text: errMsg });
        notify(errMsg);
      }
    } catch {
      const errMsg = t('formError');
      setCaptchaToken('');
      setCaptchaReset(n => n + 1);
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
      location.href = `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent(`Contato pelo portfólio — ${trimmedName}`)}&body=${encodeURIComponent(body)}`;
      return;
    }
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(body).then(() => notify(t('copiedMessage'))).catch(() => notify(t('missingEmail')));
    } else notify(t('missingEmail'));
  };

  const nav = [
    ['inicio', 'navHome'],
    ['sobre', 'navAbout'],
    ['competencias', 'navSkills'],
    ['portfolio', 'navPortfolio'],
    ['contato', 'navContact'],
  ] as const;

  const aboutItems: [TranslationKey, [TranslationKey, TranslationKey][]][] = [
    [
      'aboutCard1Title',
      [
        ['aboutCard1A', 'aboutCard1ALabel'],
        ['aboutCard1B', 'aboutCard1BLabel'],
        ['aboutCard1C', 'aboutCard1CLabel'],
      ],
    ],
    [
      'aboutCard2Title',
      [
        ['aboutCard2A', 'aboutCard2ALabel'],
        ['aboutCard2B', 'aboutCard2BLabel'],
        ['aboutCard2C', 'aboutCard2CLabel'],
      ],
    ],
    [
      'aboutCard3Title',
      [
        ['aboutCard3A', 'aboutCard3ALabel'],
        ['aboutCard3B', 'aboutCard3BLabel'],
        ['aboutCard3C', 'aboutCard3CLabel'],
      ],
    ],
  ];

  const photoUrl = !avatarFailed ? resolveAssetUrl(PROFILE.photo) : '';
  const githubUrl = safeExternalUrl(PROFILE.github);
  const linkedinUrl = safeExternalUrl(PROFILE.linkedin);
  const resumeUrl = resolveAssetUrl(PROFILE.resume);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t('skipToContent')}
      </a>

      <header className="navbar site-header" id="topo">
        <div className="navbar-inner nav-wrap">
          <div className="navbar-logo">
            <a
              href="#inicio"
              className="brand"
              aria-label={lang === 'pt' ? 'AB — início' : 'AB — home'}
              onClick={e => {
                e.preventDefault();
                goHome('inicio');
              }}
            >
              <span className="brand-monogram">
                A<span>B</span>
              </span>
            </a>
          </div>
          <nav className={navOpen ? 'navbar-menu main-nav open' : 'navbar-menu main-nav'} aria-label={lang === 'pt' ? 'Navegação principal' : 'Main navigation'}>
            {nav.map(([id, key]) => {
              const isCurrent = (!activeProject && activeNav === id) || (Boolean(activeProject) && id === 'portfolio');
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={isCurrent ? 'nav-link active' : 'nav-link'}
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={e => {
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
            <button
              type="button"
              className="icon-btn mobile-toggle"
              aria-expanded={navOpen}
              onClick={() => setNavOpen(v => !v)}
              aria-label={navOpen ? (lang === 'pt' ? 'Fechar menu' : 'Close menu') : lang === 'pt' ? 'Abrir menu' : 'Open menu'}
            >
              <Icon name={navOpen ? 'close' : 'menu'} size={21} />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {activeProject ? (
          <ProjectCasePage
            project={activeProject}
            nextProject={nextProject}
            lang={lang}
            tr={t}
            onBack={() => {
              setPanel('projects');
              goHome('portfolio');
            }}
            onOpenProject={openProject}
            repoUrl={safeExternalUrl(activeProject.repo)}
            liveUrl={safeExternalUrl(activeProject.live)}
          />
        ) : (
          <>
            <ChapterRail lang={lang} chapters={homeChapters} activeId={activeChapter} ariaLabel={t('chaptersLabel')} onSelect={scrollToHomeSection} />

            <section className="section hero" id="inicio">
              <div className="container hero-grid">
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
                      <span className="hero-code-mark" aria-hidden="true">
                        &lt;/&gt;
                      </span>
                      <span>{t('heroRole')}</span>
                    </p>
                    <p className="hero-summary">{t('heroSummary')}</p>
                  </div>
                  <div className="hero-cta">
                    <button type="button" className="btn btn-primary" onClick={() => scrollToHomeSection('portfolio')}>
                      {t('heroPrimary')}
                      <Icon name="arrow-right" size={16} />
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => scrollToHomeSection('contato')}>
                      <Icon name="send" size={16} />
                      {t('heroSecondary')}
                    </button>
                  </div>
                  <div className="hero-social-icons">
                    {socialKeys.map(key => {
                      const url = key === 'github' ? githubUrl : linkedinUrl;
                      if (!url) return null;
                      return (
                        <a
                          key={key}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hero-social-btn social-button"
                          data-social={key}
                          aria-label={key === 'github' ? 'GitHub — ZiicoB' : 'LinkedIn — Adriano Barnard'}
                        >
                          <Icon name={key} size={18} />
                        </a>
                      );
                    })}
                  </div>
                </div>
                <div className="hero-visual">
                  <HeroStudioPanel theme={theme} lang={lang} onOpenFeatured={() => openProject('tottemcamp')} />
                </div>
              </div>
            </section>

            <section className="section about-section" id="sobre" aria-labelledby="about-heading">
              <div className="container">
                <div className="section-title centered">
                  <h2 id="about-heading">{t('aboutHeading')}</h2>
                </div>
                <div className="about-body">
                  <div className="about-top">
                    <figure className="about-avatar">
                      <div className="avatar-ring">
                        <div className="avatar-core">
                          {photoUrl ? (
                            <img src={photoUrl} alt="Adriano Barnard" loading="lazy" decoding="async" onError={() => setAvatarFailed(true)} />
                          ) : (
                            <div className="avatar-monogram" aria-hidden="true">
                              A<span>B</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </figure>
                    <div className="about-main">
                      {t('aboutText')
                        .split('\n\n')
                        .map(paragraph => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                  </div>
                  <div className="about-cards">
                    {aboutItems.map(([title, items], i) => (
                      <InfoCard key={title} lang={lang} title={title} items={items} index={i} icon={['layers', 'user', 'briefcase'][i]} />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="section" id="competencias" aria-labelledby="skills-heading">
              <div className="container">
                <SkillsLab lang={lang} />
              </div>
            </section>

            <section className="section portfolio-section" id="portfolio" aria-label={t('portfolioHeading')}>
              <div className="container">
                <PortfolioRelay lang={lang} panel={panel} onSelect={setPanel} />

                {panel === 'projects' && (
                  <div id="portfolio-panel-projects" className="portfolio-panel" role="tabpanel" aria-labelledby="portfolio-tab-projects">
                    <div className="project-controls-row">
                      <p className="project-count" aria-live="polite">
                        <strong>{PROJECTS.length}</strong> {t(PROJECTS.length === 1 ? 'projectSingular' : 'projectPlural')}{' '}
                        <span className="project-ownership-note">· {t('projectsOwnershipNote')}</span>
                      </p>
                      <div className="project-segmented-switch project-view-switch" role="group" aria-label={lang === 'pt' ? 'Modo de visualização' : 'View mode'}>
                        <button
                          type="button"
                          aria-pressed={projectViewMode === 'list'}
                          aria-label={t('viewList')}
                          title={t('viewList')}
                          className={projectViewMode === 'list' ? 'segmented-btn is-icon-only active' : 'segmented-btn is-icon-only'}
                          onClick={() => setProjectViewMode('list')}
                        >
                          <Icon name="list" size={16} />
                        </button>
                        <button
                          type="button"
                          aria-pressed={projectViewMode === 'card'}
                          aria-label={t('viewCard')}
                          title={t('viewCard')}
                          className={projectViewMode === 'card' ? 'segmented-btn is-icon-only active' : 'segmented-btn is-icon-only'}
                          onClick={() => setProjectViewMode('card')}
                        >
                          <Icon name="grid" size={16} />
                        </button>
                      </div>
                    </div>

                    {projectViewMode === 'card' ? (
                      <ProjectGallery projects={PROJECTS} lang={lang} tr={t} onOpenDetails={openProject} />
                    ) : (
                      <div className="showcase-list">
                        {PROJECTS.map((project, index) => (
                          <ProjectCard key={project.slug} project={project} index={index} lang={lang} tr={t} onOpenDetails={openProject} />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {panel === 'experience' && (
                  <div id="portfolio-panel-experience" className="portfolio-panel" role="tabpanel" aria-labelledby="portfolio-tab-experience">
                    <h3 className="journey-title">{t('journeyHeading')}</h3>
                    <div className="roadmap">
                      {EXPERIENCE.map((item, index) => {
                        const isOpen = openRoad === item.title.pt;
                        const panelId = `experience-panel-${index}`;
                        const titleId = `experience-title-${index}`;
                        return (
                          <article data-stage={item.stage} className={isOpen ? 'road-item is-open' : 'road-item'} key={item.title.pt}>
                            <h4>
                              <button
                                type="button"
                                className="road-trigger"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                aria-labelledby={titleId}
                                onClick={() => setOpenRoad(current => (current === item.title.pt ? null : item.title.pt))}
                              >
                                <span className="road-date">{item.date[lang]}</span>
                                <span id={titleId}>{item.title[lang]}</span>
                                <span className="road-role">{item.role[lang]}</span>
                                <span className="road-toggle" aria-hidden="true">
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m6 9 6 6 6-6" />
                                  </svg>
                                </span>
                              </button>
                            </h4>
                            <div id={panelId} role="region" aria-labelledby={titleId} inert={!isOpen} className="road-more">
                              <div className="road-more-inner">
                                <div className="road-details">
                                  <p className="road-desc">{item.description[lang]}</p>
                                  <ul className="road-points">
                                    {item.points[lang].map(point => (
                                      <li key={point}>{point}</li>
                                    ))}
                                  </ul>
                                  {item.project && (
                                    <a
                                      className="journey-link"
                                      href={`#/projeto/${item.project}`}
                                      onClick={event => {
                                        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                                        event.preventDefault();
                                        openProject(item.project!);
                                      }}
                                    >
                                      {t('projectDetails')} ↗
                                    </a>
                                  )}
                                  <div className="road-tech">
                                    {item.tech.map(tag => (
                                      <span key={tag} className={`tech-tag tech-${techFamily(tag)}`}>
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </section>

            <section className="section contact-section" id="contato" aria-labelledby="contact-heading">
              <div className="container">
                <div className="section-title centered">
                  <h2 id="contact-heading">{t('contactHeading')}</h2>
                </div>
                <div className="contact-grid">
                  <form className="contact-form-card" onSubmit={onContact}>
                    <input
                      type="text"
                      name="botcheck"
                      className="contact-honeypot"
                      value={botcheck}
                      onChange={e => setBotcheck(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />
                    <label htmlFor="formName">{t('formName')}</label>
                    <input
                      id="formName"
                      value={name}
                      onChange={e => {
                        setName(e.target.value);
                        if (contactFeedback) setContactFeedback(null);
                      }}
                      placeholder={t('formNamePlaceholder')}
                      autoComplete="name"
                      maxLength={80}
                      required
                    />
                    <label htmlFor="formEmail">{t('formEmail')}</label>
                    <input
                      id="formEmail"
                      type="email"
                      value={email}
                      onChange={e => {
                        setEmail(e.target.value);
                        if (contactFeedback) setContactFeedback(null);
                      }}
                      placeholder={t('formEmailPlaceholder')}
                      autoComplete="email"
                      maxLength={160}
                      required
                    />
                    <label htmlFor="formMessage">{t('formMessage')}</label>
                    <textarea
                      id="formMessage"
                      value={message}
                      onChange={e => {
                        setMessage(e.target.value);
                        if (contactFeedback) setContactFeedback(null);
                      }}
                      placeholder={t('formMessagePlaceholder')}
                      rows={4}
                      maxLength={2500}
                      required
                    />
                    <FoldSend lang={lang} sending={sending} result={contactFeedback?.kind} />
                    {contactFeedback && (
                      <p className={`contact-feedback ${contactFeedback.kind === 'success' ? 'is-success' : 'is-error'}`} role="status" aria-live="polite">
                        {contactFeedback.text}
                      </p>
                    )}
                  </form>

                  <aside className="contact-side-card" aria-label={t('contactTitle')}>
                    <div className="contact-side-head">
                      <h3>{t('contactTitle')}</h3>
                      <p>{t('contactDirectNote')}</p>
                    </div>
                    {linkedinUrl && (
                      <a className="contact-link" data-social="linkedin" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                        <span className="contact-icon">
                          <Icon name="linkedin" size={32} brand />
                        </span>
                        <strong>LinkedIn</strong>
                      </a>
                    )}
                    {githubUrl && (
                      <a className="contact-link" data-social="github" href={githubUrl} target="_blank" rel="noopener noreferrer">
                        <span className="contact-icon">
                          <Icon name="github" size={32} brand />
                        </span>
                        <strong>GitHub</strong>
                      </a>
                    )}
                    {PROFILE.email && (
                      <a className="contact-link" href={`mailto:${PROFILE.email}`}>
                        <span className="contact-icon">
                          <Icon name="mail" size={24} />
                        </span>
                        <strong>E-mail</strong>
                      </a>
                    )}
                    {resumeUrl && (
                      <button type="button" className="contact-link contact-resume" onClick={downloadResume}>
                        <span className="contact-icon">
                          <Icon name="download" size={28} />
                        </span>
                        <span>
                          <strong>{t('aboutCta')}</strong>
                          <small>PDF</small>
                        </span>
                      </button>
                    )}
                  </aside>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-monogram">
              A<span>B</span>
            </span>
            <span className="footer-tagline">{t('footerTagline')}</span>
          </div>
          <div className="footer-links">
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
            {linkedinUrl && (
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            <button type="button" className="back-top" onClick={() => goHome()}>
              ↑ {t('backTop')}
            </button>
          </div>
        </div>
      </footer>

      {PROFILE.web3formsKey && PROFILE.hcaptchaSitekey && (
        <dialog
          ref={captchaDialogRef}
          className="captcha-dialog"
          aria-label="hCaptcha"
          onCancel={e => {
            if (sending) {
              e.preventDefault();
              return;
            }
            setShowCaptcha(false);
            setCaptchaToken('');
            setContactFeedback(null);
          }}
          onClick={e => {
            if (e.target === captchaDialogRef.current && !sending) {
              setShowCaptcha(false);
              setCaptchaToken('');
              setContactFeedback(null);
            }
          }}
        >
          {showCaptcha && (
            <div className="captcha-popover-bare">
              <HCaptchaWidget
                sitekey={PROFILE.hcaptchaSitekey}
                theme={theme}
                lang={lang}
                resetSignal={captchaReset}
                onVerify={token => {
                  setShowCaptcha(false);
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
          )}
        </dialog>
      )}

      <div className={toast ? 'toast visible' : 'toast'} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
