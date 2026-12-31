import React, { useEffect } from "react";
import Link from "next/link";
import { track } from "@/components/analytics/track";
import { BsList, BsMoon, BsSun } from "react-icons/bs";
import Image, { type StaticImageData } from "next/image";
import { useTheme } from "@/contexts/themeContext";
import { useRouter } from "next/router";
import { profile } from "@/content/profile";
import { navItems } from "@/content/site";

const MENU_ID = "site-menu";

// React 18 does not type the Popover API attributes yet; they pass through to the DOM.
const popover = { popover: "auto" } as Record<string, string>;
const menuToggle = { popovertarget: MENU_ID } as Record<string, string>;

const hideMenu = () => document.getElementById(MENU_ID)?.hidePopover?.();

const isCurrent = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

const linkClass = (current: boolean) =>
  `inline-flex min-h-11 items-center px-1 font-medium underline-offset-[6px] decoration-2 decoration-ink hover:text-ink hover:underline ${
    current ? "text-ink underline" : ""
  }`;

// Navigation of spec 004 (FR-013 to FR-016, research R7): name, Projets, À propos,
// Contact, theme button. Under 640 px the links move to a native Popover menu, which
// opens without script, closes with Escape or an outside click and gives focus back.
function Navbar({ src }: { src: StaticImageData }) {
  const { isDarkTheme, toggleTheme } = useTheme();
  const router = useRouter();
  const { pathname } = router;

  // Next.js does not reload the page: close the menu after an internal navigation.
  useEffect(() => {
    router.events.on("routeChangeStart", hideMenu);
    return () => router.events.off("routeChangeStart", hideMenu);
  }, [router.events]);

  const links = [
    ...navItems.map((item) => ({ ...item, current: isCurrent(pathname, item.href) })),
    { href: `mailto:${profile.email}`, label: "Contact", current: false },
  ];

  const renderLinks = (onClick?: () => void) =>
    links.map((item) => (
      <li key={item.href}>
        {item.href.startsWith("mailto:") ? (
          <a
            href={item.href}
            onClick={() => {
              track({ name: "contact", canal: "email", origine: "navigation" });
              onClick?.();
            }}
            className={linkClass(false)}
          >
            {item.label}
          </a>
        ) : (
          <Link
            href={item.href}
            onClick={onClick}
            aria-current={item.current ? "page" : undefined}
            className={linkClass(item.current)}
          >
            {item.label}
          </Link>
        )}
      </li>
    ));

  return (
    <header className="border-b border-rule">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-2 md:px-6 lg:px-8"
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex min-h-11 items-center gap-3 font-bold hover:text-ink"
        >
          <Image src={src} alt="" sizes="36px" className="h-9 w-9 rounded-full object-cover" />
          <span>{profile.displayName}</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          <ul className="hidden items-center gap-5 sm:flex">{renderLinks()}</ul>

          <button
            type="button"
            {...menuToggle}
            aria-label="Menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:text-ink sm:hidden"
          >
            <BsList size={24} aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Thème sombre"
            aria-pressed={isDarkTheme}
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:text-ink"
          >
            <BsMoon size={18} aria-hidden="true" className="dark:hidden" />
            <BsSun size={20} aria-hidden="true" className="hidden dark:block" />
          </button>
        </div>

        <div
          id={MENU_ID}
          {...popover}
          className="inset-x-4 bottom-auto top-16 m-0 h-auto w-auto rounded-md border border-rule bg-paper p-4 text-graphite backdrop:bg-[rgb(10_14_20/0.55)] sm:hidden"
        >
          <ul className="flex flex-col gap-1">{renderLinks(hideMenu)}</ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
