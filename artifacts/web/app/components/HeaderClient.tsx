"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Brand } from "../../lib/brand";
import { PHONE_CALL_LABEL, PHONE_DISPLAY, PHONE_TEL } from "../../lib/contact";

const PORTAL_URL =
  process.env.NEXT_PUBLIC_PORTAL_URL ?? "https://portal.reviverepairco.com";

const navLinks = [
  { href: "/about", label: "About", external: false },
  { href: "/services", label: "Services", external: false },
  { href: "/blog", label: "Blog", external: false },
  { href: "/contact", label: "Contact", external: false },
  { href: PORTAL_URL, label: "Client Login", external: true },
];

type HeaderClientProps = {
  brand: Brand;
  logoSrc: string;
  logoAlt: string;
  brandName: string;
};

export default function HeaderClient({
  brand,
  logoSrc,
  logoAlt,
  brandName,
}: HeaderClientProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const linkColor = isScrolled
    ? "text-[var(--color-primary)] hover:text-[var(--color-amber)]"
    : "text-white hover:text-[var(--color-amber)]";

  return (
    <header
      data-brand={brand}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 shadow-[0_15px_40px_rgba(15,23,42,0.08)] backdrop-blur-md"
          : "bg-[var(--color-primary)]/75 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${brandName} — home`}
          className="flex items-center"
        >
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={480}
            height={340}
            priority
            className={`h-28 w-auto transition sm:h-32 lg:h-36 ${
              isScrolled ? "" : "brightness-0 invert"
            }`}
          />
          <span className="sr-only">{brandName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) =>
              link.external ? (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-base font-semibold transition ${linkColor}`}
                  >
                    {link.label}
                  </a>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-base font-semibold transition ${linkColor}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_TEL}
            aria-label={PHONE_CALL_LABEL}
            className={`inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 text-sm font-semibold transition sm:hidden ${
              isScrolled
                ? "bg-[var(--color-amber)] text-[var(--color-primary)] hover:bg-[#ebb13a]"
                : "border border-white/30 bg-white/10 text-white hover:border-white/60 hover:bg-white/20"
            }`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="hidden whitespace-nowrap min-[360px]:inline">
              Call
            </span>
          </a>
          <a
            href={PHONE_TEL}
            className={`hidden text-sm font-semibold sm:inline-flex ${
              isScrolled ? "text-[var(--color-primary)]" : "text-white"
            }`}
          >
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/contact"
            className="hidden items-center justify-center rounded-full bg-[var(--color-amber)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[#ebb13a] sm:inline-flex sm:px-5"
          >
            {brand === "repair-co" ? "Free Estimate" : "Free Inspection"}
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition lg:hidden ${
              isScrolled
                ? "border-[var(--color-primary)]/15 bg-white text-[var(--color-primary)]"
                : "border-white/30 bg-white/10 text-white"
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-black/5 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col divide-y divide-black/5">
              {navLinks.map((link) =>
                link.external ? (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 text-base font-semibold text-[var(--color-primary)] hover:text-[var(--color-amber)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 text-base font-semibold text-[var(--color-primary)] hover:text-[var(--color-amber)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={PHONE_TEL}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-[var(--color-primary)]/15 px-4 py-3 text-sm font-semibold text-[var(--color-primary)]"
              >
                Call {PHONE_DISPLAY}
              </a>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-amber)] px-4 py-3 text-sm font-semibold text-[var(--color-primary)]"
              >
                {brand === "repair-co" ? "Free Estimate" : "Free Inspection"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
