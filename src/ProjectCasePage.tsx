import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { techFamily, type Locale, type PortfolioProject, type TranslationKey } from './data';
import { ChapterRail, scrollToChapterAligned, type ChapterItem } from './ChapterRail';
import { ProjectShowcaseVisual } from './ProjectShowcaseVisual';

interface ProjectCasePageProps {
  project: PortfolioProject;
  nextProject: PortfolioProject;
  lang: Locale;
  tr: (key: TranslationKey) => string;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
  repoUrl: string | null;
  liveUrl: string | null;
}

export function ProjectCasePage({
  project,
  nextProject,
  lang,
  tr,
  onBack,
  onOpenProject,
  repoUrl,
  liveUrl,
}: ProjectCasePageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [originalSize, setOriginalSize] = useState(false);
  const [activeChapter, setActiveChapter] = useState('case-overview');

  const l = (value: { pt: string; en: string; fr?: string; es?: string }) => value[lang] || value.pt;

  const chapters: ChapterItem[] = useMemo(() => [
    { id: 'case-overview', num: '00', label: tr('caseChapterOverview') },
    { id: 'case-origin', num: '01', label: tr('caseChapterOrigin') },
    { id: 'case-decisions', num: '02', label: tr('caseChapterDecisions') },
    { id: 'case-scope', num: '03', label: tr('caseChapterScope') },
  ], [tr]);

  useEffect(() => {
    const ids = ['case-overview', 'case-origin', 'case-decisions', 'case-scope'] as const;
    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveChapter('case-scope');
        return;
      }
      const probeY = Math.max(140, window.innerHeight * 0.34);
      let current: string = 'case-overview';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = id;
        }
      }
      setActiveChapter(current);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [project.slug]);

  const scrollToChapter = useCallback((id: string) => {
    setActiveChapter(id);
    scrollToChapterAligned(id);
  }, []);

  const openLightbox = () => {
    setOriginalSize(false);
    dialogRef.current?.showModal();
    requestAnimationFrame(() => closeBtnRef.current?.focus());
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  return (
    <article className="case-page">
      <div className="case-shell">
        <button type="button" className="case-back-btn" onClick={onBack}>
          ← {tr('backAllProjects')}
        </button>

        {/* Hero 7fr 5fr */}
        <header id="case-overview" className="case-head">
          <div className="case-head-main">
            <div className="case-index-row">
              <span className="case-mono-index">{project.indexLabel}</span>
              <span className={`case-status-badge is-${project.statusKind}`}>
                <i aria-hidden="true" />
                {l(project.statusLabel)}
              </span>
              <span className="case-qualifier">{l(project.qualifier)}</span>
            </div>
            <h1 className="case-title">{l(project.title)}</h1>
            <p className="case-lead">{l(project.description)}</p>

            <div className="case-tags-row" aria-label={tr('caseStackLabel')}>
              {project.tags.map(tag => (
                <span key={tag} className={`showcase-pill tech-tag tech-${techFamily(tag)}`}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="case-cta-row">
              {repoUrl ? (
                <a className="btn btn-primary" href={repoUrl} target="_blank" rel="noopener noreferrer">
                  {tr('projectCode')} ↗
                </a>
              ) : (
                <button type="button" className="btn btn-outline" disabled title={tr('missingLink')}>
                  {tr('projectCode')}
                </button>
              )}
              {liveUrl && (
                <a className="btn btn-primary" href={liveUrl} target="_blank" rel="noopener noreferrer">
                  {tr('projectVisit')} ↗
                </a>
              )}
            </div>
          </div>

          <aside className="case-meta-stack" aria-label="Metadados do projeto">
            <div className="case-meta-row">
              <span>{tr('caseRoleLabel')}</span>
              <strong>{l(project.role)}</strong>
            </div>
            <div className="case-meta-row">
              <span>{tr('casePlatformLabel')}</span>
              <strong>{l(project.platform)}</strong>
            </div>
            <div className="case-meta-row">
              <span>{tr('caseStackLabel')}</span>
              <strong>{project.tags.join(' · ')}</strong>
            </div>
            <div className="case-meta-row">
              <span>{tr('caseStatusLabel')}</span>
              <strong className="is-accent">{l(project.statusLabel)}</strong>
            </div>
          </aside>
        </header>

        {/* Large Cover Frame with Click-to-Zoom Lightbox */}
        <figure className="case-cover-figure">
          <button
            type="button"
            className="case-cover-trigger"
            onClick={openLightbox}
            aria-label={`${tr('zoomImage')}: ${l(project.title)}`}
          >
            <ProjectShowcaseVisual project={project} lang={lang} />
            <span className="case-zoom-pill">{tr('zoomImage')} ⤢</span>
          </button>
          <figcaption className="case-cover-caption">
            {l(project.subtitle)} — {l(project.statusLabel)}
          </figcaption>
        </figure>

        {/* 3-Column Hairline Spine */}
        <section className="case-spine" aria-label="Resumo do projeto">
          <div className="case-spine-cell">
            <span className="case-mono-label">{tr('caseProblemLabel')}</span>
            <p>{l(project.spine.problem)}</p>
          </div>
          <div className="case-spine-cell is-shaded">
            <span className="case-mono-label">{tr('caseDecisionLabel')}</span>
            <p>{l(project.spine.decision)}</p>
          </div>
          <div className="case-spine-cell">
            <span className="case-mono-label">{tr('caseDeliveryLabel')}</span>
            <p>{l(project.spine.delivery)}</p>
          </div>
        </section>

        {/* Chapter 01 — Origin, Highlight & Architecture Flow */}
        <section id="case-origin" className="case-chapter">
          <div className="case-chapter-aside">
            <span className="case-mono-label">CAPÍTULO 01</span>
            <h2>{tr('caseOriginHeading')}</h2>
          </div>
          <div className="case-chapter-body">
            <p className="case-prose">{l(project.origin)}</p>

            <div className="case-turn-banner">
              <span className="case-turn-figure">{project.highlightValue}</span>
              <p>{l(project.highlightText)}</p>
            </div>

            <div className="case-flow-block">
              <span className="case-mono-label">{tr('caseFlowHeading')}</span>
              <div className="case-flow-grid">
                {project.flowSteps.map(step => (
                  <div className="case-flow-card" key={step.step}>
                    <span className="case-flow-step">{step.step}</span>
                    <h3>{l(step.title)}</h3>
                    <p>{l(step.detail)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 02 — Design & Product Decisions */}
        <section id="case-decisions" className="case-chapter">
          <div className="case-chapter-aside">
            <span className="case-mono-label">CAPÍTULO 02</span>
            <h2>{tr('caseDecisionsHeading')}</h2>
          </div>
          <div className="case-chapter-body case-decisions-list">
            {project.decisions.map((decision, idx) => (
              <article className="case-decision-card" key={idx}>
                <div className="case-decision-top">
                  <span className={`case-status-badge is-${decision.status}`}>
                    <i aria-hidden="true" />
                    {l(decision.statusLabel)}
                  </span>
                  <span className="case-mono-index">0{idx + 1}</span>
                </div>
                <h3>{l(decision.title)}</h3>
                <div className="case-decision-grid">
                  <div className="case-decision-cell">
                    <span className="case-mono-label">{tr('caseProblemLabel')}</span>
                    <p>{l(decision.problem)}</p>
                  </div>
                  <div className="case-decision-cell is-chosen">
                    <span className="case-mono-label">{tr('caseDecisionLabel')}</span>
                    <p>{l(decision.decision)}</p>
                  </div>
                  <div className="case-decision-cell">
                    <span className="case-mono-label">{tr('caseWhyLabel')}</span>
                    <p>{l(decision.why)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Chapter 03 — Scope & Next Steps */}
        <section id="case-scope" className="case-chapter">
          <div className="case-chapter-aside">
            <span className="case-mono-label">CAPÍTULO 03</span>
            <h2>{tr('caseScopeHeading')}</h2>
          </div>
          <div className="case-chapter-body">
            <div className="case-honesty-grid">
              <div className="case-honesty-col">
                <span className="case-mono-label">{tr('caseImplementedTitle')}</span>
                <ul>
                  {project.scope.implemented.map((item, i) => (
                    <li key={i}>{l(item)}</li>
                  ))}
                </ul>
              </div>
              <div className="case-honesty-col is-shaded">
                <span className="case-mono-label">{tr('caseNextTitle')}</span>
                <ul>
                  {project.scope.next.map((item, i) => (
                    <li key={i}>{l(item)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Case Navigation */}
        <nav className="case-next-nav" aria-label="Navegação entre projetos">
          <button type="button" className="case-next-back" onClick={onBack}>
            ← {tr('backAllProjects')}
          </button>
          <button
            type="button"
            className="case-next-link"
            onClick={() => onOpenProject(nextProject.slug)}
          >
            <span>{tr('nextProject')}</span>
            <strong>{l(nextProject.title)} →</strong>
          </button>
        </nav>
      </div>

      <ChapterRail
        chapters={chapters}
        activeId={activeChapter}
        ariaLabel={tr('chaptersLabel')}
        onSelect={scrollToChapter}
      />

      {/* Native HTML <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        className="evidence-dialog"
        aria-labelledby="lightbox-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
      >
        <div className="evidence-toolbar">
          <span id="lightbox-title" className="case-mono-label">
            {tr('zoomTitle')} · {l(project.title)}
          </span>
          <div className="evidence-actions">
            <button
              type="button"
              className="evidence-btn"
              aria-pressed={originalSize}
              onClick={() => setOriginalSize(prev => !prev)}
            >
              {tr('zoomOriginal')}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="evidence-close"
              onClick={closeLightbox}
              aria-label={tr('dialogClose')}
            >
              ×
            </button>
          </div>
        </div>
        <div className="evidence-viewport" data-original={originalSize ? 'true' : 'false'}>
          <div className="evidence-content">
            <ProjectShowcaseVisual project={project} lang={lang} />
          </div>
        </div>
        <p className="evidence-caption">
          {l(project.title)} — {l(project.subtitle)}
        </p>
      </dialog>
    </article>
  );
}
