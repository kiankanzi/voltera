import type { Viewport } from "next";
import localFont from "next/font/local";

import { fa } from "@/content/fa";
import { metadataFor } from "@/lib/metadata";

import "../globals.css";

const estedad = localFont({
  src: "../fonts/Estedad-Persian-Variable.woff2",
  weight: "300 700",
  variable: "--font-estedad",
  adjustFontFallback: false,
});

/* For the few Latin words, such as the names of plugs. */
const grotesk = localFont({
  src: "../fonts/OverusedGrotesk-Variable.woff2",
  weight: "300 700",
  variable: "--font-grotesk",
  preload: false,
});

export const metadata = metadataFor(fa);

export const viewport: Viewport = { themeColor: "#000000" };

export default function PersianLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={fa.locale}
      dir={fa.dir}
      className={`${estedad.variable} ${grotesk.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
