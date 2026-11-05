import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig } from 'vite';

const fresh = (file) =>
  import(`${pathToFileURL(path.resolve(file)).href}?t=${Date.now()}`);

// Inserta el contenido de content/portfolio.js en index.html.
function portfolioContent() {
  return {
    name: 'portfolio-content',
    async transformIndexHtml(html) {
      const [{ default: data }, { renderScreen }] = await Promise.all([
        fresh('content/portfolio.js'),
        fresh('src/render.js'),
      ]);
      return html.replace('<!--screen-->', renderScreen(data));
    },
    handleHotUpdate({ file, server }) {
      if (/content\/portfolio\.js$|src\/render\.js$/.test(file)) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

export default defineConfig({
  // Rutas relativas: funciona en GitHub Pages dentro de la carpeta del repositorio.
  base: './',
  plugins: [portfolioContent()],
  // Three.js pesa unos 570 kB, pero se carga aparte y solo cuando se muestra el monitor.
  build: { chunkSizeWarningLimit: 700 },
});
