import type { ModuleOptions } from '@nuxtjs/i18n';
import { Locale } from './types/locale';

export const i18n: ModuleOptions = {
  defaultLocale: Locale.FrFr,
  strategy: 'prefix_except_default',
  locales: [
    { code: Locale.FrFr, language: Locale.FrFr, file: 'fr.json' },
    { code: Locale.EnUs, language: Locale.EnUs, file: 'en.json' },
  ],
};
