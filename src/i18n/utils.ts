import zh from "./zh.json";
import en from "./en.json";

export type Locale = "zh" | "en";

const translations = { zh, en } as const;

type TranslationData = typeof zh;

type NestedKeyOf<T, Prefix extends string = ""> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? NestedKeyOf<T[K], `${Prefix}${K}.`>
        : `${Prefix}${K}`;
    }[keyof T & string]
  : never;

export type TranslationKey = NestedKeyOf<TranslationData>;

function getNestedValue(obj: unknown, path: string): unknown {
  return path.split(".").reduce((acc: unknown, part: string) => {
    if (acc && typeof acc === "object") {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

export function t(locale: Locale, key: string): string {
  const value = getNestedValue(translations[locale], key);
  if (typeof value === "string") return value;
  return key;
}

export function tArray(
  locale: Locale,
  key: string
): Record<string, string>[] {
  const value = getNestedValue(translations[locale], key);
  if (Array.isArray(value)) return value as Record<string, string>[];
  return [];
}

export function getLocalePath(locale: Locale, hash?: string): string {
  const base = locale === "zh" ? "/" : "/en/";
  return hash ? `${base}#${hash}` : base;
}

export function getSwitchLocaleUrl(currentLocale: Locale): string {
  return currentLocale === "zh" ? "/en/" : "/";
}
