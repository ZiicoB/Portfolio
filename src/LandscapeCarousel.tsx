import { useEffect, useRef, useState } from 'react';
import { resolveAssetUrl, type Locale } from './data';

const landscapes: { id: string; pt: string; en: string }[] = [
  { id: '1470770841072-f978cf4d019e', pt: 'Chalé no lago', en: 'Lakeside cabin' },
  { id: '1470252649378-9c29740c9fa8', pt: 'Manhã de névoa', en: 'Misty morning' },
  { id: '1441974231531-c6227db76b6e', pt: 'Trilha na mata', en: 'Forest trail' },
  { id: '1509316785289-025f5b846b35', pt: 'Vale vermelho', en: 'Red rock valley' },
  { id: '1464822759023-fed622ff2c3b', pt: 'Picos nevados', en: 'Snowy peaks' },
  { id: '1473116763249-2faaef81ccda', pt: 'Sol sobre o mar', en: 'Sun over the sea' },
  { id: '1472214103451-9374bd1c798e', pt: 'Colinas verdes', en: 'Green hills' },
  { id: '1519681393784-d120267933ba', pt: 'Céu estrelado', en: 'Starry sky' },
];

const count = landscapes.length;
const angle = 360 / count;
const wrap = (index: number) => ((index % count) + count) % count;

export function LandscapeCarousel({ lang }: { lang: Locale }) {
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; origin: number; width: number; lastX: number; time: number; speed: number } | null>(null);
  const moved = useRef(false);
  const [position, setPosition] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const front = wrap(Math.round(position));

  useEffect(() => {
    if (!flipped) return;
    const close = (event: PointerEvent) => {
      if (!(event.target instanceof Element && stage.current?.contains(event.target.closest('button')))) {
        setFlipped(false);
      }
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [flipped]);

  function turn(steps: number) {
    setFlipped(false);
    setPosition(current => Math.round(current) + steps);
  }

  function release(time?: number) {
    const gesture = drag.current;
    if (!gesture) return;
    const flick =
      time && time - gesture.time < 90 && !matchMedia('(prefers-reduced-motion: reduce)').matches
        ? Math.max(-1, Math.min(1, (gesture.speed * 100) / gesture.width))
        : 0;
    drag.current = null;
    setDragging(false);
    setPosition(current => Math.round(current - flick));
  }

  return (
    <div className="motion-card carousel-card">
      <span className="motion-title">Circular Carousel</span>
      <div
        className="landscape-stage"
        ref={stage}
        data-dragging={dragging}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          moved.current = false;
          drag.current = {
            x: event.clientX,
            origin: position,
            width: event.currentTarget.clientWidth / 3,
            lastX: event.clientX,
            time: event.timeStamp,
            speed: 0,
          };
        }}
        onPointerMove={event => {
          if (!event.isPrimary || !drag.current || !event.buttons) return;
          const delta = event.clientX - drag.current.x;
          if (Math.abs(delta) < 4 && !moved.current) return;
          drag.current.speed = (event.clientX - drag.current.lastX) / Math.max(1, event.timeStamp - drag.current.time);
          drag.current.time = event.timeStamp;
          drag.current.lastX = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
          moved.current = true;
          setDragging(true);
          setFlipped(false);
          setPosition(drag.current.origin - delta / drag.current.width);
        }}
        onPointerUp={event => release(event.timeStamp)}
        onPointerCancel={() => release()}
        onLostPointerCapture={event => {
          if (event.target === event.currentTarget) release();
        }}
        onPointerLeave={() => {
          if (!moved.current) drag.current = null;
        }}
        onKeyDown={event => {
          if (event.key === 'Escape') setFlipped(false);
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          const step = event.key === 'ArrowRight' ? 1 : -1;
          turn(step);
          stage.current?.querySelectorAll('button')[wrap(front + step)]?.focus({ preventScroll: true });
        }}
      >
        <div className="landscape-ring" style={{ transform: `rotateX(-6deg) rotateY(${-position * angle}deg)` }}>
          {landscapes.map((photo, i) => {
            const distance = wrap(i - front + count / 2) - count / 2;
            const isBack = i === front && flipped;
            return (
              <button
                key={photo.id}
                type="button"
                tabIndex={i === front ? 0 : -1}
                aria-label={photo[lang]}
                aria-pressed={isBack}
                style={{ transform: `rotateY(${i * angle}deg) translateZ(var(--orbit))` }}
                onClick={event => {
                  if (event.detail && moved.current) return;
                  if (distance === 0) setFlipped(current => !current);
                  else turn(distance);
                }}
              >
                <span className="photo-flip">
                  <img src={resolveAssetUrl(`assets/landscape-${photo.id}.webp`)} alt="" draggable={false} />
                  <span className="photo-back">
                    <img src={resolveAssetUrl(`assets/landscape-${photo.id}.webp`)} alt="" draggable={false} />
                    <small>{photo[lang]}</small>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
