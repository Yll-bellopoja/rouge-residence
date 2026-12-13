import en from "./en";
import sq from "./sq";
import de from "./de";

export const locales = ["en", "sq", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  sq: "Shqip",
  de: "Deutsch",
};

const dictionaries = { en, sq, de };

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getDictionary = (locale: Locale) => dictionaries[locale];
export type { Dictionary } from "./en";
