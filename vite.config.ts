import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Strips the raw GitHub Pages root redirect whenever Vite serves or builds index.html,
      // copies src/assets into dist/, and mirrors dist/ (+ .nojekyll + CNAME) into docs/.
      {
        name: 'gh-pages-root-and-docs-support',
        transformIndexHtml(html: string): string {
          return html.replace(
            /\s*<!-- GH_PAGES_ROOT_FALLBACK_START -->[\s\S]*?<!-- GH_PAGES_ROOT_FALLBACK_END -->\s*/g,
            '\n'
          );
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          if (fs.existsSync(distDir)) {
            const docsDir = path.resolve(__dirname, 'docs');
            fs.rmSync(docsDir, {recursive: true, force: true});
            fs.cpSync(distDir, docsDir, {recursive: true, force: true});
            fs.writeFileSync(path.join(docsDir, '.nojekyll'), '');
            const rootCname = path.resolve(__dirname, 'CNAME');
            if (fs.existsSync(rootCname)) {
              fs.copyFileSync(rootCname, path.join(docsDir, 'CNAME'));
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
