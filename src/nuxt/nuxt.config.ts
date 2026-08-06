// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  pages: true,
  css: ["./app/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  alias: {
    "~/types": "./types",
  },
  imports: {
    dirs: [
      "types",
      "app/composables/exercise",
      "app/composables/team",
    ],
  },
});
