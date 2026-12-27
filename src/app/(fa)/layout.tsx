import type { Viewport } from "next";

import { vazirmatn } from "@/app/fonts";
import { fa } from "@/content/fa";
import { metadataFor } from "@/lib/metadata";

import "../globals.css";

export const metadata = metadataFor(fa);

export const viewport: Viewport = { themeColor: "#050e13" };

export default function PersianLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={fa.locale} dir={fa.dir} className={vazirmatn.variable}>
      <body>{children}</body>
    </html>
  );
}
