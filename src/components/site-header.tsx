"use client";

import { CarFrontIcon, ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";

import { Action } from "@/components/action";
import { useJourney } from "@/components/journey";
import { LanguageLink } from "@/components/language-link";
import { Logo } from "@/components/logo";
import { CarChoice, Field } from "@/components/sections/journey-console";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Content, Link, MenuId, OtherLanguage } from "@/content/types";
import { fill } from "@/lib/format";
import { followAnchor } from "@/lib/travel";
import { cn } from "@/lib/utils";

type HeaderText = Content["header"];
type NavItem = HeaderText["links"][number];

/** What a menu lists: a place and a number that says something about it. */
export type Menus = Record<
  MenuId,
  (Link & {
    detail: string;
    /** For the narrow columns of a phone. */
    short?: string;
  })[]
>;

/**
 * A bar on top of everything: clear on the first screen, in the colour of the
 * night further down.
 */
export function SiteHeader({
  text,
  menus,
  otherLanguage,
  dir,
}: {
  text: HeaderText;
  menus: Menus;
  otherLanguage: OtherLanguage;
  dir: Content["dir"];
}) {
  const { atTop, current } = useHeaderState(text.links);

  useEffect(() => {
    function follow(event: globalThis.MouseEvent) {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      // With one of these keys it opens somewhere else.
      const { ctrlKey, metaKey, shiftKey, altKey } = event;
      if (!link || ctrlKey || metaKey || shiftKey || altKey) return;
      event.preventDefault();
      followAnchor(link.hash.slice(1));
    }

    document.addEventListener("click", follow);
    return () => document.removeEventListener("click", follow);
  }, []);

  return (
    <header data-surface="dark" data-top={atTop} className="site-header">
      <div className="site-header-bar shell">
        <a
          href="#top"
          className="-my-3 justify-self-start rounded-sm py-3"
          aria-label={text.home}
        >
          <Logo className="w-32 max-w-[52vw] md:w-36" />
        </a>

        <nav aria-label={text.navigation} className="hidden lg:block">
          <ul className="flex items-stretch">
            {text.links.map((item) => (
              <NavEntry
                key={item.href}
                item={item}
                current={item.href === current}
                entries={item.menu && menus[item.menu]}
                more={text.more}
              />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <span className="site-car">
            <CarFrontIcon
              aria-hidden="true"
              className="size-4.5"
              strokeWidth={1.5}
            />
            <CarChoice />
          </span>
          <LanguageLink
            language={otherLanguage}
            short
            className="size-11 max-lg:hidden"
          />
          <Action
            href={text.action.href}
            tone={atTop ? "glass" : "volt"}
            className="h-11 px-5 max-sm:hidden lg:max-xl:hidden"
          >
            {text.action.label}
          </Action>
          <MobileMenu
            text={text}
            menus={menus}
            otherLanguage={otherLanguage}
            dir={dir}
          />
        </div>
      </div>
    </header>
  );
}

/** A link to a section. Next to some there is a list of what is in there. */
function NavEntry({
  item,
  current,
  entries,
  more,
}: {
  item: NavItem;
  current: boolean;
  entries?: Menus[MenuId];
  more: string;
}) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const byMouse = useRef(false);
  /** Where the mouse followed a link. It opens nothing until it leaves. */
  const followedAt = useRef<{ x: number; y: number } | null>(null);
  const listId = useId();

  // Escape also closes what the mouse has opened, wherever the focus is.
  useEffect(() => {
    if (!open) return;
    function closeByKey({ key }: KeyboardEvent) {
      if (key !== "Escape") return;
      setOpen(false);
      const list = document.getElementById(listId);
      if (list?.contains(document.activeElement)) button.current?.focus();
    }

    // Safari on a tablet moves no focus that would close it.
    function closeByTouch({ target }: Event) {
      const entry = button.current?.parentElement;
      if (!entry?.contains(target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", closeByKey);
    document.addEventListener("pointerdown", closeByTouch);
    return () => {
      document.removeEventListener("keydown", closeByKey);
      document.removeEventListener("pointerdown", closeByTouch);
    };
  }, [open, listId]);

  if (!entries) {
    return (
      <li className="flex">
        <NavLink item={item} current={current} />
      </li>
    );
  }

  function closeByLink({ clientX: x, clientY: y }: MouseEvent) {
    setOpen(false);
    followedAt.current = { x, y };
  }

  function openByMouse({ pointerType, clientX: x, clientY: y }: PointerEvent) {
    if (pointerType !== "mouse") return;
    // The page changes below a mouse that rests, and that is no new visit.
    const at = followedAt.current;
    if (at && Math.hypot(x - at.x, y - at.y) < 3) return;
    followedAt.current = null;
    setOpen(true);
  }

  function closeWhenLeft(event: FocusEvent<HTMLLIElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <li
      className="relative flex"
      onPointerEnter={openByMouse}
      onPointerLeave={({ pointerType }) => {
        if (pointerType === "mouse") setOpen(false);
      }}
      onBlur={closeWhenLeft}
    >
      <NavLink
        item={item}
        current={current}
        className="pe-1"
        onClick={closeByLink}
      />
      <button
        ref={button}
        type="button"
        aria-label={fill(more, item.label)}
        aria-expanded={open}
        aria-controls={listId}
        // A mouse has opened it already, by coming here.
        onPointerDown={({ pointerType }) => {
          byMouse.current = pointerType === "mouse";
        }}
        onClick={() => {
          setOpen(byMouse.current || !open);
          byMouse.current = false;
        }}
        className="grid w-7 place-items-center rounded-sm text-white/70 -outline-offset-2 hover:text-white"
      >
        <ChevronDownIcon
          aria-hidden="true"
          className={cn("size-4 transition-transform", open && "rotate-180")}
          strokeWidth={1.75}
        />
      </button>
      <div id={listId} hidden={!open} className="site-menu">
        <ul>
          {entries.map(({ label, href, detail }) => (
            <li key={href}>
              <a href={href} onClick={closeByLink}>
                {label}
                <span>{detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function NavLink({
  item,
  current,
  className,
  onClick,
}: {
  item: NavItem;
  current: boolean;
  className?: string;
  onClick?: (event: MouseEvent) => void;
}) {
  return (
    <a
      href={item.href}
      onClick={onClick}
      aria-current={current ? "location" : undefined}
      className={cn("site-link", className)}
    >
      <span>{item.label}</span>
    </a>
  );
}

function MobileMenu({
  text,
  menus,
  otherLanguage,
  dir,
}: {
  text: HeaderText;
  menus: Menus;
  otherLanguage: OtherLanguage;
  dir: Content["dir"];
}) {
  const { text: journey } = useJourney();
  const followedLink = useRef(false);
  const follow = () => {
    followedLink.current = true;
  };

  return (
    <Sheet>
      <SheetTrigger
        aria-label={text.openMenu}
        className="-me-2.5 grid size-12 place-items-center rounded-full lg:hidden"
      >
        <MenuIcon className="size-6" strokeWidth={1.5} />
      </SheetTrigger>
      <SheetContent
        side={dir === "rtl" ? "left" : "right"}
        data-surface="dark"
        showCloseButton={false}
        aria-describedby={undefined}
        // Focus returns to the menu button, unless a link moved the page on.
        onCloseAutoFocus={(event) => {
          if (followedLink.current) event.preventDefault();
          followedLink.current = false;
        }}
        className="gap-0 bg-night text-white data-[side=left]:w-full data-[side=left]:border-0 data-[side=left]:sm:max-w-none data-[side=right]:w-full data-[side=right]:border-0 data-[side=right]:sm:max-w-none"
      >
        <SheetTitle className="sr-only">{text.menu}</SheetTitle>
        <div className="shell flex h-18 shrink-0 items-center justify-between">
          <Logo className="w-32 max-w-[52vw] md:w-36" />
          <SheetClose
            aria-label={text.closeMenu}
            className="-me-2.5 grid size-12 place-items-center rounded-full"
          >
            <XIcon className="size-6" strokeWidth={1.5} />
          </SheetClose>
        </div>
        <nav
          aria-label={text.navigation}
          className="shell flex grow flex-col overflow-y-auto pt-2 pb-6"
        >
          <ul className="border-t border-white/12">
            {text.links.map((item) => (
              <li key={item.href} className="border-b border-white/12">
                {item.menu ? (
                  <details className="group">
                    <summary className="type-name flex h-16 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <Plus />
                    </summary>
                    <ul className="grid grid-cols-2 gap-x-5 pb-4">
                      {menus[item.menu].map(
                        ({ label, href, detail, short }) => (
                          <li key={href}>
                            <SheetClose asChild>
                              <a
                                href={href}
                                onClick={follow}
                                className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 text-base text-white/90"
                              >
                                {label}
                                <span className="text-sm text-white/70">
                                  {short ?? detail}
                                </span>
                              </a>
                            </SheetClose>
                          </li>
                        ),
                      )}
                    </ul>
                  </details>
                ) : (
                  <SheetClose asChild>
                    <a
                      href={item.href}
                      onClick={follow}
                      className="type-name flex h-16 items-center"
                    >
                      {item.label}
                    </a>
                  </SheetClose>
                )}
              </li>
            ))}
          </ul>
          <Field label={journey.car} className="site-menu-car">
            <CarChoice />
          </Field>
          <div className="mt-auto flex gap-2 pt-8">
            <SheetClose asChild>
              <Action
                href={text.action.href}
                onClick={follow}
                className="grow sm:grow-0"
              >
                {text.action.label}
              </Action>
            </SheetClose>
            <LanguageLink language={otherLanguage} className="h-12 px-6" />
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

/** Turns into a minus once the list is open, as in the charging network. */
function Plus() {
  return (
    <svg
      viewBox="0 0 18 18"
      aria-hidden="true"
      className="size-4.5 stroke-volt stroke-[1.6]"
    >
      <path d="M2 9h14" />
      <path
        d="M9 2v14"
        className="origin-center transition-[scale] duration-300 group-open:scale-y-0"
      />
    </svg>
  );
}

function useHeaderState(links: NavItem[]) {
  const [atTop, setAtTop] = useState(true);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      setAtTop(window.scrollY < 40);

      // The section in the upper part of the screen. The menu does not have
      // all of them, so there are places without a current item.
      const line = window.innerHeight * 0.4;
      const here = [...document.querySelector("main")!.children].findLast(
        (section) => section.getBoundingClientRect().top <= line,
      );
      const link = links.find(({ href }) => href === `#${here?.id}`);
      setCurrent(link?.href ?? null);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [links]);

  return { atTop, current };
}
