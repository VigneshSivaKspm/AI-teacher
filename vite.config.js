import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import chatHandler from './api/chat.js';

// Serves api/chat.js during `vite dev` / `vite preview`; Vercel runs it in production.
function localApi() {
  const mount = (server) => {
    server.middlewares.use('/api/chat', (req, res) => chatHandler(req, res));
  };
  return { name: 'local-api', configureServer: mount, configurePreviewServer: mount };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'GROQ_');
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value;

  return {
    plugins: [
      localApi(),
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'prompt',
        includeAssets: [
          'favicon.svg',
          'icons/*.png',
          'illustrations/*.svg',
          'avatars/*.svg'
        ],
        manifest: {
          name: 'LearnMate AI - Teacher & Companion',
          short_name: 'LearnMate AI',
          description:
            'Interactive AI Teacher with voice-guided animated pointer lessons, offline quizzes, and a supportive AI Companion.',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          orientation: 'portrait',
          theme_color: '#ffffff',
          background_color: '#f8fafc',
          categories: ['education', 'productivity'],
          icons: [
            {
              src: '/icons/icon-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/maskable-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'maskable'
            },
            {
              src: '/icons/maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable'
            }
          ]
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,json,woff2}'],
          globIgnores: ['**/webllm-*.js'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//],
          runtimeCaching: [
            {
              urlPattern: /\/models\/.*\.vrm$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'learnmate-vrm-models',
                cacheableResponse: {
                  statuses: [0, 200]
                },
                expiration: {
                  maxEntries: 6,
                  maxAgeSeconds: 60 * 60 * 24 * 90
                }
              }
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'google-fonts-stylesheets',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365
                }
              }
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts',
                cacheableResponse: {
                  statuses: [0, 200]
                },
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365
                }
              }
            }
          ]
        },
        devOptions: {
          enabled: false
        }
      })
    ],
    build: {
      target: 'esnext',
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('@mlc-ai/web-llm')) return 'webllm';
            if (id.includes('@mediapipe/tasks-vision')) return 'mediapipe';
            if (id.includes('three')) return 'three-vendor';
            if (id.includes('recharts')) return 'recharts-vendor';
            if (id.includes('framer-motion')) return 'motion-vendor';
            if (id.includes('node_modules')) return 'vendor';
          }
        }
      }
    }
  };
});
