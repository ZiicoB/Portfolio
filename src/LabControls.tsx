import { useRef, useState } from 'react';
import type { Locale } from './data';

const labels: Record<
  Locale,
  {
    grid: string;
    list: string;
    digits: string;
    complete: string;
    swipe: string;
    archive: string;
    remove: string;
    archivedUndo: string;
    deletedUndo: string;
  }
> = {
  pt: {
    grid: 'Grade',
    list: 'Lista',
    digits: 'Digite seis números de exemplo',
    complete: 'Código completo',
    swipe: 'Deslize para a esquerda',
    archive: 'Arquivar',
    remove: 'Excluir',
    archivedUndo: 'Arquivado · Desfazer',
    deletedUndo: 'Excluído · Desfazer',
  },
  en: {
    grid: 'Grid',
    list: 'List',
    digits: 'Enter six sample digits',
    complete: 'Code complete',
    swipe: 'Swipe left',
    archive: 'Archive',
    remove: 'Delete',
    archivedUndo: 'Archived · Undo',
    deletedUndo: 'Deleted · Undo',
  },
};

export function RubberSegment({ lang }: { lang: Locale }) {
  const [mode, setMode] = useState<'grid' | 'list' | null>(null);
  return (
    <div className="motion-card menu-card">
      <span className="motion-title">Rubber Segment</span>
      <div className="rubber-menu" data-selection={mode}>
        {(['grid', 'list'] as const).map(key => (
          <button type="button" key={key} aria-pressed={mode === key} onClick={() => setMode(key)}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              {key === 'grid'
                ? [2, 11].flatMap(x => [2, 11].map(y => <rect key={`${x}-${y}`} x={x} y={y} width="6.5" height="6.5" rx="1.6" />))
                : <path d="M3 4h.5M3 10h.5M3 16h.5M7 4h10M7 10h10M7 16h10" />}
            </svg>
            {labels[lang][key]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CodeSlots({ lang }: { lang: Locale }) {
  const [value, setValue] = useState('');
  const [caret, setCaret] = useState(0);
  const complete = value.length === 6;

  return (
    <div className="motion-card slots-card">
      <span className="motion-title">Code Slots</span>
      <label className="code-slots" data-complete={complete}>
        <input
          type="text"
          autoComplete="off"
          inputMode="numeric"
          aria-label={labels[lang].digits}
          value={value}
          onChange={event => {
            const input = event.currentTarget;
            const digits = input.value.replace(/\D/g, '').slice(0, 6);
            setValue(digits);
            setCaret(Math.min(input.selectionStart ?? digits.length, digits.length));
          }}
          onSelect={event => setCaret(event.currentTarget.selectionStart ?? 0)}
          onClick={event => {
            const input = event.currentTarget;
            const bounds = input.getBoundingClientRect();
            const rawSlot = Math.floor(((event.clientX - bounds.left) * 6) / bounds.width);
            const pos = Math.max(0, Math.min(rawSlot, value.length));
            input.setSelectionRange(pos, Math.min(pos + 1, value.length));
          }}
        />
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} data-caret={index === caret} aria-hidden="true">
            {value[index] && <b key={value[index]}>{value[index]}</b>}
          </span>
        ))}
        {complete && <i aria-hidden="true">✓</i>}
      </label>
      <span className="sr-only" aria-live="polite">
        {complete ? labels[lang].complete : ''}
      </span>
    </div>
  );
}

export function SwipeRow({ lang }: { lang: Locale }) {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState<'ready' | 'removing' | 'removed'>('ready');
  const [outcome, setOutcome] = useState<'archive' | 'delete'>('delete');
  const origin = useRef(0);
  const moved = useRef(false);
  const copy = labels[lang];
  const drawer = 112;

  function dismiss(kind: 'archive' | 'delete') {
    setOutcome(kind);
    setPhase(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'removed' : 'removing');
    setOffset(0);
  }

  return (
    <div className="motion-card swipe-card">
      <span className="motion-title">Swipe Row</span>
      {phase === 'removed' ? (
        <button className="restore-row" type="button" onClick={() => setPhase('ready')}>
          ↶ {outcome === 'archive' ? copy.archivedUndo : copy.deletedUndo}
        </button>
      ) : (
        <div
          className="swipe-row"
          data-dragging={dragging}
          data-phase={phase}
          onAnimationEnd={event => {
            if (event.target === event.currentTarget && phase === 'removing') setPhase('removed');
          }}
        >
          <button
            type="button"
            className="swipe-handle"
            aria-expanded={offset > 0}
            style={{ transform: phase === 'removing' ? 'translateX(-100%)' : `translateX(-${offset}px)` }}
            onClick={event => {
              if (!event.detail || !moved.current) setOffset(offset ? 0 : drawer);
            }}
            onPointerDown={event => {
              if (event.button !== 0 || !event.isPrimary) return;
              moved.current = false;
              origin.current = event.clientX + offset;
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
            }}
            onPointerMove={event => {
              if (!dragging || !event.isPrimary) return;
              const next = Math.max(0, origin.current - event.clientX);
              if (!moved.current && Math.abs(next - offset) < 4) return;
              moved.current = true;
              setOffset(Math.min(next, drawer));
            }}
            onPointerUp={() => {
              setDragging(false);
              setOffset(offset > drawer / 2 ? drawer : 0);
            }}
            onPointerCancel={() => {
              setDragging(false);
              setOffset(0);
            }}
          >
            <span aria-hidden="true">‹‹</span>
            {copy.swipe}
          </button>

          <div className="swipe-actions" inert={offset === 0}>
            <button type="button" className="archive-row" aria-label={copy.archive} onClick={() => dismiss('archive')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="4" rx="1" />
                <path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
                <path d="M10 12h4" />
              </svg>
            </button>
            <button type="button" className="remove-row" aria-label={copy.remove} onClick={() => dismiss('delete')}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
