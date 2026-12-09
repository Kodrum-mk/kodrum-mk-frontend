"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { AnchorHTMLAttributes } from "react";
import ContactIcon from "@/components/contact/icons";
import { PREP_FACULTIES, prepFacultyHref } from "@/data/prepFaculties";
import { COURSES_URL, DISCORD_URL, JUNIOR_URL } from "@/lib/site";
import { cn } from "@/utils/cn";

type NavLink = { label: string; href: string | null; disabled?: boolean };
type NavGroup = { label: string; children: NavLink[] };
type NavItem = NavLink | NavGroup;

const isGroup = (i: NavItem): i is NavGroup => "children" in i;
const isExternal = (href: string) => /^https?:/.test(href);

// Desktop shows three dropdowns and one link, centred between the logo and the buttons; the mobile panel lists the same items, grouped. Home is the logo.
const navItems: NavItem[] = [
  {
    label: "Приватни часови",
    // each faculty opens /pripremi with its filter selected
    children: PREP_FACULTIES.map((f) => ({
      label: f.label,
      href: prepFacultyHref(f.id),
    })),
  },
  {
    label: "Понуда",
    children: [
      { label: "Предмети", href: "/pripremi" },
      { label: "Курсеви", href: COURSES_URL },
      { label: "Промо пакети", href: "/promo-paketi" },
    ],
  },
  {
    label: "За Кодрум",
    children: [
      { label: "За нас", href: "/za-nas" },
      { label: "Стани тутор", href: "/stani-tutor" },
    ],
  },
  { label: "Контакт", href: "/kontakt" },
];

const linkBase = "rounded-full px-3 xl:px-4 py-2.5 text-[15px] font-bold transition";
const linkIdle = "text-ink hover:bg-teal-lt/70 hover:text-teal-dk";
const linkActive = "bg-teal-lt text-teal-dk";

/** Next's Link for pages on this site, a plain <a> for another site (Курсеви). */
function NavAnchor({
  href,
  ...props
}: { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return isExternal(href) ? (
    <a href={href} {...props} />
  ) : (
    <Link href={href} {...props} />
  );
}

function SoonChip() {
  return (
    <span className="rounded-full bg-yellow px-2 py-0.5 text-[10.5px] font-black uppercase leading-none tracking-wide text-ink">
      Наскоро
    </span>
  );
}

/**
 * Floating white pill, sticky at the top. The header is transparent and `pointer-events-none`, so the
 * page backdrop shows around the pill and clicks pass through the gaps. Below `lg` the links live in a
 * panel under the pill, which is what keeps it from overflowing at 360-1023px.
 */
export function Navbar() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  // label of the open desktop dropdown, if any; only one is open at a time
  const [menu, setMenu] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const menuBtns = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelId = useId();
  const menuId = useId();

  const closeMenus = () => {
    setOpen(false);
    setMenu(null);
  };

  // a faculty link changes only the query on /pripremi, so links also close the menus on click (closeMenus)
  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [path]);

  useEffect(() => {
    if (!open && !menu) return;
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) {
        setOpen(false);
        setMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) menuBtns.current[menu]?.focus();
      setOpen(false);
      setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, menu]);

  // Links with a query (the faculty filters) or to another site are never marked: only the path is known here,
  // and reading the query would take the navbar out of the server-rendered HTML.
  const isActive = (href: string) =>
    href.includes("?") || isExternal(href)
      ? false
      : href === "/"
        ? path === "/"
        : path === href || path.startsWith(`${href}/`);
  const groupActive = (g: NavGroup) =>
    g.children.some((l) => l.href && isActive(l.href));

  return (
    <header className="site-header pointer-events-none sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div ref={root} className="relative mx-auto max-w-[1200px]">
        <nav
          aria-label="Главна навигација"
          className="pointer-events-auto flex h-14 items-center gap-1 lg:grid lg:grid-cols-[1fr_auto_1fr] rounded-full border border-line bg-white/95 p-1.5 pl-4 shadow-[0_12px_32px_-14px_rgba(30,66,74,.4)] backdrop-blur-xl sm:h-16 sm:gap-3 sm:p-2 sm:pl-5"
        >
          <Link
            href="/"
            className="mr-auto flex shrink-0 items-center lg:mr-0 lg:justify-self-start"
            aria-label="Кодрум, почетна страница"
          >
            <Image
              src="/logo.png"
              alt="Кодрум"
              width={703}
              height={229}
              priority
              className="h-8 w-auto sm:h-10"
            />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item, idx) =>
              isGroup(item) ? (
                <div key={item.label} className="relative">
                  <button
                    ref={(el) => {
                      menuBtns.current[item.label] = el;
                    }}
                    type="button"
                    aria-expanded={menu === item.label}
                    aria-controls={`${menuId}-${idx}`}
                    onClick={() =>
                      setMenu((m) => (m === item.label ? null : item.label))
                    }
                    className={cn(
                      linkBase,
                      "inline-flex items-center gap-1.5 whitespace-nowrap",
                      groupActive(item) ? linkActive : linkIdle,
                    )}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 24 24"
                      className={cn(
                        "h-4 w-4 transition",
                        menu === item.label && "rotate-180",
                      )}
                      fill="none"
                      aria-hidden
                    >
                      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {/* Always in the HTML, only hidden while closed: crawlers read links from the markup and never
                      open a menu, so a menu rendered on click would hide its links from search engines. */}
                  <ul
                    id={`${menuId}-${idx}`}
                    hidden={menu !== item.label}
                    className="absolute left-0 top-full z-10 mt-3 w-max min-w-56 space-y-1 rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-20px_rgba(30,66,74,.45)]"
                  >
                      {item.children.map((l) => (
                        <li key={l.label}>
                          {l.href ? (
                            <NavAnchor
                              href={l.href}
                              onClick={closeMenus}
                              aria-current={isActive(l.href) ? "page" : undefined}
                              className={cn(
                                "block rounded-xl px-4 py-2.5 text-[15px] font-bold",
                                isActive(l.href)
                                  ? linkActive
                                  : "text-ink hover:bg-paper-2",
                              )}
                            >
                              {l.label}
                            </NavAnchor>
                          ) : (
                            <span
                              aria-disabled="true"
                              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-[15px] font-bold text-muted"
                            >
                              {l.label}
                              <SoonChip />
                            </span>
                          )}
                        </li>
                      ))}
                  </ul>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  aria-current={isActive(item.href!) ? "page" : undefined}
                  className={cn(
                    linkBase,
                    "whitespace-nowrap",
                    isActive(item.href!) ? linkActive : linkIdle,
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-3 lg:justify-self-end">
          <a
            href={JUNIOR_URL}
            aria-label="Kodrum Junior: курсеви за деца и тинејџери"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-yellow px-4 text-[14px] font-extrabold text-ink shadow-[0_3px_0_rgba(0,0,0,.18)] transition hover:brightness-105 sm:inline-flex sm:px-5 sm:text-[15px]"
          >
            Junior
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Приклучи се на Discord заедницата"
            className="hidden h-10 items-center gap-2 rounded-full bg-teal px-4 text-[14px] font-extrabold text-white shadow-[0_3px_0_var(--color-teal-dk)] transition hover:brightness-110 sm:inline-flex sm:px-5 sm:text-[15px] lg:max-xl:px-3"
          >
            <ContactIcon name="discord" className="h-5 w-5 shrink-0" />
            {/* icon only at 1024-1279px, where the links and both buttons do not fit with the label */}
            <span className="lg:max-xl:hidden">Discord</span>
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Затвори го менито" : "Отвори го менито"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink transition hover:bg-teal-lt/70 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              aria-hidden
            >
              {open ? (
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
          </div>
        </nav>

        {open && (
          <div
            id={panelId}
            className="pointer-events-auto absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-line bg-white p-2 shadow-[0_24px_60px_-20px_rgba(30,66,74,.45)] lg:hidden"
          >
            <ul className="space-y-1">
              {navItems.map((item) => {
                const links = isGroup(item) ? item.children : [item];
                return (
                  <li key={item.label}>
                    {isGroup(item) && (
                      <p className="px-4 pb-1 pt-3 text-[12px] font-black uppercase tracking-[.16em] text-muted">
                        {item.label}
                      </p>
                    )}
                    <ul className="space-y-1">
                      {links.map((l) => (
                        <li key={l.label}>
                          {l.href ? (
                            <NavAnchor
                              href={l.href}
                              onClick={closeMenus}
                              aria-current={isActive(l.href) ? "page" : undefined}
                              className={cn(
                                "block rounded-2xl px-4 py-3 text-[16px] font-bold",
                                isActive(l.href)
                                  ? linkActive
                                  : "text-ink hover:bg-paper-2",
                              )}
                            >
                              {l.label}
                            </NavAnchor>
                          ) : (
                            <span
                              aria-disabled="true"
                              className="flex items-center gap-2 rounded-2xl px-4 py-3 text-[16px] font-bold text-muted"
                            >
                              {l.label}
                              <SoonChip />
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
              <li className="sm:hidden">
                <a
                  href={JUNIOR_URL}
                  className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-yellow px-4 py-3 text-[16px] font-extrabold text-ink shadow-[0_3px_0_rgba(0,0,0,.18)]"
                >
                  Kodrum Junior
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
              <li className="sm:hidden">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-teal px-4 py-3 text-[16px] font-extrabold text-white shadow-[0_3px_0_var(--color-teal-dk)]"
                >
                  <ContactIcon name="discord" className="h-5 w-5" />
                  Discord
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
