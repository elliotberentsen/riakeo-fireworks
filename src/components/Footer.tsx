import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--obsidian)] text-[#F5F4F0] border-t border-[var(--obsidian-border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Main Grid */}
        <div className="py-16 lg:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-5 max-w-sm">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-85"
              aria-label="Riakeo Fireworks – Startsida"
            >
              <Image
                src="/logo-riakeo.png"
                alt="Riakeo Fireworks"
                width={150}
                height={45}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-[#A39F97] leading-relaxed">
              Officiell sida för Riakeo Fireworks i Sverige. Koreograferade
              batterier och compounds med hög precision, färgklarhet och
              säkerhet hos utvalda återförsäljare.
            </p>
          </div>

          {/* Sortiment */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8A867E]">
              Sortiment
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/sortiment"
                  className="text-[#D4D1CA] hover:text-white transition-colors"
                >
                  Alla produkter
                </Link>
              </li>
              <li>
                <Link
                  href="/sortiment/batterier"
                  className="text-[#D4D1CA] hover:text-white transition-colors"
                >
                  Batterier
                </Link>
              </li>
              <li>
                <Link
                  href="/sortiment/compounds"
                  className="text-[#D4D1CA] hover:text-white transition-colors"
                >
                  Compounds
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8A867E]">
              Information
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#D4D1CA] hover:text-white transition-colors"
                >
                  Riakeo Sverige
                </Link>
              </li>
              <li>
                <Link
                  href="/aterforsaljare"
                  className="text-[#D4D1CA] hover:text-white transition-colors"
                >
                  Återförsäljare
                </Link>
              </li>
              <li>
                <Link
                  href="/integritetspolicy"
                  className="text-[#D4D1CA] hover:text-white transition-colors"
                >
                  Integritetspolicy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8A867E]">
              Kontakt
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:kundtjanst@festivalfyrverkeri.com"
                  className="text-[#D4D1CA] hover:text-white transition-colors break-all"
                >
                  kundtjanst@festivalfyrverkeri.com
                </a>
              </li>
              <li className="text-[#8A867E] text-xs leading-relaxed pt-1">
                18-årsgräns gäller för inköp och användning av fyrverkerier i Sverige.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[var(--obsidian-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8A867E]">
          <p className="font-mono-tech">
            © {currentYear} Riakeo Fireworks Sverige
          </p>
          <Link
            href="/integritetspolicy"
            className="hover:text-[#D4D1CA] transition-colors"
          >
            Integritetspolicy
          </Link>
        </div>
      </div>
    </footer>
  );
}
