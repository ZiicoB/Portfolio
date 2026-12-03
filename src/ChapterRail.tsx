export interface ChapterItem {
  id: string;
  num: string;
  label: string;
  isSub?: boolean;
}

interface ChapterRailProps {
  chapters: ChapterItem[];
  activeId: string;
  ariaLabel: string;
  onSelect: (id: string) => void;
}

/** Scrolls smoothly to a chapter or section while accounting for the sticky header and card framing. */
export function scrollToChapterAligned(id: string) {
  if (id === 'inicio' || id === 'case-overview') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 80;
  const availableHeight = window.innerHeight - headerHeight;

  if (id === 'portfolio') {
    const heading = el.querySelector<HTMLElement>('.section-title, .section-header, .container') ?? el;
    const rect = heading.getBoundingClientRect();
    const desiredTop = headerHeight + 24;
    const targetY = Math.max(0, window.scrollY + rect.top - desiredTop);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    return;
  }

  if (id === 'sobre' || id === 'contato') {
    const contentEl = el.querySelector<HTMLElement>('.container') ?? el;
    const rect = contentEl.getBoundingClientRect();
    const centeredOffset = (availableHeight - rect.height) / 2;
    const desiredTop =
      rect.height < availableHeight - 40
        ? headerHeight + Math.min(36, Math.max(22, centeredOffset))
        : headerHeight + 22;
    const targetY = Math.max(0, window.scrollY + rect.top - desiredTop);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    return;
  }

  const rect = el.getBoundingClientRect();
  const shouldCenterCard = el.classList.contains('showcase-card') && rect.height < availableHeight - 24;
  const desiredTop = shouldCenterCard
    ? headerHeight + Math.max(20, (availableHeight - rect.height) / 2)
    : headerHeight + 24;

  const targetY = Math.max(0, window.scrollY + rect.top - desiredTop);
  window.scrollTo({ top: targetY, behavior: 'smooth' });
}

/** Fixed right-side chapter rail modeled after christianbj.com/void. */
export function ChapterRail({ chapters, activeId, ariaLabel, onSelect }: ChapterRailProps) {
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
          aria-label={prevChapter ? `Anterior: ${prevChapter.label}` : 'Início da página'}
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
          aria-label={nextChapter ? `Próximo: ${nextChapter.label}` : 'Fim da página'}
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
