import { useCallback, useEffect, useRef, useState } from 'react';
import { TRANSLATIONS, type Locale, type Panel } from './data';

const copy = {
  pt: { like: 'Curtir o portfólio', sent: 'Enviado', retry: 'Tentar de novo' },
  en: { like: 'Like this portfolio', sent: 'Sent', retry: 'Try again' },
  es: { like: 'Me gusta el portafolio', sent: 'Enviado', retry: 'Reintentar' },
  fr: { like: 'Aimer le portfolio', sent: 'Envoyé', retry: 'Réessayer' },
};

export function PortfolioRelay({ lang, panel, onSelect }: {
  lang: Locale; panel: Panel; onSelect: (panel: Panel) => void;
}) {
  const t = TRANSLATIONS[lang];
  const [pulse, setPulse] = useState(0);
  const wires = { projects: 'M50 0 C50 58 24 42 24 100', experience: 'M50 0 C50 58 76 42 76 100' };
  return <div className="portfolio-relay">
    <h2>{t.portfolioHeading}</h2>
    <svg className="relay-wires" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d={wires.projects + ' ' + wires.experience} />
      <g key={pulse}>
        <path className="relay-path" d={wires[panel]} pathLength="1" />
        <path className="relay-pulse" d={wires[panel]} pathLength="1" />
      </g>
    </svg>
    <div className="relay-options" role="tablist" aria-label={t.portfolioHeading} aria-orientation="horizontal">
      {(['projects','experience'] as const).map(key =>
        <button key={key} type="button" role="tab" aria-selected={panel === key}
          tabIndex={panel === key ? 0 : -1}
          onKeyDown={event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            const other = event.currentTarget.parentElement?.querySelector<HTMLButtonElement>('[aria-selected=false]');
            other?.focus();
            other?.click();
          }}
          onClick={() => {
            setPulse(previous => previous + 1);
            onSelect(key);
          }}>
          <span key={pulse} aria-hidden="true">{key === 'projects' ? '⌘' : '✦'}</span>
          {key === 'projects' ? t.portfolioTabProjects : t.portfolioTabExperience}
        </button>)}
    </div>
  </div>;
}

export function FoldSend({ lang, sending, result }: {
  lang: Locale; sending: boolean; result?: 'success' | 'error';
}) {
  const t = TRANSLATIONS[lang];
  const state = sending ? 'pending' : result ?? 'ready';
  const labels = { ready: t.formButton, pending: t.formSending, success: copy[lang].sent, error: copy[lang].retry };
  return <button type="submit" className="btn btn-primary full fold-send" data-state={state}
    disabled={sending} aria-busy={sending}>
    <span className="fold-icon" aria-hidden="true">
      <span className="paper-plane"><i/><i/><i/></span>
      {result === 'success' && <span className="plane-check">✓</span>}
    </span>
    <span key={state}>{labels[state]}</span>
  </button>;
}

const projectUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const configured = Boolean(projectUrl && publishableKey?.startsWith('sb_publishable_'));
const pendingKey = 'portfolio-like-to-sync';
const saved = {
  pt: 'Reação salva neste navegador. Aguardando sincronização.',
  en: 'Reaction saved in this browser. Awaiting sync.',
  fr: 'Réaction enregistrée dans ce navigateur. Synchronisation en attente.',
  es: 'Reacción guardada en este navegador. Sincronización pendiente.',
};
function readPending(): boolean | undefined {
  try {
    const value = localStorage.getItem(pendingKey);
    return value === null ? undefined : value === '1';
  } catch { return undefined; }
}
const retry = {
  pt: 'Curtidas indisponíveis. Tentar de novo',
  en: 'Likes unavailable. Try again',
  es: 'Me gusta no disponible. Reintentar',
  fr: 'Mentions indisponibles. Réessayer',
};

interface LikeState { count: number; liked: boolean }

function visitorId() {
  const key = 'portfolio-visitor';
  try {
    const existing = localStorage.getItem(key);
    if (existing && /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(existing)) return existing;
    localStorage.setItem(key, crypto.randomUUID());
    return localStorage.getItem(key);
  } catch {
    return crypto.randomUUID();
  }
}

async function requestLikes(visitor: string, signal: AbortSignal, desired?: boolean): Promise<LikeState> {
  const response = await fetch(projectUrl + '/rest/v1/rpc/portfolio_like', {
    method: 'POST',
    headers: { apikey: publishableKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitor, desired }),
    signal,
  });
  if (!response.ok) throw new Error('Like request failed');
  const result = await response.json();
  if (!Number.isSafeInteger(result?.count) || result.count < 0 || typeof result.liked !== 'boolean') {
    throw new Error('Invalid like count');
  }
  return result;
}

export function RockLike({ lang }: { lang: Locale }) {
  const [visitor] = useState(() => configured ? visitorId() : null);
  const [queued, setQueued] = useState(readPending);
  const [state, setState] = useState<LikeState | null>(null);
  const [failed, setFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [animated, setAnimated] = useState(false);
  const request = useRef<AbortController | null>(null);

  const refresh = useCallback(async (desired?: boolean) => {
    if (!visitor || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    setPending(true);
    try {
      const intended = desired ?? readPending();
      const result = await requestLikes(visitor, controller.signal, intended);
      if (request.current !== controller) return;
      setAnimated(desired !== undefined);
      setState(result);
      if (intended !== undefined && readPending() === intended) {
        try { localStorage.removeItem(pendingKey); } catch { /* Private browsing */ }
      }
      setQueued(readPending());
      setFailed(false);
    } catch {
      if (request.current === controller) setFailed(true);
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) {
        request.current = null;
        setPending(false);
      }
    }
  }, [visitor]);

  useEffect(() => {
    const sync = () => { void refresh(); };
    sync();
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('focus', sync);
      request.current?.abort();
      request.current = null;
    };
  }, [refresh]);

  const label = copy[lang].like;
  const liked = queued ?? state?.liked ?? false;
  function react() {
    const next = !liked;
    setAnimated(true);
    setQueued(next);
    try { localStorage.setItem(pendingKey, next ? '1' : '0'); } catch { /* Keep the reaction for this visit. */ }
    if (visitor) void refresh(next);
  }
  return <div className="reaction-control"><button type="button" className="rock-like" aria-pressed={liked} data-animated={animated}
    disabled={pending} aria-busy={pending} title={label}
    aria-label={state ? label + ', ' + state.count : label}
    onClick={react}>
    <span key={String(liked)} aria-hidden="true">🤘</span>
    <span className="rock-count" aria-live="polite"><b key={state?.count}>{state?.count ?? (liked ? '✓' : '+')}</b></span>
  </button>
    {queued !== undefined && <small role="status">{saved[lang]}</small>}
    {failed && <button type="button" className="like-retry" disabled={pending} onClick={() => void refresh(queued)}>{retry[lang]}</button>}
  </div>;
}
