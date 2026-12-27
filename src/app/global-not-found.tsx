import type { Metadata } from "next";

import { vazirmatn } from "@/app/fonts";
import { Action } from "@/components/action";
import { en } from "@/content/en";
import { fa } from "@/content/fa";

import "./globals.css";

export const metadata: Metadata = {
  title: `${fa.notFound.title} | ${fa.site.name}`,
};

/** An unknown address has no language, so this page speaks both. */
export default function NotFound() {
  return (
    <html lang={fa.locale} dir={fa.dir} className={vazirmatn.variable}>
      <body data-surface="dark" className="bg-night text-white">
        <main className="shell flex min-h-svh flex-col justify-end gap-14 py-14 md:gap-20 md:py-20">
          <section>
            <h1 className="type-title">{fa.notFound.title}</h1>
            <p className="type-lead mt-4 text-white/80">{fa.notFound.text}</p>
            <Action href="/" className="mt-8">
              {fa.notFound.action}
            </Action>
          </section>
          <section
            lang={en.locale}
            dir={en.dir}
            className="border-t border-white/15 pt-8"
          >
            <h2 className="text-2xl tracking-tight">{en.notFound.title}</h2>
            <p className="mt-1.5 text-white/80">{en.notFound.text}</p>
            <a
              href="/en"
              className="mt-4 inline-block rounded-sm font-medium underline decoration-1 underline-offset-6"
            >
              {en.notFound.action}
            </a>
          </section>
        </main>
      </body>
    </html>
  );
}
