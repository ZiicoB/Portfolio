import { useState, type ReactNode } from 'react';
import { PROJECTS, type Locale, type Theme } from './data';

interface HeroStudioPanelProps {
  theme: Theme;
  lang: Locale;
  onOpenFeatured: () => void;
}

type StudioTab = 'interface' | 'library' | 'stack';

const FILES: { id: StudioTab; name: string; ext: string }[] = [
  { id: 'interface', name: 'tottemcamp', ext: '.tsx' },
  { id: 'library', name: 'morse-chat', ext: '.ts' },
  { id: 'stack', name: 'stack', ext: '.json' },
];

const COPY: Record<
  Locale,
  {
    featured: string;
    libraryComment: string;
    open: string;
    tabs: string;
    projects: string;
    roleLabel: string;
    previewThreads: { title: string; replies: string; detail: string }[];
    channels: string[];
  }
> = {
  pt: {
    featured: 'case principal · plataforma web',
    libraryComment: 'biblioteca rich-text multi-instância',
    open: 'Abrir estudo de caso',
    tabs: 'Arquivos do estúdio',
    projects: 'projetos',
    roleLabel: 'Front-end & UI',
    channels: ['# geral', '# fórum-ui', '# dev-api'],
    previewThreads: [
      {
        title: 'Arquitetura de canais e threads',
        replies: '12 respostas',
        detail: 'Navegação preservada entre servidores e tópicos sem perder contexto',
      },
      {
        title: 'Sistema de cargos e permissões',
        replies: '8 respostas',
        detail: 'Acesso por equipe e função no servidor',
      },
    ],
  },
  en: {
    featured: 'flagship case · web platform',
    libraryComment: 'multi-instance rich-text library',
    open: 'Open case study',
    tabs: 'Studio files',
    projects: 'projects',
    roleLabel: 'Front-end & UI',
    channels: ['# general', '# ui-forum', '# api-dev'],
    previewThreads: [
      {
        title: 'Channel & thread architecture',
        replies: '12 replies',
        detail: 'Preserved navigation across servers and topics without losing context',
      },
      {
        title: 'Roles & permissions system',
        replies: '8 replies',
        detail: 'Scoped server access by team and member role',
      },
    ],
  },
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

/** Hero moment: an editor window showing the flagship project, rich-text library API, and verified stack. */
export function HeroStudioPanel({ lang, onOpenFeatured }: HeroStudioPanelProps) {
  const [tab, setTab] = useState<StudioTab>('interface');
  const copy = COPY[lang];

  let lines: ReactNode[] = [];
  if (tab === 'interface') {
    lines = [
      <C>// {copy.featured}</C>,
      <><K>export const</K> tottemcamp <P>= {'{'}</P></>,
      <>  focus<P>:</P> <S>"Front-end & UI Architecture"</S><P>,</P></>,
      <>  modules<P>: [</P>{strings(['servers', 'forums', 'real-time chat'])}<P>],</P></>,
      <>  stack<P>: [</P>{strings(['React', 'TypeScript', 'FastAPI', 'PostgreSQL'])}<P>],</P></>,
      <P>{'};'}</P>,
      'preview',
      <button type="button" className="editor-open" onClick={onOpenFeatured}>
        {copy.open} <span aria-hidden="true">→</span>
      </button>,
    ];
  } else if (tab === 'library') {
    lines = [
      <C>// {copy.libraryComment}</C>,
      <><K>import</K> {'{'} createChatComposer {'}'} <K>from</K> <S>'tottem-chat-composer'</S><P>;</P></>,
      <></>,
      <><K>const</K> composer <P>=</P> createChatComposer<P>(</P>root<P>, {'{'}</P></>,
      <>  format<P>:</P> <S>"::tottem-rich::"</S><P>,</P></>,
      <>  highlight<P>:</P> <S>"shiki (lazy)"</S><P>,</P></>,
      <>  sanitization<P>:</P> <S>"strict-allowlist"</S><P>,</P></>,
      <>  tests<P>:</P> <S>"Vitest + jsdom"</S><P>,</P></>,
      <P>{'});'}</P>,
    ];
  } else {
    lines = [
      <P>{'{'}</P>,
      <>  <K>"frontend"</K><P>: [</P>{strings(['React', 'TypeScript', 'CSS', 'Vite', 'Shiki'])}<P>],</P></>,
      <>  <K>"backend"</K><P>: [</P>{strings(['FastAPI', 'Node.js', 'PostgreSQL', 'Supabase'])}<P>],</P></>,
      <>  <K>"testing"</K><P>: [</P>{strings(['Vitest', 'Playwright', 'Lighthouse'])}<P>],</P></>,
      <>  <K>"desktop"</K><P>: [</P>{strings(['Electron', 'Python Tkinter'])}<P>]</P></>,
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
          {lines.map((line, i) =>
            line === 'preview' ? (
              <div className="editor-row" key={`preview-${tab}`}>
                <span className="editor-ln" aria-hidden="true">{i + 1}</span>
                <div className="editor-preview" aria-hidden="true">
                  <div className="editor-preview-rail">
                    {copy.channels.map((channel, idx) => (
                      <span key={channel} className={idx === 1 ? 'is-on' : undefined}>
                        {channel}
                      </span>
                    ))}
                  </div>
                  <div className="editor-preview-main">
                    {copy.previewThreads.map((thread, idx) => (
                      <div className={idx === 0 ? 'editor-thread is-active' : 'editor-thread'} key={thread.title}>
                        <strong>
                          {thread.title} <small>{thread.replies}</small>
                        </strong>
                        <span>{thread.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="editor-row" key={`${tab}-${i}`}>
                <span className="editor-ln" aria-hidden="true">{i + 1}</span>
                <code className="editor-line">{line}</code>
              </div>
            ),
          )}
        </div>

        <div className="editor-status">
          <span className="editor-status-theme">
            <i style={{ background: '#6d4ae0' }} aria-hidden="true" />
            {copy.roleLabel}
          </span>
          <span className="editor-status-meta">
            <span>{PROJECTS.length} {copy.projects}</span>
            <span>PT · EN</span>
          </span>
        </div>
      </div>
    </div>
  );
}
