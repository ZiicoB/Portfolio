import { useRef, useState } from 'react';
import type { Locale } from './data';

const labels = {
  pt: { grid: 'Grade', list: 'Lista', digits: 'Digite seis números de exemplo', swipe: 'Deslize para a esquerda', remove: 'Excluir', undo: 'Desfazer' },
  en: { grid: 'Grid', list: 'List', digits: 'Enter six sample digits', swipe: 'Swipe left', remove: 'Delete', undo: 'Undo' },
  es: { grid: 'Cuadrícula', list: 'Lista', digits: 'Escribe seis dígitos de ejemplo', swipe: 'Desliza a la izquierda', remove: 'Eliminar', undo: 'Deshacer' },
  fr: { grid: 'Grille', list: 'Liste', digits: 'Saisir six chiffres fictifs', swipe: 'Glissez à gauche', remove: 'Supprimer', undo: 'Annuler' },
};

export function RubberSegment({ lang }: { lang: Locale }) {
  const [mode, setMode] = useState<'grid' | 'list' | null>(null);
  return <div className="motion-card menu-card">
    <span className="motion-title">Rubber Segment</span>
    <div className="rubber-menu" data-selection={mode}>
      {(['grid', 'list'] as const).map(key =>
        <button type="button" key={key} aria-pressed={mode === key} onClick={() => setMode(key)}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            {key === 'grid' ? [2, 11].flatMap(x => [2, 11].map(y =>
              <rect key={x + '-' + y} x={x} y={y} width="6.5" height="6.5" rx="1.6" />))
              : <path d="M3 4h.5M3 10h.5M3 16h.5M7 4h10M7 10h10M7 16h10" />}
          </svg>
          {labels[lang][key]}
        </button>)}
    </div>
  </div>;
}

export function CodeSlots({ lang }: { lang: Locale }) {
  const [value, setValue] = useState('');
  const [caret, setCaret] = useState(0);
  const complete = value.length === 6;
  return <div className="motion-card slots-card">
    <span className="motion-title">Code Slots</span>
    <label className="code-slots" data-complete={complete}>
      <input type="text" autoComplete="off" inputMode="numeric" aria-label={labels[lang].digits}
        value={value} onChange={event => {
          const input = event.currentTarget;
          const digits = input.value.replace(/\D/g, '').slice(0, 6);
          setValue(digits);
          setCaret(Math.min(input.selectionStart ?? digits.length, digits.length));
        }}
        onSelect={event => setCaret(event.currentTarget.selectionStart ?? 0)}
        onClick={event => {
          const input = event.currentTarget;
          const bounds = input.getBoundingClientRect();
          const slot = Math.floor((event.clientX - bounds.left) * 6 / bounds.width);
          input.setSelectionRange(slot, slot + 1);
        }} />
      {Array.from({ length: 6 }, (_, index) =>
        <span key={index} data-caret={index === caret} aria-hidden="true">
          {value[index] && <b key={value[index]}>{value[index]}</b>}
        </span>)}
      {complete && <i aria-hidden="true">✓</i>}
    </label>
  </div>;
}

export function SwipeRow({ lang }: { lang: Locale }) {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [phase, setPhase] = useState<'ready' | 'removing' | 'removed'>('ready');
  const origin = useRef(0);
  const moved = useRef(false);
  const copy = labels[lang];
  const drawer = 64;

  function remove() {
    setPhase(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'removed' : 'removing');
    setOffset(0);
  }

  return <div className="motion-card swipe-card">
    <span className="motion-title">Swipe Row</span>
    {phase === 'removed' ? <button className="restore-row" type="button" onClick={() => setPhase('ready')}>↶ {copy.undo}</button> :
      <div className="swipe-row" data-dragging={dragging} data-phase={phase}
        onAnimationEnd={event => {
          if (event.target === event.currentTarget && phase === 'removing') setPhase('removed');
        }}>
        <button type="button" className="swipe-handle" aria-expanded={offset > 0}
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
            setOffset(Math.min(next, event.currentTarget.clientWidth));
          }}
          onPointerUp={event => {
            setDragging(false);
            if (offset > event.currentTarget.clientWidth * .72) remove();
            else setOffset(offset > drawer / 2 ? drawer : 0);
          }}
          onPointerCancel={() => { setDragging(false); setOffset(0); }}>
          <span aria-hidden="true">‹‹</span>{copy.swipe}
        </button>
        <button type="button" className="remove-row" aria-label={copy.remove} inert={offset === 0} onClick={remove}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>
          </svg>
        </button>
      </div>}
  </div>;
}
