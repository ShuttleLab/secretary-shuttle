// Locale configuration for the Secretary marketing site.
//
// `locales` is the LIVE, advertised set — a locale appears here only once its
// messages/<locale>.json AND its localized page copy are actually translated.
// Advertising an untranslated locale ships duplicate English pages under a second
// URL, which is a duplicate-content penalty rather than reach.
//
// Secretary is bilingual in the app itself (EN / 中文 via `Lang.t`), and the site
// matches that exactly: shipping a site locale the app cannot speak would send a
// user to an interface they can't read. Extra locales belong here only after the
// Android client learns them too.

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale = "en" as const;

export interface LocaleMeta {
  name: string; // English name
  nativeName: string;
  direction: "ltr" | "rtl";
  ogLocale: string;
}

export const localeConfig: Record<string, LocaleMeta> = {
  en: { name: "English", nativeName: "English", direction: "ltr", ogLocale: "en_US" },
  zh: { name: "Chinese (Simplified)", nativeName: "简体中文", direction: "ltr", ogLocale: "zh_CN" },
};

export function getDirection(locale: string): "ltr" | "rtl" {
  return localeConfig[locale]?.direction ?? "ltr";
}
export function isRTL(locale: string): boolean {
  return getDirection(locale) === "rtl";
}
export function getOgLocale(locale: string): string {
  return localeConfig[locale]?.ogLocale ?? "en_US";
}
