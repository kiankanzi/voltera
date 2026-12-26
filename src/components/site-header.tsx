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
import { cn } from "@/lib/utils";

/**
 * Transparent over the hero. Further down it slides away while scrolling down
 * and returns as a dark bar when scrolling up.
 */
export function SiteHeader() {
  const { place, current } = useHeaderState();

  return (
    <header
      data-surface="dark"
      data-place={place}
      className={cn(
        "fixed inset-x-0 top-0 z-40 text-white transition-[translate,background-color] duration-500 ease-volt focus-within:translate-none",
        place !== "top" && "bg-black/85 backdrop-blur-xl",
        place === "hidden" && "-translate-y-full",
      )}
    >
      <div
        className={cn(
          "shell grid grid-cols-[1fr_auto] items-center transition-[height] duration-500 ease-volt lg:grid-cols-[1fr_auto_1fr]",
          place === "top" ? "h-20 md:h-24" : "h-16 md:h-18",
        )}
      >
        <a
          href="#top"
          className="-my-2 justify-self-start rounded-sm py-2"
          aria-label={`${site.name}, back to top`}
        >
          <Logo className="w-34 md:w-39" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="glass flex h-12 items-center gap-0.5 rounded-full px-0.75">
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

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={headerAction.href}
            className="group glass hidden h-12 items-center gap-2 rounded-full px-5.25 text-base font-medium tracking-tight transition-colors duration-300 hover:border-white/25 sm:flex"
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

function MobileMenu() {
  const followedLink = useRef(false);
  const follow = () => {
    followedLink.current = true;
  };

  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open menu"
        className="glass grid size-12 place-items-center rounded-full lg:hidden"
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
        <div className="shell flex h-20 shrink-0 items-center justify-between md:h-24">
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
                    className="block py-4 text-3xl font-medium tracking-tight"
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

type Place = "top" | "bar" | "hidden";

function useHeaderState() {
  const [place, setPlace] = useState<Place>("top");
  const [current, setCurrent] = useState(nav[0].href);

  useEffect(() => {
    let last = window.scrollY;

    function update() {
      const y = window.scrollY;
      if (y < 80) setPlace("top");
      else if (Math.abs(y - last) > 4) setPlace(y > last ? "hidden" : "bar");
      last = y;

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

  return { place, current };
}
