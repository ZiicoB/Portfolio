import type { CSSProperties } from 'react';
import { resolveAssetUrl, type Locale, type PortfolioProject } from './data';

interface ProjectShowcaseVisualProps {
  project: PortfolioProject;
  lang: Locale;
  compact?: boolean;
}

/** Renders either the project's screenshot or a tailored, localized UI/architecture preview. */
export function ProjectShowcaseVisual({ project, lang, compact = false }: ProjectShowcaseVisualProps) {
  const image = project.image ? resolveAssetUrl(project.image) : null;
  const accentStyle = {
    '--showcase-accent': /^#[0-9a-fA-F]{6}$/.test(project.projectColor) ? project.projectColor : '#7a52ff',
  } as CSSProperties;
  const wrapClass = compact ? 'case-visual-wrap is-compact' : 'case-visual-wrap';
  const pt = lang === 'pt';

  if (image) {
    return (
      <div className={`${wrapClass} is-photo`} style={accentStyle}>
        <img
          className="case-visual-img"
          src={image}
          loading="lazy"
          decoding="async"
          alt={`${project.title[lang]} — interface`}
        />
      </div>
    );
  }

  switch (project.slug) {
    case 'tottemcamp':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              TottemCamp
            </span>
            <span className="case-visual-mono">community-ui</span>
          </div>
          <div className="tc-mock" aria-hidden="true">
            <aside className="tc-mock-card">
              <div className="tc-mock-brand">
                <div className="tc-mock-avatar">TC</div>
                <div>
                  <div className="tc-mock-name">{pt ? 'Comunidade Dev' : 'Dev Community'}</div>
                  <div className="tc-mock-sub">{pt ? '128 membros · 18 online' : '128 members · 18 online'}</div>
                </div>
              </div>
              <div className="tc-mock-pills">
                <span>{pt ? '# geral' : '# general'}</span>
                <span>{pt ? '# fórum-ui' : '# ui-forum'}</span>
                <span>{pt ? '# voz-dev' : '# dev-voice'}</span>
              </div>
              {!compact && (
                <div className="tc-mock-member">
                  <i className="tc-online-dot" />
                  <span>Adriano · Front-end &amp; API</span>
                </div>
              )}
            </aside>
            <div className="tc-mock-main">
              <div className="tc-mock-head">
                <span>{pt ? '# fórum-ui' : '# ui-forum'}</span>
                <span className="tc-mock-tag">React · TS</span>
              </div>
              <div className="tc-mock-thread is-active">
                <div className="tc-thread-meta">
                  <strong>{pt ? 'Arquitetura de canais e threads' : 'Channel & thread architecture'}</strong>
                  <span>{pt ? '12 respostas' : '12 replies'}</span>
                </div>
                <p>
                  {pt
                    ? 'Navegação preservada entre servidores e tópicos sem perder contexto.'
                    : 'Navigation preserved across servers and topics without losing context.'}
                </p>
              </div>
              {!compact && (
                <div className="tc-mock-thread">
                  <div className="tc-thread-meta">
                    <strong>{pt ? 'Sistema de cargos e permissões' : 'Roles & permissions system'}</strong>
                    <span>{pt ? '8 respostas' : '8 replies'}</span>
                  </div>
                  <p>
                    {pt
                      ? 'Controle visual de acesso por equipe e função no servidor.'
                      : 'Visual access control by team and role per server.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'morse-chat-web':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? (pt ? 'Editor de Chat' : 'Chat Composer') : 'tottem-chat-composer'}
            </span>
            <span className="case-visual-mono">v2.0.0 · Shiki</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-box">
              <div className="ui-mock-inline">
                <span className="ui-pill-accent">@Adriano</span>
                <span>{pt ? 'revisou o contrato' : 'reviewed the contract'}</span>
                <span className="ui-pill-spoiler">{pt ? 'spoiler' : 'spoiler'}</span>
              </div>
              {!compact && (
                <div className="ui-mock-code">
                  <span>ts · vitesse-dark</span>
                  <code>{`serializeMessage(nodes) // ::tottem-rich::`}</code>
                </div>
              )}
            </div>
            <div className="ui-mock-toolbar">
              <span><b>B</b> <i>I</i> <u>U</u> &lt;/&gt; @</span>
              <span className="ui-pill-muted">142 / 1500</span>
            </div>
          </div>
        </div>
      );

    case 'morse-forum':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? (pt ? 'Editor de Fórum' : 'Forum Editor') : '@tottem/forum-editor'}
            </span>
            <span className="case-visual-mono">.forum-doc</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-box">
              <div className="ui-mock-doc-head">
                <strong>{pt ? 'Guia de Arquitetura' : 'Architecture Guide'}</strong>
                <span className="ui-pill-muted">nav[data-toc]</span>
              </div>
              <div className="ui-mock-row-2">
                <div className="ui-mock-tile">figure · 48%</div>
                <div className="ui-mock-tile">figure · 48%</div>
              </div>
              {!compact && (
                <div className="ui-mock-fold">
                  ▸ &lt;details data-fold&gt; · {pt ? 'Tabela redimensionável + vídeo sob demanda' : 'Resizable table + click-to-load video'}
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'morse-editor':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? (pt ? 'App Desktop Windows' : 'Windows Desktop App') : 'Morse Editor'}
            </span>
            <span className="case-visual-mono">app://editor/ · v1.0.1</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-box">
              <div className="ui-mock-doc-head">
                <strong>{pt ? 'Documento offline.md' : 'Offline draft.md'}</strong>
                <span className="ui-pill-ok">{pt ? 'Salvo local' : 'Saved locally'}</span>
              </div>
              <p className="ui-mock-text">
                {pt
                  ? 'Execução nativa no Windows sem navegador nem servidor local.'
                  : 'Native Windows window with zero browser or local server required.'}
              </p>
              {!compact && (
                <div className="ui-mock-meta-line">
                  <span>%APPDATA%\Morsejs Editor</span>
                  <span>latest.yml · blockmap</span>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'camp-auditor':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? (pt ? 'Auditoria & QA' : 'Audit & QA') : 'Camp_Auditor.Nv3'}
            </span>
            <span className="case-visual-mono">review | fix</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-terminal">
              <div><b className="t-ok">PASS</b> {pt ? 'Sanitização URL & XSS allowlist' : 'URL & XSS allowlist sanitization'}</div>
              <div><b className="t-ok">PASS</b> {pt ? 'Contraste WCAG 2.2 AA & teclado' : 'WCAG 2.2 AA contrast & keyboard'}</div>
              {!compact && (
                <div><b className="t-warn">P1</b> {pt ? 'Relatório pronto para correção' : 'Report ready for remediation'}</div>
              )}
            </div>
          </div>
        </div>
      );

    case 'site-filmes':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? 'Landing Page' : 'Filmes+'}
            </span>
            <span className="case-visual-mono">vercel · css3</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-box ui-mock-hero-card">
              <strong>{compact ? 'STREAMING UI' : 'FILMES+'}</strong>
              <span>{pt ? 'Catálogo responsivo para desktop, tablet e celular.' : 'Responsive streaming showcase across desktop, tablet & mobile.'}</span>
              <div className="ui-mock-row-3">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      );

    case 'mundo-rpg':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? (pt ? 'Catálogo Mobile-first' : 'Mobile-first Catalog') : 'Mundo RPG'}
            </span>
            <span className="case-visual-mono">mobile-first · swiper</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-row-3 ui-mock-cards">
              <div><b>{pt ? 'Mapas' : 'Maps'}</b><span>Swiper 11</span></div>
              <div><b>{pt ? 'Itens' : 'Items'}</b><span>{pt ? 'Categorias' : 'Categories'}</span></div>
              <div><b>{pt ? 'Criaturas' : 'Creatures'}</b><span>FAQ + Form</span></div>
            </div>
          </div>
        </div>
      );

    case 'lista-de-gastos':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? (pt ? 'Finanças Python' : 'Python Finance') : 'Lista de Gastos'}
            </span>
            <span className="case-visual-mono">Tkinter · PBKDF2</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-box">
              <div className="ui-mock-doc-head">
                <strong>{pt ? 'Orçamento Mensal' : 'Monthly Budget'}</strong>
                <span className="ui-pill-ok">DPAPI + Decimal</span>
              </div>
              <div className="bm-bar ui-mock-bar"><i style={{ width: '64%' }} /></div>
              {!compact && (
                <div className="ui-mock-meta-line">
                  <span>{pt ? 'Resumo anual 12 meses' : '12-month breakdown'}</span>
                  <span>unittest · pass</span>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'biblioteca-de-livros':
      return (
        <div className={wrapClass} style={accentStyle}>
          <div className="case-visual-topbar">
            <span className="case-visual-badge">
              <span className="case-visual-dot" />
              {compact ? (pt ? 'Catálogo Python' : 'Python Catalog') : 'Biblioteca de Livros'}
            </span>
            <span className="case-visual-mono">GUI + CLI · CSV</span>
          </div>
          <div className="ui-mock-stack" aria-hidden="true">
            <div className="ui-mock-terminal">
              <div><span>★</span> Dom Casmurro · Machado de Assis</div>
              <div><span>★</span> The Art of Software Testing</div>
              {!compact && (
                <div className="ui-mock-meta-line">
                  <span>{pt ? 'Meus Livros ↔ Desejos (Ctrl+M)' : 'Owned ↔ Wish List (Ctrl+M)'}</span>
                  <span>unittest</span>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    default: {
      const title = project.title[lang];
      const initials = title.split(/\s+/).filter(word => word.length > 2).map(word => word[0]).slice(0, 2).join('');
      return (
        <div className="project-lettermark" style={accentStyle} aria-hidden="true">
          <strong>{initials}</strong>
        </div>
      );
    }
  }
}
