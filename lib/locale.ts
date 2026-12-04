export const homePaths = {
  "zh-CN": "/",
  en: "/en/",
} as const;

export type Locale = keyof typeof homePaths;
export type LocalizedText = Record<Locale, string>;

export const languagePreferenceKey = "zhangliang002-language";

export function isLocale(value: string | null): value is Locale {
  return value === "zh-CN" || value === "en";
}
