import { useState } from 'react';
import { techFamily, type Locale, type Theme } from './data';

interface HeroStudioPanelProps {
  theme: Theme;
  lang: Locale;
  onCycleTheme: () => void;
  onOpenFeatured: () => void;
}

type StudioTab = 'interface' | 'tokens' | 'stack';

const THEME_TOKENS: Record<Theme, { label: string; bg: string; surface: string; accent: string; solid: string }> = {
  night: { label: 'Night', bg: '#0e091d', surface: '#21173f', accent: '#ccaef7', solid: '#733df5' },
  light: { label: 'Light', bg: '#e6e8f0', surface: '#f5f6fb', accent: '#5e24be', solid: '#6d28d9' },
  mist: { label: 'Graphite', bg: '#56585d', surface: '#2a2b32', accent: '#bc85ff', solid: '#7c3aed' },
};

/** Interactive purple-aligned developer studio showcase replacing the generic hero SVG. */
export function HeroStudioPanel({ theme, lang, onCycleTheme, onOpenFeatured }: HeroStudioPanelProps) {
  const [tab, setTab] = useState<StudioTab>('interface');
  const activeTokens = THEME_TOKENS[theme];
  const isPt = lang === 'pt';

  return (
    <div className="hero-studio" data-enter="panel">
      <div className="hero-studio-glow" aria-hidden="true" />
      <div className="hero-studio-frame">
        <div className="hero-studio-bar">
          <div className="hero-studio-tabs" role="tablist" aria-label={isPt ? 'Visualização do estúdio' : 'Studio preview'}>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'interface'}
              className={tab === 'interface' ? 'hero-studio-tab is-active' : 'hero-studio-tab'}
              onClick={() => setTab('interface')}
            >
              Interface
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'tokens'}
              className={tab === 'tokens' ? 'hero-studio-tab is-active' : 'hero-studio-tab'}
              onClick={() => setTab('tokens')}
            >
              Tokens
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'stack'}
              className={tab === 'stack' ? 'hero-studio-tab is-active' : 'hero-studio-tab'}
              onClick={() => setTab('stack')}
            >
              Stack
            </button>
          </div>

          <button
            type="button"
            className="hero-studio-theme-pill"
            onClick={onCycleTheme}
            title={isPt ? 'Alternar tema ao vivo' : 'Cycle live theme'}
          >
            <span className="hero-studio-swatch" style={{ background: activeTokens.solid }} />
            <span>{activeTokens.label}</span>
          </button>
        </div>

        {tab === 'interface' && (
          <div className="hero-studio-body">
            <div className="hero-studio-feature">
              <div className="hero-studio-feature-top">
                <span className="hero-studio-mono">01 // CASE DESTAQUE</span>
                <span className="hero-studio-live">v0.4</span>
              </div>
              <strong>TottemCamp</strong>
              <p>
                {isPt
                  ? 'Plataforma de comunidades com servidores, fóruns e chat em tempo real.'
                  : 'Community platform balancing servers, forums, and real-time chat.'}
              </p>
              <div className="hero-studio-mini-ui" aria-hidden="true">
                <div className="mini-ui-rail">
                  <span className="is-on" />
                  <span />
                  <span />
                </div>
                <div className="mini-ui-content">
                  <div className="mini-ui-head">
                    <b># fórum-design</b>
                    <i>React · TS</i>
                  </div>
                  <div className="mini-ui-card is-active" />
                  <div className="mini-ui-card" />
                </div>
              </div>
              <button type="button" className="hero-studio-jump" onClick={onOpenFeatured}>
                {isPt ? 'Abrir estudo de caso →' : 'Open case study →'}
              </button>
            </div>

            <div className="hero-studio-metrics">
              <div>
                <span>03</span>
                <small>{isPt ? 'Projetos' : 'Projects'}</small>
              </div>
              <div>
                <span>03</span>
                <small>{isPt ? 'Temas' : 'Themes'}</small>
              </div>
              <div>
                <span>04</span>
                <small>{isPt ? 'Idiomas' : 'Locales'}</small>
              </div>
            </div>
          </div>
        )}

        {tab === 'tokens' && (
          <div className="hero-studio-body">
            <div className="hero-studio-code">
              <div className="hero-studio-feature-top">
                <span className="hero-studio-mono">theme-tokens.css</span>
                <span className="hero-studio-live">{activeTokens.label}</span>
              </div>
              <pre>{`:root[data-theme="${theme}"] {
  --bg: ${activeTokens.bg};
  --surface: ${activeTokens.surface};
  --accent: ${activeTokens.accent};
  --accent-solid: ${activeTokens.solid};
  --font-display: "Unbounded", sans-serif;
}`}</pre>
            </div>
            <div className="hero-studio-swatches">
              <div className="swatch-item">
                <i style={{ background: activeTokens.bg }} />
                <span>bg</span>
              </div>
              <div className="swatch-item">
                <i style={{ background: activeTokens.surface }} />
                <span>surface</span>
              </div>
              <div className="swatch-item">
                <i style={{ background: activeTokens.accent }} />
                <span>accent</span>
              </div>
              <div className="swatch-item">
                <i style={{ background: activeTokens.solid }} />
                <span>primary</span>
              </div>
            </div>
          </div>
        )}

        {tab === 'stack' && (
          <div className="hero-studio-body">
            <div className="hero-studio-feature-top">
              <span className="hero-studio-mono">CORE ENGINEERING</span>
              <span className="hero-studio-live">React 19</span>
            </div>
            <div className="hero-studio-stack-grid">
              {['React', 'TypeScript', 'CSS', 'Vite', 'Tailwind', 'Figma', 'Playwright', 'Node.js'].map(item => (
                <span key={item} className={`showcase-pill tech-tag tech-${techFamily(item)}`}>
                  {item}
                </span>
              ))}
            </div>
            <p className="hero-studio-stack-note">
              {isPt
                ? 'Foco em acessibilidade, design systems, responsividade e performance sem dependências pesadas.'
                : 'Focused on accessibility, design systems, responsive architecture, and lean performance.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
