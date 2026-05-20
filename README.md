# intl-lens Nuxt layers repro

Minimal reproduction for [nguyenphutrong/intl-lens#6](https://github.com/nguyenphutrong/intl-lens/issues/6).

## Stack

- `nuxt@4.2.1`
- `@nuxtjs/i18n@10.2.1`

## Structure

```
nuxt.config.ts                              # extends infrastructure/localization + layers/foo
infrastructure/
  localization/
    index.ts                                # exports `i18n: ModuleOptions`
    nuxt.config.ts                          # registers @nuxtjs/i18n module
    i18n.config.ts
    types/locale.ts
layers/
  foo/
    nuxt.config.ts                          # imports { i18n } from infrastructure/localization
    i18n/locales/en.json                    # NOT picked up by intl-lens
    i18n/locales/fr.json
src/
  lang/en.json                              # picked up (hardcoded path)
  lang/fr.json
```

## Reproducing the bug

1. `npm install`
2. Open the project in Zed with the `intl-lens` extension installed.
3. Observe that keys defined in `src/lang/*.json` (e.g. `hello`) are recognized,
   but keys defined under `layers/foo/i18n/locales/*.json` (e.g. `foo.greeting`)
   are **not**, even though Nuxt picks them up at runtime.
4. Configuring a glob such as `["**/*/i18n/locales"]` does not help (works in
   i18n-ally on VS Code, doesn't work here).

The same key is referenced from `app.vue` for both cases.
