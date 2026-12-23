import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { BLOCKS } from './src/render.js';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

// Testi legali inseriti nell'HTML in build: si leggono anche senza JavaScript.
const legalText = () => ({
  name: 'legal-text',
  transformIndexHtml: (html) =>
    html.replace(/<!--(PRIVACY|COOKIE)-->/, (_, key) => readFileSync(new URL(`./src/${key.toLowerCase()}.html`, import.meta.url), 'utf8')),
});

// L'anteprima locale serve /privacy-policy senza barra finale, come fa Vercel.
const cleanUrls = () => ({
  name: 'clean-urls',
  configurePreviewServer: (server) => {
    server.middlewares.use((req, _res, next) => {
      if (/^\/(privacy|cookie)-policy$/.test(req.url)) req.url += '/';
      next();
    });
  },
});

const homeBlocks = () => ({
  name: 'home-blocks',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/%%([A-Z]+)%%/g, (_, key) => BLOCKS[key]) },
});

export default defineConfig({
  appType: 'mpa',
  plugins: [legalText(), homeBlocks(), cleanUrls()],
  build: {
    rollupOptions: {
      input: { main: page('./index.html'), privacy: page('./privacy-policy/index.html'), cookie: page('./cookie-policy/index.html') },
    },
  },
  server: {
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
});
