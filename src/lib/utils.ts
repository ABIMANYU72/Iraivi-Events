export type Locale = "en" | "ta";

/** Every user-facing string in content files uses this shape. Only `en` is filled for now. */
export type LocalizedString = { en: string; ta?: string };

/** Resolve a localized string, falling back to English when the locale has no entry. */
export function t(value: LocalizedString, locale: Locale = "en"): string {
  return value[locale] || value.en;
}

/** Shorthand for building English-only content. */
export function en(text: string): LocalizedString {
  return { en: text };
}

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
