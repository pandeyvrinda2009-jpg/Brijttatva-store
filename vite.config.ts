import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

/**
 * Pure static HTML/CSS/Vanilla JS build helper:
 * Copies static folders (pages, css, js, assets) and root index.html
 * cleanly into dist/ so both `vite dev` (port 3000) and static hosting
 * (GitHub Pages / Vercel) work identically without any JS framework runtime.
 */
export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-site-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            fs.mkdirSync(distDir, {recursive: true});
          }
          for (const folder of ['css', 'js', 'assets', 'pages']) {
            const srcFolder = path.resolve(__dirname, folder);
            const destFolder = path.resolve(distDir, folder);
            if (fs.existsSync(srcFolder)) {
              fs.cpSync(srcFolder, destFolder, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
