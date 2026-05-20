import { i18n } from '.';

export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n'],

  i18n: {
    ...i18n,
    vueI18n: '../i18n.config.ts',
  },
});
