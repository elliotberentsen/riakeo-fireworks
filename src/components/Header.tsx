"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/sortiment", label: "Sortiment", exact: true },
  { href: "/sortiment/batterier", label: "Batterier", exact: false },
  { href: "/sortiment/compounds", label: "Compounds", exact: false },
  { href: "/aterforsaljare", label: "Återförsäljare", exact: false },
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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[1000] border-b border-[var(--border)] transition-colors ${
          isMenuOpen
            ? "bg-[var(--bg)]"
            : "bg-[var(--bg)]/92 backdrop-blur-md"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Official Riakeo Logo */}
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center transition-opacity hover:opacity-85"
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
            <nav className="hidden md:flex items-center gap-10" aria-label="Huvudmeny">
              {navLinks.map((link) => {
                const active = isActive(link.href, link.exact);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative py-1 text-[14px] tracking-[0.01em] transition-colors ${
                      active
                        ? "text-[var(--ink)] font-medium"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute -bottom-[21px] left-0 right-0 h-[1.5px] bg-[var(--ink)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden -mr-2 p-2.5 text-[var(--ink)] transition-opacity hover:opacity-70 cursor-pointer"
              aria-label={isMenuOpen ? "Stäng meny" : "Öppna meny"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 7h16M4 17h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation — sibling of <header> so backdrop-filter never traps fixed positioning */}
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
          className="min-h-full flex flex-col justify-between px-6 py-8"
          aria-label="Mobilmeny"
        >
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {navLinks.map((link, index) => {
              const active = isActive(link.href, link.exact);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between py-5 text-xl font-medium tracking-tight text-[var(--ink)] active:opacity-60"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                      0{index + 1}
                    </span>
                    <span className={active ? "text-[var(--accent)]" : ""}>
                      {link.label}
                    </span>
                  </span>
                  <svg
                    className="w-4 h-4 text-[var(--ink-muted)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              );
            })}
          </div>

          <div className="pt-8 mt-8 border-t border-[var(--border)] space-y-2 text-sm text-[var(--ink-secondary)]">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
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
