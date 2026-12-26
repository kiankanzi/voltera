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

/** The month of a date such as 2026-02-18, in Persian by the Iranian calendar. */
export function formatMonth(date: string, locale: Locale) {
  const calendar = locale === "fa" ? "fa-IR-u-ca-persian" : "en-US";
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(calendar, { ...options, timeZone: "UTC" }).format(
      new Date(date),
    );
  // Asked for both at once, the Persian year would come first.
  return `${part({ month: "long" })} ${part({ year: "numeric" })}`;
}

/** Puts the values where a text has `{}`. */
export function fill(text: string, ...values: string[]) {
  let next = 0;
  return text.replaceAll("{}", () => values[next++]);
}

/** Between the parts of a list. */
export const comma: Record<Locale, string> = { fa: "، ", en: ", " };

export function formatCount(count: number, texts: Counted, locale: Locale) {
  return fill(
    count === 1 ? texts.one : texts.other,
    formatNumber(count, locale),
  );
}
