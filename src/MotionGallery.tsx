import { useEffect, useRef, useState } from 'react';
import type { Locale } from './data';
import { LandscapeCarousel } from './LandscapeCarousel';
import { CodeSlots, RubberSegment, SwipeRow } from './LabControls';

const hints: Record<Locale, string> = {
  pt: 'Role ou arraste',
  en: 'Scroll or drag',
};

// The turntable image contains one revolution in eight columns and six rows.
const columns = 8;
const rows = 6;
const frameCount = columns * rows;

function wrapFrame(value: number) {
  return ((value % frameCount) + frameCount) % frameCount;
}

function CarSequence({ lang }: { lang: Locale }) {
  const card = useRef<HTMLDivElement>(null);
  const dragX = useRef<number | null>(null);
  const [position, setPosition] = useState(0);
  const frame = Math.round(position) % frameCount;
  const column = frame % columns;
  const row = Math.floor(frame / columns);

  useEffect(() => {
    const element = card.current;
    if (!element) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pendingFrames = 0;
    let animation = 0;

    // Show intermediate angles even when one mouse-wheel tick spans several frames.
    function advance() {
      const step = Math.sign(pendingFrames) * Math.max(1, Math.abs(pendingFrames) / 5);
      const change = Math.abs(pendingFrames) < 1 ? pendingFrames : step;
      pendingFrames -= change;
      setPosition(current => wrapFrame(current + change));
      animation = pendingFrames ? requestAnimationFrame(advance) : 0;
    }

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const change = (delta * unit) / 20;
      if (reducedMotion.matches) {
        setPosition(current => wrapFrame(current + change));
        return;
      }
      pendingFrames += change;
      if (!animation) animation = requestAnimationFrame(advance);
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      element.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(animation);
    };
  }, []);

  return (
    <div
      className="motion-card car-card"
      ref={card}
      role="slider"
      tabIndex={0}
      aria-label={hints[lang]}
      aria-valuemin={0}
      aria-valuemax={frameCount - 1}
      aria-valuenow={frame}
      aria-valuetext={`${Math.round((frame * 360) / frameCount)}°`}
      onKeyDown={event => {
        const steps: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };
        if (!(event.key in steps) && event.key !== 'Home' && event.key !== 'End') return;
        event.preventDefault();
        if (event.key === 'Home') setPosition(0);
        else if (event.key === 'End') setPosition(frameCount - 1);
        else setPosition(wrapFrame(frame + steps[event.key]));
      }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        dragX.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (!event.isPrimary || dragX.current === null) return;
        const change = event.clientX - dragX.current;
        dragX.current = event.clientX;
        setPosition(current => wrapFrame(current + change / 4));
      }}
      onPointerUp={() => {
        dragX.current = null;
      }}
      onPointerCancel={() => {
        dragX.current = null;
      }}
      onLostPointerCapture={() => {
        dragX.current = null;
      }}
    >
      <span className="motion-title">Scroll Image Sequence</span>
      <div
        className="coupe-sprite"
        style={{
          backgroundSize: `${columns * 100}% ${rows * 100}%`,
          backgroundPosition: `${(column * 100) / (columns - 1)}% ${(row * 100) / (rows - 1)}%`,
        }}
      />
      <small>{hints[lang]}</small>
    </div>
  );
}

export function MotionGallery({ lang }: { lang: Locale }) {
  return (
    <div className="lab-canvas">
      <LandscapeCarousel lang={lang} />
      <CarSequence lang={lang} />
      <RubberSegment lang={lang} />
      <CodeSlots lang={lang} />
      <SwipeRow lang={lang} />
    </div>
  );
}
