import { useState, type ReactNode } from 'react';
import { PROJECTS, type Locale, type Theme } from './data';

interface HeroStudioPanelProps {
  theme: Theme;
  lang: Locale;
  onOpenFeatured: () => void;
}

type StudioTab = 'interface' | 'tokens' | 'stack';

const FILES: { id: StudioTab; name: string; ext: string }[] = [
  { id: 'interface', name: 'tottemcamp', ext: '.tsx' },
  { id: 'tokens', name: 'tokens', ext: '.css' },
  { id: 'stack', name: 'stack', ext: '.json' },
];

// Mirrors the theme tokens in unslop.css.
const THEME_TOKENS: Record<Theme, { label: string; bg: string; surface: string; text: string; accent: string }> = {
  mist: { label: 'Graphite', bg: '#141415', surface: '#19191b', text: '#ededed', accent: '#6d4ae0' },
  night: { label: 'Night', bg: '#0b0d14', surface: '#11141c', text: '#eef0f5', accent: '#6d4ae0' },
  light: { label: 'Light', bg: '#fafafa', surface: '#ffffff', text: '#171717', accent: '#5b3fc4' },
};

const COPY: Record<Locale, { featured: string; open: string; tabs: string; projects: string; locales: string }> = {
  pt: { featured: 'case em destaque', open: 'Abrir estudo de caso', tabs: 'Arquivos do estúdio', projects: 'projetos', locales: 'idiomas' },
  en: { featured: 'featured case', open: 'Open case study', tabs: 'Studio files', projects: 'projects', locales: 'locales' },
  fr: { featured: 'projet à la une', open: "Ouvrir l'étude de cas", tabs: 'Fichiers du studio', projects: 'projets', locales: 'langues' },
  es: { featured: 'caso destacado', open: 'Abrir caso de estudio', tabs: 'Archivos del estudio', projects: 'proyectos', locales: 'idiomas' },
};

const K = ({ children }: { children: ReactNode }) => <span className="t-key">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="t-str">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="t-punct">{children}</span>;
const C = ({ children }: { children: ReactNode }) => <span className="t-comment">{children}</span>;

function strings(items: string[]) {
  return items.map((item, i) => (
    <span key={item}>
      <S>"{item}"</S>
      {i < items.length - 1 && <P>, </P>}
    </span>
  ));
}

function Swatch({ color }: { color: string }) {
  return <i className="editor-swatch" style={{ background: color }} aria-hidden="true" />;
}

/** Hero moment: an editor window showing the featured case, the live theme tokens and the stack. */
export function HeroStudioPanel({ theme, lang, onOpenFeatured }: HeroStudioPanelProps) {
  const [tab, setTab] = useState<StudioTab>('interface');
  const tokens = THEME_TOKENS[theme];
  const copy = COPY[lang] ?? COPY.en;

  let lines: ReactNode[] = [];
  if (tab === 'interface') {
    lines = [
      <C>// {copy.featured} · v0.4</C>,
      <><K>export const</K> tottemcamp <P>= {'{'}</P></>,
      <>  type<P>:</P> <S>"community platform"</S><P>,</P></>,
      <>  features<P>: [</P>{strings(['servers', 'forums', 'real-time chat'])}<P>],</P></>,
      <>  stack<P>: [</P>{strings(['React', 'TypeScript', 'FastAPI'])}<P>],</P></>,
      <P>{'};'}</P>,
      'preview',
      <button type="button" className="editor-open" onClick={onOpenFeatured}>
        {copy.open} <span aria-hidden="true">→</span>
      </button>,
    ];
  } else if (tab === 'tokens') {
    lines = [
      <><K>:root</K><P>[</P>data-theme<P>=</P><S>"{theme}"</S><P>] {'{'}</P></>,
      <>  --bg<P>:</P> <Swatch color={tokens.bg} /><span className="t-num">{tokens.bg}</span><P>;</P></>,
      <>  --surface<P>:</P> <Swatch color={tokens.surface} /><span className="t-num">{tokens.surface}</span><P>;</P></>,
      <>  --text<P>:</P> <Swatch color={tokens.text} /><span className="t-num">{tokens.text}</span><P>;</P></>,
      <>  --accent<P>:</P> <Swatch color={tokens.accent} /><span className="t-num">{tokens.accent}</span><P>;</P></>,
      <>  --font-sans<P>:</P> <S>"Inter"</S><P>;</P></>,
      <>  --font-mono<P>:</P> <S>"JetBrains Mono"</S><P>;</P></>,
      <P>{'}'}</P>,
    ];
  } else {
    lines = [
      <P>{'{'}</P>,
      <>  <K>"frontend"</K><P>: [</P></>,
      <>    {strings(['React', 'TypeScript', 'CSS', 'Vite', 'Tailwind'])}</>,
      <>  <P>],</P></>,
      <>  <K>"backend"</K><P>: [</P>{strings(['FastAPI', 'PostgreSQL'])}<P>],</P></>,
      <>  <K>"testing"</K><P>: [</P>{strings(['Playwright'])}<P>]</P></>,
      <P>{'}'}</P>,
    ];
  }

  return (
    <div className="hero-studio" data-enter="panel">
      <div className="editor-window">
        <div className="editor-tabs" role="tablist" aria-label={copy.tabs}>
          {FILES.map(file => (
            <button
              key={file.id}
              type="button"
              role="tab"
              aria-selected={tab === file.id}
              className={tab === file.id ? 'editor-tab is-active' : 'editor-tab'}
              onClick={() => setTab(file.id)}
            >
              {file.name}<span className="editor-tab-ext">{file.ext}</span>
            </button>
          ))}
        </div>

        <div className="editor-body" role="tabpanel">
          {lines.map((line, i) => (
            line === 'preview' ? (
              <div className="editor-row" key={`preview-${tab}`}>
                <span className="editor-ln" aria-hidden="true">{i + 1}</span>
                <div className="editor-preview" aria-hidden="true">
                  <div className="editor-preview-rail">
                    <span># geral</span>
                    <span className="is-on"># fórum-design</span>
                    <span># voz-dev</span>
                  </div>
                  <div className="editor-preview-main">
                    <div className="editor-thread is-active">
                      <strong>Arquitetura de canais e threads <small>12 respostas</small></strong>
                      <span>Navegação entre servidores e tópicos sem perder contexto</span>
                    </div>
                    <div className="editor-thread">
                      <strong>Sistema de cargos e permissões <small>8 respostas</small></strong>
                      <span>Acesso por equipe e função no servidor</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="editor-row" key={`${tab}-${i}`}>
                <span className="editor-ln" aria-hidden="true">{i + 1}</span>
                <code className="editor-line">{line}</code>
              </div>
            )
          ))}
        </div>

        <div className="editor-status">
          <span className="editor-status-theme">
            <i style={{ background: tokens.accent }} aria-hidden="true" />
            {tokens.label}
          </span>
          <span className="editor-status-meta">
            <span>{PROJECTS.personal.length} {copy.projects}</span>
            <span>2 {copy.locales}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
