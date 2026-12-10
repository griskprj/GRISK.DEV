import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  // Static SPA: deploy the generated files without a Node server.
  ssr: false,

  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: {
        lang: 'ru',
      },
      title: 'GRISK.DEV — сайты и digital-дизайн',
      meta: [
        {
          name: 'description',
          content: 'Разработка современных сайтов и дизайн карточек товаров для бизнеса.',
        },
        { name: 'theme-color', content: '#f5f5f2' },
      ],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
