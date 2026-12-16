import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { resolveAssetUrl, type Locale, type PortfolioProject, type TranslationKey } from './data';
import { ChapterRail, scrollToChapterAligned, type ChapterItem } from './ChapterRail';
import { ProjectShowcaseVisual } from './ProjectShowcaseVisual';
import { ProjectTags } from './ProjectTags';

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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeChapter, setActiveChapter] = useState('case-overview');

  const l = (value: { pt: string; en: string }) => value[lang];
  const gallery = project.gallery ?? [];
  const serverCategories = project.serverCategories ?? [];
  const safetyPillars = project.safetyPillars ?? [];

  const chapters: ChapterItem[] = useMemo(() => {
    const items: ChapterItem[] = [
      { id: 'case-overview', num: '00', label: tr('caseChapterOverview') },
      { id: 'case-origin', num: '01', label: tr('caseChapterOrigin') },
    ];
    let step = 2;
    if (gallery.length > 0) {
      items.push({ id: 'case-screens', num: `0${step}`, label: tr('caseChapterScreens') });
      step += 1;
    }
    items.push({ id: 'case-decisions', num: `0${step}`, label: tr('caseChapterDecisions') });
    step += 1;
    items.push({ id: 'case-scope', num: `0${step}`, label: tr('caseChapterScope') });
    return items;
  }, [tr, gallery.length]);

  useEffect(() => {
    const ids = chapters.map(chapter => chapter.id);
    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveChapter(ids[ids.length - 1]);
        return;
      }
      const probeY = Math.max(140, window.innerHeight * 0.34);
      let current = 'case-overview';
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
  }, [project.slug, chapters]);

  const scrollToChapter = useCallback((id: string) => {
    setActiveChapter(id);
    scrollToChapterAligned(id);
  }, []);

  const openLightbox = (index: number | null = gallery.length > 0 ? 0 : null) => {
    setOriginalSize(false);
    setLightboxIndex(index);
    dialogRef.current?.showModal();
    requestAnimationFrame(() => closeBtnRef.current?.focus());
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxIndex(null);
  };

  const stepScreen = useCallback(
    (delta: number) => {
      if (gallery.length < 2) return;
      setLightboxIndex(prev => {
        const current = prev ?? 0;
        return (current + delta + gallery.length) % gallery.length;
      });
    },
    [gallery.length],
  );

  useEffect(() => {
    setLightboxIndex(null);
  }, [project.slug]);

  const activeScreen = lightboxIndex !== null && gallery[lightboxIndex] ? gallery[lightboxIndex] : null;

  return (
    <article className="case-page">
      <ChapterRail lang={lang} chapters={chapters} activeId={activeChapter} ariaLabel={tr('chaptersLabel')} onSelect={scrollToChapter} />
      <div className="case-shell">
        <button type="button" className="case-back-btn" onClick={onBack}>
          ← {tr('backAllProjects')}
        </button>

        <header id="case-overview" className="case-head">
          <div className="case-head-main">
            <div className="case-index-row">
              <span className={`case-status-badge is-${project.statusKind}`}>
                <i aria-hidden="true" />
                {l(project.statusLabel)}
              </span>
              <span className="case-qualifier">{l(project.qualifier)}</span>
            </div>
            <h1 className="case-title">{l(project.title)}</h1>
            <p className="case-lead">{l(project.description)}</p>

            <ProjectTags tags={project.tags} label={tr('caseStackLabel')} />

            <div className="case-cta-row">
              {liveUrl && (
                <a className="btn btn-primary" href={liveUrl} target="_blank" rel="noopener noreferrer">
                  {tr('projectVisit')} ↗
                </a>
              )}
              {repoUrl ? (
                <a className={liveUrl ? 'btn btn-outline' : 'btn btn-primary'} href={repoUrl} target="_blank" rel="noopener noreferrer">
                  {tr('projectCode')} ↗
                </a>
              ) : (
                project.isPrivateRepo && (
                  <span className="case-private-pill">{tr('projectPrivate')}</span>
                )
              )}
              {gallery.length > 0 && (
                <button type="button" className="btn btn-outline" onClick={() => scrollToChapter('case-screens')}>
                  {tr('caseJumpScreens')}
                </button>
              )}
            </div>
          </div>

          <aside className="case-meta-stack" aria-label={tr('caseMetaAria')}>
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

        <figure className="case-cover-figure" id="case-cover">
          <button
            type="button"
            className="case-cover-trigger"
            onClick={() => openLightbox()}
            aria-label={`${tr('zoomImage')}: ${l(project.title)}`}
          >
            <ProjectShowcaseVisual project={project} lang={lang} />
            <span className="case-zoom-pill">{tr('zoomImage')} ⤢</span>
          </button>
          <figcaption className="case-cover-caption">
            {l(project.subtitle)} — {l(project.statusLabel)}
          </figcaption>
        </figure>

        <section className="case-spine" aria-label={tr('caseSummaryAria')}>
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

        <section id="case-origin" className="case-chapter">
          <div className="case-chapter-aside">
            <span className="case-mono-label">01</span>
            <h2>{tr('caseOriginHeading')}</h2>
          </div>
          <div className="case-chapter-body">
            {l(project.origin)
              .split('\n\n')
              .map(paragraph => (
                <p className="case-prose" key={paragraph}>
                  {paragraph}
                </p>
              ))}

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

            {serverCategories.length > 0 && (
              <div className="case-flow-block">
                <span className="case-mono-label">{tr('caseServerCategoriesHeading')}</span>
                <div className="case-categories-grid">
                  {serverCategories.map(cat => (
                    <article className="case-category-card" key={cat.id}>
                      <div className="case-category-head">
                        <h3>{l(cat.title)}</h3>
                        <span>{l(cat.audience)}</span>
                      </div>
                      <p>{l(cat.summary)}</p>
                      {cat.security && <p className="case-category-security">{l(cat.security)}</p>}
                    </article>
                  ))}
                </div>
              </div>
            )}
            {safetyPillars.length > 0 && (
              <div className="case-flow-block">
                <span className="case-mono-label">{tr('caseSafetyPillarsHeading')}</span>
                <div className="case-safety-grid">
                  {safetyPillars.map(pillar => (
                    <article className="case-safety-card" key={pillar.title.pt}>
                      <div className="case-category-head">
                        <h3>{l(pillar.title)}</h3>
                        <span>{l(pillar.badge)}</span>
                      </div>
                      <ul>
                        {pillar.points[lang].map(point => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {gallery.length > 0 && (
          <section id="case-screens" className="case-chapter">
            <div className="case-chapter-aside">
              <span className="case-mono-label">02</span>
              <h2>{tr('caseGalleryHeading')}</h2>
              <p className="case-gallery-hint">{tr('caseGalleryHint')}</p>
            </div>
            <div className="case-chapter-body">
              <div className="case-screens-grid">
                {gallery.map((item, idx) => (
                  <figure className="case-screen-card" key={item.src}>
                    <button
                      type="button"
                      className="case-screen-trigger"
                      onClick={() => openLightbox(idx)}
                      aria-label={`${tr('zoomImage')}: ${l(item.title)}`}
                    >
                      <img src={resolveAssetUrl(item.src)} alt={l(item.title)} loading="lazy" decoding="async" />
                      <span className="case-screen-badge">{l(item.area)}</span>
                    </button>
                    <figcaption className="case-screen-caption">
                      <div className="case-screen-title-row">
                        <span className="case-mono-index">{String(idx + 1).padStart(2, '0')}</span>
                        <strong>{l(item.title)}</strong>
                      </div>
                      <p>{l(item.caption)}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="case-decisions" className="case-chapter">
          <div className="case-chapter-aside">
            <span className="case-mono-label">{gallery.length > 0 ? '03' : '02'}</span>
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

        <section id="case-scope" className="case-chapter">
          <div className="case-chapter-aside">
            <span className="case-mono-label">{gallery.length > 0 ? '04' : '03'}</span>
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

        <nav id="case-next" className="case-next-nav" aria-label={tr('caseNavAria')}>
          <button type="button" className="case-next-back" onClick={onBack}>
            ← {tr('backAllProjects')}
          </button>
          <button type="button" className="case-next-link" onClick={() => onOpenProject(nextProject.slug)}>
            <span>{tr('nextProject')}</span>
            <strong>{l(nextProject.title)} →</strong>
          </button>
        </nav>
      </div>

      <dialog
        ref={dialogRef}
        className="evidence-dialog"
        data-expanded={originalSize ? 'true' : 'false'}
        aria-labelledby="lightbox-title"
        onKeyDown={e => {
          if (gallery.length < 2 || lightboxIndex === null) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepScreen(-1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepScreen(1);
          }
        }}
        onClick={e => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
      >
        <div className="evidence-toolbar">
          <span id="lightbox-title" className="case-mono-label">
            {activeScreen
              ? `${String((lightboxIndex ?? 0) + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')} · ${l(activeScreen.title)}`
              : `${tr('zoomTitle')} · ${l(project.title)}`}
          </span>
          <div className="evidence-actions">
            {activeScreen && gallery.length > 1 && (
              <>
                <button type="button" className="evidence-btn" aria-label={tr('previousScreen')} onClick={() => stepScreen(-1)}>
                  ←
                </button>
                <button type="button" className="evidence-btn" aria-label={tr('nextScreen')} onClick={() => stepScreen(1)}>
                  →
                </button>
              </>
            )}
            <button type="button" className="evidence-btn" aria-pressed={originalSize} onClick={() => setOriginalSize(prev => !prev)}>
              {originalSize ? tr('zoomFit') : tr('zoomOriginal')}
            </button>
            <button ref={closeBtnRef} type="button" className="evidence-close" onClick={closeLightbox} aria-label={tr('dialogClose')}>
              ×
            </button>
          </div>
        </div>
        <div className="evidence-viewport" data-original={originalSize ? 'true' : 'false'}>
          <div className="evidence-content">
            {activeScreen ? (
              <img
                className="evidence-gallery-img"
                src={resolveAssetUrl(activeScreen.src)}
                alt={l(activeScreen.title)}
              />
            ) : (
              <ProjectShowcaseVisual project={project} lang={lang} />
            )}
          </div>
        </div>
        <p className="evidence-caption">
          {activeScreen ? l(activeScreen.caption) : `${l(project.title)} — ${l(project.subtitle)}`}
        </p>
      </dialog>
    </article>
  );
}
