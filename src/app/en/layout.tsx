import type { Viewport } from "next";
import localFont from "next/font/local";

import { en } from "@/content/en";
import { metadataFor } from "@/lib/metadata";

import "../globals.css";

const grotesk = localFont({
  src: "../fonts/OverusedGrotesk-Variable.woff2",
  weight: "300 700",
  variable: "--font-grotesk",
});

/* For the link to the Persian page. */
const estedad = localFont({
  src: "../fonts/Estedad-Persian-Variable.woff2",
  weight: "300 700",
  variable: "--font-estedad",
  adjustFontFallback: false,
  preload: false,
});

export const metadata = metadataFor(en);

export const viewport: Viewport = { themeColor: "#000000" };

export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return (
    <html
      lang={en.locale}
      dir={en.dir}
      className={`${grotesk.variable} ${estedad.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
