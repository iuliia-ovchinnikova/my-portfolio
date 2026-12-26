// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false, // или оставьте ssr: true с generate — зависит от задач
  css: ['~/styles/style.less'],
  app: {
    baseURL: '/my-portfolio/', // имя вашего репозитория
     head: {
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/my-portfolio/icon.ico' },
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Doppio+One&display=swap'
        }
      ]
    }
  }
})
