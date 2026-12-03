import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

/**
 * Link-Vorschau (WhatsApp & Co.) braucht ABSOLUTE Bild-URLs (https://...).
 * Die Website-Adresse kommt aus:
 *   1. SITE_URL            – selbst gesetzt (z.B. eigene Domain https://kvs-rents.ch)
 *   2. RENDER_EXTERNAL_URL – setzt Render automatisch (https://<name>.onrender.com)
 * Im Dev-Modus / ohne Variable bleiben die Pfade relativ.
 */
function siteUrlPlugin(): Plugin {
  const raw = process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || '';
  const siteUrl = raw.replace(/\/+$/, '');
  return {
    name: 'kvs-site-url',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
      if (!siteUrl) {
        console.warn('\n[kvs-site-url] SITE_URL nicht gesetzt – Link-Vorschau-Bild hat keine absolute URL.\n');
      }
      return html.replace(/%SITE_URL%/g, siteUrl);
      },
    },
  };
}

// `npm run dev`          -> normaler Dev-Server
// `npm run build:single` -> eine einzige HTML-Datei (zum Teilen/Testen ohne Server)
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), siteUrlPlugin(), viteSingleFile()] : [react(), siteUrlPlugin()],
  // relative Pfade im Einzeldatei-Build, damit /cars/... auch als Artefakt funktioniert
  base: mode === 'single' ? './' : '/',
  build: mode === 'single' ? { outDir: 'dist-single' } : undefined,
}));
