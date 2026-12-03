import type { CSSProperties } from 'react';
import { resolveAssetUrl, type Locale, type PortfolioProject } from './data';

interface ProjectShowcaseVisualProps {
  project: PortfolioProject;
  lang: Locale;
  compact?: boolean;
}

/** Renders either the project's screenshot or a tailored UI preview inside the editorial dark showcase frame. */
export function ProjectShowcaseVisual({ project, lang, compact = false }: ProjectShowcaseVisualProps) {
  const image = project.image ? resolveAssetUrl(project.image) : null;
  const accentStyle = {
    '--showcase-accent': /^#[0-9a-fA-F]{6}$/.test(project.projectColor) ? project.projectColor : '#7a52ff',
  } as CSSProperties;

  if (image) {
    return (
      <div className={compact ? 'case-visual-wrap is-compact' : 'case-visual-wrap'} style={accentStyle}>
        <div className="case-visual-topbar">
          <span className="case-visual-badge">
            <span className="case-visual-dot" />
            {project.title[lang] || project.title.pt}
          </span>
          <span className="case-visual-mono">{project.indexLabel} // PREVIEW</span>
        </div>
        <img
          className="case-visual-img"
          src={image}
          loading="eager"
          decoding="async"
          alt={`${project.title[lang] || project.title.pt} — interface`}
        />
      </div>
    );
  }

  if (project.slug === 'tottemcamp') {
    return (
      <div className={compact ? 'case-visual-wrap is-compact' : 'case-visual-wrap'} style={accentStyle}>
        <div className="case-visual-topbar">
          <span className="case-visual-badge">
            <span className="case-visual-dot" />
            TOTTEMCAMP // v0.4
          </span>
          <span className="case-visual-mono">COMMUNITY UI</span>
        </div>
        <div className="tc-mock">
          <aside className="tc-mock-card" aria-hidden="true">
            <div className="tc-mock-brand">
              <div className="tc-mock-avatar">TC</div>
              <div>
                <div className="tc-mock-name">Comunidade Dev</div>
                <div className="tc-mock-sub">128 membros · 18 online</div>
              </div>
            </div>
            <div className="tc-mock-pills">
              <span># geral</span>
              <span># fórum-ui</span>
              <span># voz-dev</span>
            </div>
            {!compact && (
              <div className="tc-mock-member">
                <i className="tc-online-dot" />
                <span>Adriano · UI Lead</span>
              </div>
            )}
          </aside>
          <div className="tc-mock-main" aria-hidden="true">
            <div className="tc-mock-head">
              <span># fórum-design</span>
              <span className="tc-mock-tag">React · TS</span>
            </div>
            <div className="tc-mock-thread is-active">
              <div className="tc-thread-meta">
                <strong>Arquitetura de canais e threads</strong>
                <span>12 respostas</span>
              </div>
              <p>Navegação preservada entre servidores e tópicos sem perder contexto.</p>
            </div>
            {!compact && (
              <div className="tc-mock-thread">
                <div className="tc-thread-meta">
                  <strong>Sistema de cargos e permissões</strong>
                  <span>8 respostas</span>
                </div>
                <p>Explicação visual de acesso por equipe e função no servidor.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'battery-monitor') {
    return (
      <div className={compact ? 'case-visual-wrap is-compact' : 'case-visual-wrap'} style={accentStyle}>
        <div className="case-visual-topbar">
          <span className="case-visual-badge">
            <span className="case-visual-dot" />
            BATTERY MONITOR
          </span>
          <span className="case-visual-mono">SYSTEM TRAY HUD</span>
        </div>
        <div className="bm-mock" aria-hidden="true">
          <div className="bm-row is-alert">
            <div className="bm-device">
              <span className="bm-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
              </span>
              <div>
                <strong>Headset Wireless</strong>
                <span>2.4 GHz · ~1h 40m restantes</span>
              </div>
            </div>
            <div className="bm-meter">
              <div className="bm-bar"><i style={{ width: '16%' }} /></div>
              <b>16%</b>
            </div>
          </div>
          <div className="bm-row">
            <div className="bm-device">
              <span className="bm-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="6" y="3" width="12" height="18" rx="6" />
                  <path d="M12 7v4" />
                </svg>
              </span>
              <div>
                <strong>Mouse Pro</strong>
                <span>2.4 GHz · carregando</span>
              </div>
            </div>
            <div className="bm-meter">
              <div className="bm-bar"><i style={{ width: '84%' }} /></div>
              <b>84%</b>
            </div>
          </div>
          {!compact && (
            <div className="bm-row">
              <div className="bm-device">
                <span className="bm-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
                  </svg>
                </span>
                <div>
                  <strong>Teclado Mecânico</strong>
                  <span>Bluetooth · ~18 dias</span>
                </div>
              </div>
              <div className="bm-meter">
                <div className="bm-bar"><i style={{ width: '62%' }} /></div>
                <b>62%</b>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? 'case-visual-wrap is-compact' : 'case-visual-wrap'} style={accentStyle}>
      <div className="case-visual-topbar">
        <span className="case-visual-badge">
          <span className="case-visual-dot" />
          {project.title[lang] || project.title.pt}
        </span>
        <span className="case-visual-mono">{project.indexLabel}</span>
      </div>
      <div className="generic-mock">
        <strong>{project.title[lang] || project.title.pt}</strong>
        <p>{project.subtitle[lang] || project.subtitle.pt}</p>
      </div>
    </div>
  );
}
