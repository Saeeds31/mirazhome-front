// nuxt.config.js
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  imports: {
    dirs: ["composables"],
  },

  modules: ["@pinia/nuxt", "@nuxt/ui"],

  plugins: ["~/plugins/axios.js"],

  devtools: { enabled: true },

  css: [
    "~/assets/css/main.css",
    "~/assets/css/fonts.css",
    "~/assets/css/theme.css",
  ],

  app: {
    head: {
      htmlAttrs: {
        dir: "rtl",
        lang: "fa",
      },
      title: "میراز هوم | مناسب هر خانواده",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico?v=2" }],
    },
  },

  runtimeConfig: {
    public: {
      apiBase: "https://api.mirazhome.ir",
      siteUrl: "https://mirazhome.ir",
      siteImageUrl: "https://api.mirazhome.ir/storage_public",
    },
  },

  // تنظیمات پروکسی برای محیط توسعه (رفع CORS و 404)
  nitro: {
    devProxy: {
      "/api-proxy/": {
        target: "https://api.mirazhome.ir/",
        changeOrigin: true,
        prependPath: false,
      },
    },
  },

  // تنظیمات مسیرها (برای سازگاری با SSR و هیبرید)
  routeRules: {
    "/api-proxy/**": {
      proxy: "https://api.mirazhome.ir/**",
    },
  },
});
