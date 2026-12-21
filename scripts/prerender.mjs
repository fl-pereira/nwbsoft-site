import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { build } from 'vite';

// Reutiliza os componentes e os nomes de assets do build sem publicar um servidor.
await build({
  configFile: false,
  esbuild: { jsx: 'automatic' },
  build: {
    ssr: 'src/App.tsx',
    outDir: 'node_modules/.tmp/prerender',
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'App.mjs' } },
  },
});

const { App, portfolioContent, productPages, productPath } =
  await import('../node_modules/.tmp/prerender/App.mjs');
const templateHtml = await readFile('dist/index.html', 'utf8');
// Mantém o caminho anterior para HTML já entregue e evita reutilizar respostas
// que a versão anterior permitia guardar como imutáveis, inclusive erros 404.
const style = templateHtml.match(/href="(\/assets\/index-([\w-]+)\.css)"/);
if (!style) throw new Error('Folha de estilos da página inicial ausente no build.');
const stylesheet = `/styles/nwbsoft-${style[2]}.css`;
await mkdir('dist/styles', { recursive: true });
await copyFile('dist' + style[1], 'dist' + stylesheet);
const html = templateHtml.replace(style[1], stylesheet);
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error('Contêiner da página inicial ausente.');
function render(template, path) {
  const markup = renderToString(createElement(App, { path }));
  return template.replace(root, () => `<div id="root">${markup}</div>`);
}

await writeFile('dist/index.html', render(html, '/'));

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

for (const { id, name, category } of portfolioContent.products) {
  const path = productPath(id);
  const url = `https://nwbsoft.com.br${path}`;
  const title = `${name} — ${category} | NWBSOFT`;
  const description = productPages[id].intro;
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    url,
    description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': 'https://nwbsoft.com.br/' },
  };
  const template = html
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeText(title)}</title>`)
    .replace(
      /((?:name="(?:twitter:)?description"|property="og:description") content=")[^"]*/g,
      (_, prefix) => prefix + escapeText(description),
    )
    .replace(
      /((?:name="twitter:title"|property="og:title") content=")[^"]*/g,
      (_, prefix) => prefix + escapeText(title),
    )
    .replace(
      /((?:rel="canonical" href|property="og:url" content)=")[^"]*/g,
      (_, prefix) => prefix + url,
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      () =>
        `<script type="application/ld+json">${JSON.stringify(graph).replaceAll('<', '\\u003c')}</script>`,
    )
    .replace('name="robots" content="index,follow"', 'name="robots" content="noindex,follow"');
  await mkdir('dist' + path, { recursive: true });
  await writeFile('dist' + path + 'index.html', render(template, path));
}
