"use client";

import { useEffect, useState } from "react";

type Labels = {
  apartment: string;
  checkin: string;
  food: string;
  explore: string;
  transport: string;
  essentials: string;
  emergency: string;
  openMenu: string;
  closeMenu: string;
  whatsappHost: string;
  language: string;
};

const LANGS = [
  { code: "en", short: "EN", name: "English" },
  { code: "sq", short: "SQ", name: "Shqip" },
  { code: "de", short: "DE", name: "Deutsch" },
];

function rememberLanguage(code: string) {
  document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; samesite=lax`;
}

function LanguageSwitcher({
  current,
  label,
  pathSuffix = "",
  className = "",
}: {
  current: string;
  label: string;
  pathSuffix?: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center rounded-full border border-white/30 p-1 text-xs font-medium ${className}`}
    >
      {LANGS.map((l) => (
        <a
          key={l.code}
          href={`/${l.code}${pathSuffix}`}
          hrefLang={l.code}
          lang={l.code}
          title={l.name}
          aria-current={l.code === current ? "true" : undefined}
          onClick={() => rememberLanguage(l.code)}
          className={`rounded-full px-2.5 py-1.5 transition ${
            l.code === current
              ? "bg-white text-[#5d171b]"
              : "text-white/80 hover:text-white"
          }`}
        >
          {l.short}
        </a>
      ))}
    </div>
  );
}

export default function SiteHeader({
  lang,
  labels,
  whatsapp,
  showCheckin = true,
  pathSuffix = "",
}: {
  lang: string;
  labels: Labels;
  whatsapp: string;
  showCheckin?: boolean;
  pathSuffix?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#apartment", label: labels.apartment },
    { href: "#checkin", label: labels.checkin },
    { href: "#food", label: labels.food },
    { href: "#explore", label: labels.explore },
    { href: "#transport", label: labels.transport },
    { href: "#shopping", label: labels.essentials },
    { href: "#emergency", label: labels.emergency },
  ].filter((link) => showCheckin || link.href !== "#checkin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-[#2a1012]/95 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-12 lg:px-16">
        <a href="#top" className="min-w-0 text-white" onClick={() => setOpen(false)}>
          <span className="block font-display text-lg font-semibold tracking-[0.18em] sm:text-xl md:text-2xl">
            ROUGE RESIDENCE
          </span>
          <span className="block text-[10px] tracking-[0.38em] text-white/70">
            KORAL TOWER · PRISHTINA
          </span>
        </a>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm text-white/90 xl:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-[#f2cdbd]">
                {link.label}
              </a>
            ))}
          </nav>

          <LanguageSwitcher current={lang} label={labels.language} pathSuffix={pathSuffix} className="hidden sm:flex" />

          <button
            type="button"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white xl:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 px-6 pb-10 pt-4 xl:hidden">
          <div className="mb-4 flex items-center justify-between sm:hidden">
            <span className="text-xs uppercase tracking-[0.3em] text-white/50">{labels.language}</span>
            <LanguageSwitcher current={lang} label={labels.language} pathSuffix={pathSuffix} />
          </div>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-4 font-display text-2xl text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-8 block rounded-full bg-[#8c1018] px-6 py-4 text-center text-sm font-medium text-white"
          >
            {labels.whatsappHost}
          </a>
        </nav>
      )}
    </header>
  );
}
