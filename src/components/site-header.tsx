"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ArrowOut } from "@/components/icons";
import { Logo } from "@/components/logo";
import { PillLink } from "@/components/pill-link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { headerAction, nav, site } from "@/content/site";

/**
 * Open and transparent over the first screen. Further down it becomes a dark
 * bar that stays in reach, with a battery that fills as the page goes on.
 */
export function SiteHeader() {
  const { atTop, current } = useHeaderState();

  return (
    <header
      data-surface="dark"
      data-top={atTop}
      className="group/header fixed inset-x-0 top-0 z-40 text-white"
    >
      {/* What scrolls away blurs before it reaches the edge of the screen. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 backdrop-blur-sm transition-opacity duration-500 [mask-image:linear-gradient(#000_30%,transparent)] group-data-[top=true]/header:opacity-0"
      />
      <div className="shell relative grid h-20 grid-cols-[1fr_auto] items-center transition-[height] duration-500 ease-volt group-data-[top=false]/header:h-22 lg:grid-cols-[1fr_auto_1fr] lg:group-data-[top=true]/header:h-24">
        <div
          aria-hidden="true"
          className="absolute inset-x-2 inset-y-3 -z-10 rounded-full border border-white/10 bg-[#0b1115]/88 backdrop-blur-xl transition-[opacity,scale] duration-500 ease-volt group-data-[top=true]/header:scale-x-105 group-data-[top=true]/header:opacity-0 md:inset-x-[calc(var(--gutter)-1.25rem)]"
        />

        <a
          href="#top"
          className="-my-2 justify-self-start rounded-sm py-2 max-md:group-data-[top=false]/header:pl-1.5"
          aria-label={`${site.name}, back to top`}
        >
          <Logo className="w-34 md:w-39" />
        </a>

        <nav aria-label="Main" className="relative hidden lg:block">
          <div
            aria-hidden="true"
            className="glass absolute inset-0 rounded-full transition-opacity duration-500 group-data-[top=false]/header:opacity-0"
          />
          <ul className="relative flex h-12 items-center gap-0.5 px-0.75">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={item.href === current ? "location" : undefined}
                  className="group relative grid h-10 place-items-center rounded-full px-3.25 text-base tracking-snug outline-offset-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-white/12 bg-radial from-white/12 to-white/4 opacity-0 transition-opacity duration-300 group-hover:opacity-50 group-aria-[current]:opacity-100"
                  />
                  <span className="relative font-light group-aria-[current]:font-medium">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <PageBattery />
          <a
            href={headerAction.href}
            className="group relative hidden h-12 items-center gap-2 rounded-full border border-white/12 bg-white/9 px-5.25 text-base font-medium tracking-tight transition-colors duration-300 group-data-[top=false]/header:-mr-3 group-data-[top=false]/header:border-white group-data-[top=false]/header:bg-white group-data-[top=false]/header:text-black hover:border-white/30 sm:flex"
          >
            {headerAction.label}
            <ArrowOut className="size-3.25 transition-transform duration-300 ease-volt group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

/** The page as one charge: 61% at the top, as in the hero, full at the end. */
function PageBattery() {
  const level = useRef<SVGRectElement>(null);

  useEffect(() => {
    function update() {
      const length = document.documentElement.scrollHeight - window.innerHeight;
      const read = length > 0 ? Math.min(1, window.scrollY / length) : 0;
      level.current!.style.scale = `${0.61 + 0.39 * read} 1`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <svg
      viewBox="0 0 34 16"
      aria-hidden="true"
      className="w-8.5 transition-opacity duration-500 group-data-[top=true]/header:opacity-0"
    >
      <rect
        x="0.75"
        y="0.75"
        width="29.5"
        height="14.5"
        rx="4.5"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <path
        d="M32 5.5c1.1.4 1.7 1.4 1.7 2.5s-.6 2.1-1.7 2.5Z"
        fill="currentColor"
        fillOpacity="0.55"
      />
      <rect
        ref={level}
        x="3"
        y="3"
        width="25"
        height="10"
        rx="2.5"
        className="origin-left fill-volt [transform-box:fill-box]"
        style={{ scale: "0.61 1" }}
      />
    </svg>
  );
}

function MobileMenu() {
  const followedLink = useRef(false);
  const follow = () => {
    followedLink.current = true;
  };

  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open menu"
        className="glass relative grid size-12 place-items-center rounded-full group-data-[top=false]/header:-mr-1.5 md:group-data-[top=false]/header:-mr-3 lg:hidden"
      >
        <MenuIcon className="size-5" strokeWidth={1.5} />
      </SheetTrigger>
      <SheetContent
        side="right"
        data-surface="dark"
        showCloseButton={false}
        aria-describedby={undefined}
        // Focus returns to the menu button, unless a link moved the page on.
        onCloseAutoFocus={(event) => {
          if (followedLink.current) event.preventDefault();
          followedLink.current = false;
        }}
        className="w-full max-w-none gap-0 border-0 bg-black text-white data-[side=right]:w-full data-[side=right]:border-0 data-[side=right]:sm:max-w-none"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="shell flex h-20 shrink-0 items-center justify-between">
          <Logo className="w-34 md:w-39" />
          <SheetClose
            aria-label="Close menu"
            className="glass grid size-12 place-items-center rounded-full"
          >
            <XIcon className="size-5" strokeWidth={1.5} />
          </SheetClose>
        </div>
        <nav
          aria-label="Main"
          className="shell flex grow flex-col overflow-y-auto pt-6 pb-8"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/12">
                <SheetClose asChild>
                  <a
                    href={item.href}
                    onClick={follow}
                    className="block py-4 text-4xl font-medium tracking-tight"
                  >
                    {item.label}
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
          <SheetClose asChild>
            <PillLink
              href={headerAction.href}
              onClick={follow}
              size="lg"
              className="mt-auto w-full sm:w-auto sm:self-start"
            >
              {headerAction.label}
            </PillLink>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function useHeaderState() {
  const [atTop, setAtTop] = useState(true);
  const [current, setCurrent] = useState(nav[0].href);

  useEffect(() => {
    function update() {
      setAtTop(window.scrollY < 40);

      // The current item is the last section whose top has passed the
      // upper part of the screen.
      const line = window.innerHeight * 0.4;
      const passed = nav.filter((item) => {
        const section = document.querySelector(item.href);
        return section && section.getBoundingClientRect().top <= line;
      });
      setCurrent((passed.at(-1) ?? nav[0]).href);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return { atTop, current };
}
