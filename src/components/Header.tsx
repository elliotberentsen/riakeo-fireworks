"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/sortiment", label: "Alla produkter", exact: true },
  { href: "/sortiment/batterier", label: "Batterier", exact: false },
  { href: "/sortiment/compounds", label: "Compounds", exact: false },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isRetailersActive = isActive("/aterforsaljare", false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] border-b border-[var(--border)] transition-colors ${
          isMenuOpen
            ? "bg-[var(--bg)]"
            : "bg-[var(--bg)]/95 backdrop-blur-md"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 gap-6">
            {/* Official Riakeo Logo */}
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center flex-shrink-0 transition-opacity hover:opacity-85"
              aria-label="Riakeo Fireworks – Startsida"
            >
              <Image
                src="/logo-riakeo.png"
                alt="Riakeo Fireworks"
                width={130}
                height={39}
                priority
                className="h-8 sm:h-9 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2" aria-label="Huvudmeny">
              {navLinks.map((link) => {
                const active = isActive(link.href, link.exact);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-lg text-sm transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--ink)] font-medium"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="w-px h-5 bg-[var(--border)] mx-2" aria-hidden="true" />

              <Link
                href="/aterforsaljare"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isRetailersActive
                    ? "bg-[var(--accent)] text-white"
                    : "bg-[var(--obsidian)] text-[#F5F4F0] hover:bg-[#262624]"
                }`}
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Hitta butik
              </Link>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-sm font-medium text-[var(--ink)] active:bg-[var(--surface)] transition-colors cursor-pointer"
              aria-label={isMenuOpen ? "Stäng meny" : "Öppna meny"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span>{isMenuOpen ? "Stäng" : "Meny"}</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`md:hidden fixed top-16 left-0 right-0 bottom-0 z-[990] bg-[var(--bg)] overflow-y-auto transition-all duration-200 ${
          isMenuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav
          className="min-h-full flex flex-col justify-between px-5 py-6"
          aria-label="Mobilmeny"
        >
          <div className="space-y-6">
            <div className="space-y-1.5">
              <Link
                href="/"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium transition-colors ${
                  pathname === "/"
                    ? "bg-[var(--surface)] text-[var(--ink)]"
                    : "text-[var(--ink)] hover:bg-[var(--surface)]/60"
                }`}
              >
                <span>Startsida</span>
                <svg className="w-4 h-4 text-[var(--ink-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {navLinks.map((link) => {
                const active = isActive(link.href, link.exact);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    tabIndex={isMenuOpen ? 0 : -1}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--ink)]"
                        : "text-[var(--ink)] hover:bg-[var(--surface)]/60"
                    }`}
                  >
                    <span>{link.label}</span>
                    <svg className="w-4 h-4 text-[var(--ink-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                );
              })}
            </div>

            <Link
              href="/aterforsaljare"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2.5 w-full h-12 rounded-lg bg-[var(--obsidian)] text-[#F5F4F0] text-sm font-medium"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Hitta återförsäljare
            </Link>
          </div>

          <div className="pt-6 mt-8 border-t border-[var(--border)] space-y-1.5 text-sm text-[var(--ink-secondary)]">
            <p className="text-xs font-medium text-[var(--ink-muted)]">
              Kontakt
            </p>
            <a
              href="mailto:kundtjanst@festivalfyrverkeri.com"
              tabIndex={isMenuOpen ? 0 : -1}
              className="block text-[var(--ink)] break-all"
            >
              kundtjanst@festivalfyrverkeri.com
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
