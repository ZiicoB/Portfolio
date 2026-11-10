# Portfólio Adriano Barnard — React + TypeScript

Versão migrada do portfólio anterior (HTML/CSS/JavaScript), agora com componentes React e lógica em TypeScript. Os estilos usam CSS puro. O Vite transforma TypeScript/TSX em JavaScript para o navegador.

## Tecnologias

- HTML5 (`index.html`)
- CSS3 (`src/styles.css` e `src/theme-andy.css`)
- React 19 (`src/App.tsx`, componentes funcionais)
- TypeScript 5 (`src/data.ts`, `src/App.tsx`)
- Vite 7 (desenvolvimento e build JavaScript)

## Executar no computador

Pré-requisito: Node.js LTS atualizado e npm.

1. Extraia este ZIP.
2. Abra a pasta extraída no VS Code.
3. Abra o terminal nessa pasta.
4. Execute:

```bash
npm install
npm run dev
```

5. Acesse o endereço local indicado pelo Vite (normalmente `http://localhost:5173`).

**Não abra `index.html` com duplo clique:** este projeto usa módulos React e precisa do servidor de desenvolvimento ou de uma build publicada.

Para criar a versão de produção:

```bash
npm run build
npm run preview
```

O comando `build` gera a pasta `dist/`, com HTML, CSS e JavaScript compilado.

## Cloudflare Pages

Ao conectar o repositório ao Cloudflare Pages, use:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** raiz do repositório

Se usar domínio próprio, configure-o depois nas opções do projeto.

## Onde alterar seus dados

O arquivo `src/data.ts` concentra:

- `PROFILE`: URLs do GitHub, LinkedIn, e-mail e currículo (inicialmente vazias).
- `PROJECTS`: projetos pessoais e de empresas, respectivas imagens, links e cores das miniaturas.
- `EXPERIENCE`: roadmap. Não representa empregos não fornecidos.
- `SKILLS`: habilidades e níveis demonstrativos de 1 a 5. **Revise esses números antes de publicar.**
- `TRANSLATIONS`: textos em português e inglês.
- `TECH_CATEGORIES`: cores e classificação de tecnologias.

Para adicionar imagem de projeto, coloque um arquivo em `public/assets/` e use o caminho `assets/minha-imagem.webp` em `PROJECTS`.

## Funcionalidades preservadas

- Tema Noite, Ametista e Claro (salvo no navegador).
- Tradução português/inglês (salva no navegador).
- Menu fixo responsivo.
- Portfólio com abas Projetos / Experiências / Habilidades.
- Filtro Empresa / Pessoal.
- Roadmap vertical de experiências.
- Categorias e níveis de habilidades com cinco hexágonos.
- Tags coloridas por categoria tecnológica.
- Botões Demonstração (esquerda) / GitHub (direita) — inativos sem URL.
- Links de LinkedIn e GitHub no início e no rodapé.
- Formulário que prepara um e-mail quando PROFILE.email é configurado. **Não existe backend nem envio automático.**

## Direção visual

Tema escuro de alto contraste, fundos quase pretos, cards discretos e destaque violeta saturado, inspirado na direção cromática do portfólio de Andy Wong. Não foram copiados seus elementos gráficos.

## Verificações deste pacote

- Arquivos TS e TSX passaram na verificação de sintaxe pelo compilador TypeScript disponível neste ambiente.
- `src/data.ts` passou pela checagem estática isolada.
- O build Vite/React completo e o teste visual em navegador **não foram executados** aqui: o download das dependências npm não concluiu no ambiente. Execute `npm install && npm run build` no seu computador para validar a instalação.
