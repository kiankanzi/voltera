import type { Viewport } from "next";

import { vazirmatn } from "@/app/fonts";
import { en } from "@/content/en";
import { metadataFor } from "@/lib/metadata";

import "../globals.css";

export const metadata = metadataFor(en);

export const viewport: Viewport = { themeColor: "#050e13" };

export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return (
    <html lang={en.locale} dir={en.dir} className={vazirmatn.variable}>
      <body>{children}</body>
    </html>
  );
}
