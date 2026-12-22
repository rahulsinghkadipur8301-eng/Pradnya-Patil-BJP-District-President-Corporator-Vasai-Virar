import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'images/pradnya/Pradnya_Patil_Hero_480.webp',
        ],
        manifest: {
          id: '/',
          name: 'Pradnya Patil',
          short_name: 'Pradnya',
          description: 'Public updates, events and office information.',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          background_color: '#FCF9F2',
          theme_color: '#FCF9F2',
          orientation: 'any',
          lang: 'mr',
          categories: ['news', 'lifestyle'],
          icons: [
            {src: '/icons/icon-48x48.png', sizes: '48x48', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-72x72.png', sizes: '72x72', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-96x96.png', sizes: '96x96', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-128x128.png', sizes: '128x128', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-144x144.png', sizes: '144x144', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-152x152.png', sizes: '152x152', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-180x180.png', sizes: '180x180', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-384x384.png', sizes: '384x384', type: 'image/png', purpose: 'any'},
            {src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any'},
            {src: '/icons/maskable-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable'},
            {src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'},
          ],
          shortcuts: [
            {
              name: 'Latest Updates',
              short_name: 'Updates',
              description: 'View public engagements and verified updates',
              url: '/updates',
              icons: [{src: '/icons/icon-96x96.png', sizes: '96x96', type: 'image/png'}],
            },
            {
              name: 'Gallery',
              short_name: 'Gallery',
              description: 'Explore the curated photograph archive',
              url: '/gallery',
              icons: [{src: '/icons/icon-96x96.png', sizes: '96x96', type: 'image/png'}],
            },
            {
              name: 'Contact Office',
              short_name: 'Contact',
              description: 'Office address, hours, and regional map',
              url: '/contact',
              icons: [{src: '/icons/icon-96x96.png', sizes: '96x96', type: 'image/png'}],
            },
            {
              name: 'Public Journey',
              short_name: 'Journey',
              description: 'Explore milestones and organisational service',
              url: '/journey',
              icons: [{src: '/icons/icon-96x96.png', sizes: '96x96', type: 'image/png'}],
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/media\//],
          globPatterns: ['**/*.{js,css,html,ico,svg,woff,woff2}', 'icons/*.png'],
          globIgnores: ['**/node_modules/**/*', 'sw.js', 'workbox-*.js'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {maxEntries: 15, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /\/images\/pradnya\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'pradnya-photos-cache',
                expiration: {maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /\/images\/hero-wall\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'hero-wall-cache',
                expiration: {maxEntries: 24, maxAgeSeconds: 60 * 60 * 24 * 30},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /\/api\/.*/i,
              handler: 'NetworkOnly',
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const srcAssets = path.resolve(ROOT_DIR, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) return 'vendor-three';
            if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) {
              return 'vendor-motion';
            }
            if (id.includes('node_modules/i18next') || id.includes('node_modules/react-i18next')) {
              return 'vendor-i18n';
            }
            if (id.includes('node_modules/react-router') || id.includes('node_modules/zustand')) {
              return 'vendor-router';
            }
          },
        },
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': ROOT_DIR,
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
