import localFont from "next/font/local";

/**
 * Vazirmatn for both languages: it has the Persian and the Latin letters, so
 * names such as GB/T stand in a Persian line without a second font.
 */
export const vazirmatn = localFont({
  src: "./Vazirmatn-Variable.woff2",
  weight: "300 700",
  variable: "--font-vazirmatn",
});
