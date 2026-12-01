"use client";

import { ReactNode, useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import LanguageSwitcher from "./LanguageSwitcher";

type NavigationItem = {
  title: string;
  id: string;
};

type SiteHeaderProps = {
  logo: ReactNode;
  nav: NavigationItem[];
  cta?: { title: string; url: string };
  // Prepended to "#id" nav links, e.g. "/hr" so links work from other pages
  navHrefPrefix?: string;
  locale: string;
  openLabel: string;
  closeLabel: string;
  // overlay: transparent over a dark hero until scrolled (overlayDark: turns dark instead of white); light: over a light hero; dark: always dark
  variant?: "overlay" | "overlayDark" | "light" | "dark";
  // Template font variables, so the mobile menu (rendered in a portal) gets them too
  fontClassName?: string;
  ctaClassName?: string;
};

// Shared header for the category templates (height h-20)
export default function SiteHeader({
  logo,
  nav,
  cta,
  navHrefPrefix = "",
  locale,
  openLabel,
  closeLabel,
  variant = "overlay",
  fontClassName = "",
  ctaClassName = "rounded-full",
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClass =
    variant === "dark"
      ? scrolled
        ? "bg-neutral-950/90 text-white shadow-lg shadow-black/20 backdrop-blur-xl"
        : "bg-neutral-950 text-white"
      : variant === "overlayDark"
        ? scrolled
          ? "bg-neutral-950/85 text-white shadow-lg shadow-black/30 backdrop-blur-xl"
          : "bg-transparent text-white"
      : scrolled
        ? "bg-white/90 text-neutral-900 shadow-[0_1px_0_0_rgb(0_0_0/0.06)] backdrop-blur-xl"
        : variant === "light"
          ? "bg-transparent text-neutral-900"
          : "bg-transparent text-white";

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${headerClass} ${fontClassName}`}>
      <nav className="mx-auto flex h-20 max-w-[1920px] items-center justify-between gap-6 px-6 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">{logo}</div>
        <div className="hidden lg:flex lg:gap-x-8">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`${navHrefPrefix}#${item.id}`}
              className="relative text-sm font-medium opacity-80 transition after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-brand after:transition-all hover:opacity-100 hover:after:w-full"
            >
              {item.title}
            </a>
          ))}
        </div>
        <div className="flex flex-1 items-center justify-end gap-x-4">
          <div className="hidden lg:block">
            <LanguageSwitcher locale={locale} />
          </div>
          {cta && (
            <a
              href={cta.url}
              className={`hidden bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:inline-block ${ctaClassName}`}
            >
              {cta.title}
            </a>
          )}
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-full p-2.5 transition hover:bg-black/10 lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">{openLabel}</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-50 bg-neutral-950/30 backdrop-blur-sm" />
        <Dialog.Panel
          className={`fixed inset-y-0 right-0 z-50 flex w-full flex-col overflow-y-auto bg-white px-6 text-neutral-900 sm:max-w-sm ${fontClassName}`}
        >
          <div className="flex h-20 items-center justify-between">
            {logo}
            <button
              type="button"
              className="-m-2.5 rounded-full p-2.5 transition hover:bg-neutral-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">{closeLabel}</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 space-y-1">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`${navHrefPrefix}#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="-mx-3 block rounded-2xl px-4 py-3 text-lg font-semibold transition hover:bg-neutral-50 hover:text-brand"
              >
                {item.title}
              </a>
            ))}
          </div>
          {cta && (
            <a
              href={cta.url}
              onClick={() => setMobileMenuOpen(false)}
              className={`mt-6 bg-brand px-5 py-3 text-center text-sm font-semibold text-on-brand ${ctaClassName}`}
            >
              {cta.title}
            </a>
          )}
          <div className="mt-6 border-t border-neutral-900/10 py-6">
            <LanguageSwitcher locale={locale} />
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}
