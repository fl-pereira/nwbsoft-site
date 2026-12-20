import { readFile, writeFile } from 'node:fs/promises';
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

const { App } = await import('../node_modules/.tmp/prerender/App.mjs');
const html = await readFile('dist/index.html', 'utf8');
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error('Contêiner da página inicial ausente.');
const content = renderToString(createElement(App));
await writeFile('dist/index.html', html.replace(root, () => `<div id="root">${content}</div>`));
