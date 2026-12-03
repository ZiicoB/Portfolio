import { useEffect, useRef, useState } from 'react';
import type { Locale, Theme } from './data';

interface HCaptchaApi {
  render: (
    container: HTMLElement,
    params: {
      sitekey: string;
      theme?: 'light' | 'dark';
      hl?: string;
      size?: 'normal' | 'compact';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    },
  ) => string | number;
  reset: (widgetId?: string | number) => void;
  remove?: (widgetId?: string | number) => void;
}

declare global {
  interface Window {
    hcaptcha?: HCaptchaApi;
    __hcaptchaReadyPromise?: Promise<HCaptchaApi>;
    __onHCaptchaScriptLoad?: () => void;
  }
}

function loadHCaptchaScript(): Promise<HCaptchaApi> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Browser environment unavailable'));
  }
  if (window.hcaptcha) {
    return Promise.resolve(window.hcaptcha);
  }
  if (window.__hcaptchaReadyPromise) {
    return window.__hcaptchaReadyPromise;
  }

  window.__hcaptchaReadyPromise = new Promise<HCaptchaApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-hcaptcha-script="true"]');
    window.__onHCaptchaScriptLoad = () => {
      if (window.hcaptcha) {
        resolve(window.hcaptcha);
      } else {
        reject(new Error('hCaptcha API did not initialize'));
      }
    };

    if (existing) {
      existing.addEventListener('error', () => reject(new Error('Failed to load hCaptcha script')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://js.hcaptcha.com/1/api.js?onload=__onHCaptchaScriptLoad&render=explicit&recaptchacompat=off';
    script.async = true;
    script.defer = true;
    script.dataset.hcaptchaScript = 'true';
    script.onerror = () => {
      window.__hcaptchaReadyPromise = undefined;
      reject(new Error('Failed to load hCaptcha script'));
    };
    document.head.appendChild(script);
  });

  return window.__hcaptchaReadyPromise;
}

interface HCaptchaWidgetProps {
  sitekey: string;
  theme: Theme;
  lang: Locale;
  resetSignal: number;
  onVerify: (token: string) => void;
  onExpire: () => void;
  onLoadError: () => void;
}

/** Lazily loads and renders the explicit Web3Forms-compatible hCaptcha widget. */
export function HCaptchaWidget({
  sitekey,
  theme,
  lang,
  resetSignal,
  onVerify,
  onExpire,
  onLoadError,
}: HCaptchaWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | number | null>(null);
  const callbacksRef = useRef({ onVerify, onExpire, onLoadError });
  callbacksRef.current = { onVerify, onExpire, onLoadError };

  const [isLoading, setIsLoading] = useState(true);
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 380 : false,
  );

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 380);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let active = true;
    const container = containerRef.current;
    if (!container) return;

    setIsLoading(true);
    loadHCaptchaScript()
      .then((api) => {
        if (!active || !containerRef.current) return;
        containerRef.current.innerHTML = '';
        const id = api.render(containerRef.current, {
          sitekey,
          theme: theme === 'light' ? 'light' : 'dark',
          hl: lang,
          size: compact ? 'compact' : 'normal',
          callback: (token: string) => callbacksRef.current.onVerify(token),
          'expired-callback': () => callbacksRef.current.onExpire(),
          'error-callback': () => callbacksRef.current.onExpire(),
        });
        widgetIdRef.current = id;
        setIsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setIsLoading(false);
        callbacksRef.current.onLoadError();
      });

    return () => {
      active = false;
      const api = window.hcaptcha;
      const widgetId = widgetIdRef.current;
      widgetIdRef.current = null;
      if (api && widgetId !== null) {
        try {
          api.remove?.(widgetId);
        } catch {
          /* ignore cleanup failures */
        }
      }
      if (container) container.innerHTML = '';
    };
  }, [sitekey, theme, lang, compact]);

  useEffect(() => {
    if (resetSignal <= 0) return;
    const api = window.hcaptcha;
    const widgetId = widgetIdRef.current;
    if (api && widgetId !== null) {
      try {
        api.reset(widgetId);
      } catch {
        /* ignore reset failures */
      }
    }
  }, [resetSignal]);

  return (
    <div className="hcaptcha-slot">
      {isLoading && <span className="hcaptcha-loading">hCaptcha...</span>}
      <div ref={containerRef} className="hcaptcha-mount" />
    </div>
  );
}
