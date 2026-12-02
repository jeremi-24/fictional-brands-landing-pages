import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// the only part of Node used here, declared rather than installing @types/node
declare const process: { env: Record<string, string | undefined> };

// link previews need full addresses: Vercel gives the site's domain at build time
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const share = {
  name: 'share-preview',
  transformIndexHtml: (html: string) =>
    domain ? html.replace('content="/og-image.jpg" />', `content="https://${domain}/og-image.jpg" />\n    <meta property="og:url" content="https://${domain}/" />`) : html,
};

export default defineConfig({
  plugins: [react(), tailwindcss(), share],
  // its own cache folder, as in the other projects of this repository
  cacheDir: 'node_modules/.vite-parlo',
});
