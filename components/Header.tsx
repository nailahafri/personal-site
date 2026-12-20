"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { nav, ui } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The theme still applies to this page.
  }
}

/** Keeps the reader at the same section when the language changes. */
function keepSection(event: MouseEvent<HTMLAnchorElement>) {
  const current = [...document.querySelectorAll<HTMLElement>("main section[id]")]
    .filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4)
    .pop();
  event.currentTarget.hash = current?.id ?? "";
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting)?.target.id;
        const left = entries.filter((entry) => !entry.isIntersecting).map((entry) => entry.target.id);
        setActive((current) => entered ?? (current && left.includes(current) ? undefined : current));
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setActive(undefined);
    };
  }, [pathname]);

  // The dialog only belongs to small screens, so close it when the full nav appears.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const basePath = pathname.replace(/^\/id(?=\/|$)/, "") || "/";
  const other: Locale = locale === "en" ? "id" : "en";

  const controls = (
    <>
      <a
        href={localePath(other, basePath)}
        hrefLang={other}
        onClick={keepSection}
        className="icon-btn gap-1 px-2 text-sm font-semibold"
      >
        <span className={locale === "en" ? "" : "text-muted"}>EN</span>
        <span aria-hidden="true" className="text-muted">/</span>
        <span className={locale === "id" ? "" : "text-muted"}>ID</span>
        <span lang={other} className="sr-only">
          {ui.switchLanguage[locale]}
        </span>
      </a>
      <button type="button" onClick={toggleTheme} aria-label={ui.toggleTheme[locale]} className="icon-btn">
        <Moon className="when-light" size={20} aria-hidden="true" />
        <Sun className="when-dark" size={20} aria-hidden="true" />
      </button>
    </>
  );

  return (
    <header className="sticky top-3 z-40 mx-auto mt-3 w-full max-w-[79rem] px-3">
      <div className="glass flex h-15 items-center justify-between gap-4 rounded-full pr-3 pl-5 sm:pl-7">
        <Link href={localePath(locale)} className="font-display text-xl font-bold tracking-tight text-title">
          Nailah Afri
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label={ui.mainNav[locale]} className="mr-4 hidden lg:block">
            <ul className="flex gap-7 text-[0.95rem] font-medium">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={localePath(locale, `/#${item.id}`)}
                    aria-current={active === item.id ? "location" : undefined}
                    className="block py-2 decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent aria-[current]:underline"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {controls}
          <button
            type="button"
            aria-label={ui.openMenu[locale]}
            onClick={() => menu.current?.showModal()}
            className="icon-btn lg:hidden"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog ref={menu} className="menu" aria-label={ui.mainNav[locale]}>
        <div className="wrap flex h-16 items-center justify-end">
          <button
            type="button"
            aria-label={ui.closeMenu[locale]}
            onClick={() => menu.current?.close()}
            className="icon-btn -mr-2"
          >
            <X size={26} aria-hidden="true" />
          </button>
        </div>
        <ul className="wrap pt-4">
          {nav.map((item) => (
            <li key={item.id} className="border-b border-line">
              <Link
                href={localePath(locale, `/#${item.id}`)}
                onClick={() => menu.current?.close()}
                className="block py-4 font-display text-3xl font-semibold tracking-tight"
              >
                {item.label[locale]}
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </header>
  );
}
