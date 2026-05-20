// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  extends: ['./infrastructure/localization', './layers/foo'],
  compatibilityDate: '2026-01-16',
});
