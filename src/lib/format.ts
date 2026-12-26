import type { Counted, Locale } from "@/content/types";

const languages: Record<Locale, string> = { fa: "fa-IR", en: "en-US" };

/** Writes numbers with the digits of the language: ۱٬۲۳۴٫۵ or 1,234.5. */
export function numberFormat(
  locale: Locale,
  options?: Intl.NumberFormatOptions,
) {
  return new Intl.NumberFormat(languages[locale], options);
}

export function formatNumber(
  value: number,
  locale: Locale,
  options?: Intl.NumberFormatOptions,
) {
  return numberFormat(locale, options).format(value);
}

/** Puts the values where a text has `{}`. */
export function fill(text: string, ...values: string[]) {
  let next = 0;
  return text.replaceAll("{}", () => values[next++]);
}

export function formatCount(count: number, texts: Counted, locale: Locale) {
  return fill(
    count === 1 ? texts.one : texts.other,
    formatNumber(count, locale),
  );
}
