"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#apartment", label: "Apartment" },
  { href: "#checkin", label: "Check-In" },
  { href: "#food", label: "Food" },
  { href: "#explore", label: "Explore" },
  { href: "#transport", label: "Transport" },
  { href: "#shopping", label: "Essentials" },
  { href: "#emergency", label: "Emergency" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
        solid
          ? "bg-[#2a1012]/95 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12 lg:px-16">
        <a href="#top" className="text-white" onClick={() => setOpen(false)}>
          <span className="block font-display text-xl font-semibold tracking-[0.2em] md:text-2xl">
            ROUGE RESIDENCE
          </span>
          <span className="block text-[10px] tracking-[0.38em] text-white/70">
            KORAL TOWER · PRISHTINA
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-white/90 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-[#f2cdbd]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white lg:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 px-6 pb-10 pt-4 lg:hidden">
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
            href="https://wa.me/38345397952"
            target="_blank"
            rel="noreferrer"
            className="mt-8 block rounded-full bg-[#8c1018] px-6 py-4 text-center text-sm font-medium text-white"
          >
            WhatsApp Your Host
          </a>
        </nav>
      )}
    </header>
  );
}
