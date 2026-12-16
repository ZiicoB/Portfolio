import type { Locale } from './data';

export interface ChapterItem {
  id: string;
  num: string;
  label: string;
  isSub?: boolean;
}

interface ChapterRailProps {
  lang: Locale;
  chapters: ChapterItem[];
  activeId: string;
  ariaLabel: string;
  onSelect: (id: string) => void;
}

/** Scroll position that puts the element right under the sticky header (or centers a showcase card). */
function chapterTargetY(el: HTMLElement): number {
  const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 80;
  const rect = el.getBoundingClientRect();

  const desiredTop = headerHeight + (el.matches('.section, .showcase-card') ? 0 : 24);

  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  return Math.round(Math.min(maxY, Math.max(0, window.scrollY + rect.top - desiredTop)));
}

function motion(): ScrollBehavior {
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}

let settleToken = 0;

/**
 * Content above the target can change height while the smooth scroll runs (images, animations,
 * expanding cards), which leaves the section misaligned. Once the scroll stops, measure again and
 * correct the position, unless the user has scrolled somewhere else in the meantime.
 */
function settleOnChapter(el: HTMLElement) {
  const token = ++settleToken;
  const startedAt = performance.now();
  let lastY = window.scrollY;
  let stableFrames = 0;
  let corrections = 0;

  const userEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  const cancel = () => { if (token === settleToken) settleToken += 1; };
  const cleanup = () => userEvents.forEach(type => window.removeEventListener(type, cancel));
  userEvents.forEach(type => window.addEventListener(type, cancel, { passive: true }));

  const tick = () => {
    if (token !== settleToken) { cleanup(); return; }
    const y = window.scrollY;
    stableFrames = Math.abs(y - lastY) < 0.5 ? stableFrames + 1 : 0;
    lastY = y;

    if (stableFrames >= 8) {
      const target = chapterTargetY(el);
      const off = Math.abs(target - y);
      if (off <= 1 || off > window.innerHeight || corrections >= 2) { cleanup(); return; }
      corrections += 1;
      stableFrames = 0;
      window.scrollTo({ top: target, behavior: off < 160 ? 'instant' : motion() });
    }
    if (performance.now() - startedAt < 4000) window.requestAnimationFrame(tick);
    else cleanup();
  };
  window.requestAnimationFrame(tick);
}

/** Scrolls smoothly to a chapter or section while accounting for the sticky header and card framing. */
export function scrollToChapterAligned(id: string, behavior: ScrollBehavior = motion()) {
  if (id === 'inicio' || id === 'case-overview') {
    settleToken += 1;
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  window.scrollTo({ top: chapterTargetY(el), behavior });
  settleOnChapter(el);
}

/** Desktop wheels advance at chapter boundaries; taller chapters scroll normally inside. */
export function bindChapterWheel(navigate: (id: string) => void) {
  const desktop = matchMedia('(min-width: 961px) and (pointer: fine)');
  let lastWheel = -Infinity;
  let consumed = false;
  let travellingTo: HTMLElement | undefined;
  let startedAt = 0;
  let distance = 0;
  const resetGesture = () => {
    lastWheel = -Infinity;
    consumed = false;
    travellingTo = undefined;
    distance = 0;
  };
  const wheel = (event: WheelEvent) => {
    if (event.defaultPrevented || !desktop.matches || !event.cancelable || event.ctrlKey || event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        document.querySelector('dialog[open], [aria-modal="true"]') ||
        (event.target instanceof Element && event.target.closest('.chapter-rail, input, textarea, select, [contenteditable="true"]'))) return;
    const now = performance.now();
    if (distance && Math.sign(distance) !== Math.sign(event.deltaY)) resetGesture();
    const travelling = travellingTo && now - startedAt < 1200 &&
      Math.abs(chapterTargetY(travellingTo) - window.scrollY) > 2;
    if (!travelling && now - lastWheel > 180) { consumed = false; distance = 0; }
    lastWheel = now;
    if (consumed) { event.preventDefault(); return; }

    const chapters = Array.from(document.querySelectorAll<HTMLElement>('main > .section, #portfolio .showcase-card'));
    const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
    let current = 0;
    while (current + 1 < chapters.length && chapters[current + 1].getBoundingClientRect().top <= header + 2) current++;
    const direction = Math.sign(event.deltaY);
    const next = chapters[current + direction];
    if (!next) return;
    const rect = chapters[current].getBoundingClientRect();
    // In list mode the portfolio introduction ends where the first project starts.
    const bottom = Math.min(rect.bottom, chapters[current + 1]?.getBoundingClientRect().top ?? Infinity);
    if (direction > 0 ? bottom > innerHeight + 2 : rect.top < header - 2) return;
    event.preventDefault();
    distance += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (Math.abs(distance) < 28) return;
    consumed = true;
    travellingTo = next;
    startedAt = now;
    navigate(next.id);
  };
  window.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('pointerdown', resetGesture, { passive: true });
  window.addEventListener('keydown', resetGesture);
  return () => {
    window.removeEventListener('wheel', wheel);
    window.removeEventListener('pointerdown', resetGesture);
    window.removeEventListener('keydown', resetGesture);
  };
}

export function ChapterRail({ lang, chapters, activeId, ariaLabel, onSelect }: ChapterRailProps) {
  const activeIndex = Math.max(0, chapters.findIndex(c => c.id === activeId));
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter = activeIndex < chapters.length - 1 ? chapters[activeIndex + 1] : null;

  return (
    <aside className="chapter-rail" aria-label={ariaLabel}>
      <nav className="chapter-rail-list" aria-label={ariaLabel}>
        {chapters.map(chapter => {
          const isActive = chapter.id === activeId;
          const classes = [
            'chapter-rail-item',
            chapter.isSub ? 'is-sub' : '',
            isActive ? 'is-active' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={chapter.id}
              type="button"
              className={classes}
              aria-current={isActive ? 'location' : undefined}
              aria-label={`${chapter.num} ${chapter.label}`}
              onClick={() => onSelect(chapter.id)}
            >
              <span className="chapter-rail-label">
                <em>{chapter.num}</em>
                {chapter.label}
              </span>
              <span className="chapter-rail-tick" aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      <div className="chapter-rail-steppers">
        <button
          type="button"
          className="chapter-rail-step"
          disabled={!prevChapter}
          aria-label={prevChapter ? `${lang === 'pt' ? 'Anterior' : 'Previous'}: ${prevChapter.label}` : (lang === 'pt' ? 'Início da página' : 'Start of page')}
          onClick={() => prevChapter && onSelect(prevChapter.id)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
        <button
          type="button"
          className="chapter-rail-step"
          disabled={!nextChapter}
          aria-label={nextChapter ? `${lang === 'pt' ? 'Próximo' : 'Next'}: ${nextChapter.label}` : (lang === 'pt' ? 'Fim da página' : 'End of page')}
          onClick={() => nextChapter && onSelect(nextChapter.id)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
