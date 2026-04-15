export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Todoist Insights AI',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  modules: [
    '@nuxtjs/tailwindcss',
    '@vueuse/motion/nuxt'
  ],
  runtimeConfig: {
    public: {
      groqApiKey: (process.env.GROQ_API_KEY as string) || ''
    }
  },
  vite: {
    optimizeDeps: {
      include: [
        'groq-sdk',
        'jspdf',
        'html2canvas',
        'marked',
        'lucide-vue-next'
      ]
    }
  }
})

