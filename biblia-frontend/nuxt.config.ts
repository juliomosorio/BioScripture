// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@vite-pwa/nuxt'
  ],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000'
    }
  },
  pwa: {
    // "prompt": el usuario decide cuándo recargar para tomar una versión nueva
    // (así no se interrumpe un quiz a la mitad).
    registerType: 'prompt',
    manifest: {
      name: 'BioScripture',
      short_name: 'BioScripture',
      description: 'Explora las historias, genealogías y rutas de los personajes bíblicos.',
      lang: 'es',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#FAF6EE',
      theme_color: '#146B63',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: {
      // Los assets del build se precargan; no hay HTML estático que precargar porque la app usa SSR.
      globPatterns: ['**/*.{js,css,ico,png,svg,woff2}'],
      navigateFallback: null,
      cleanupOutdatedCaches: true,
      runtimeCaching: [
        {
          // Páginas visitadas: red primero, y si no hay conexión, la última copia guardada.
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'paginas',
            networkTimeoutSeconds: 5,
            expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 }
          }
        },
        {
          // Datos de la API (personajes, épocas, resumen): se muestran al instante desde la copia
          // guardada y se actualizan en segundo plano. Ayuda también con el arranque en frío de Render.
          urlPattern: ({ url, request }) => request.method === 'GET' && url.pathname.startsWith('/characters/'),
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'api-personajes',
            cacheableResponse: { statuses: [200] },
            expiration: { maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 14 }
          }
        },
        {
          // Imágenes de vista previa y archivos estáticos locales.
          urlPattern: ({ url }) => url.pathname.startsWith('/og/') || url.pathname.startsWith('/icons/'),
          handler: 'CacheFirst',
          options: { cacheName: 'imagenes', expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 60 } }
        },
        {
          // Tipografías de Google Fonts.
          urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'fuentes', cacheableResponse: { statuses: [0, 200] }, expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 } }
        }
      ]
    },
    client: { installPrompt: true },
    devOptions: { enabled: false }
  },
  app: {
    head: {
      titleTemplate: '%s · BioScripture',
      meta: [
        { name: 'description', content: 'Explora las historias, genealogías y rutas de los personajes bíblicos.' },
        { name: 'theme-color', content: '#146B63' }
      ],
      link: [
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,700;8..60,900&family=Inter:wght@400;500;600;700;800&display=swap' }
      ],
      script: [
        {
          // Aplica el tema guardado (o el del sistema) antes de pintar la página,
          // para que no se vea un parpadeo del tema equivocado al cargar.
          children: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`,
          tagPosition: 'head'
        }
      ]
    }
  }
})
