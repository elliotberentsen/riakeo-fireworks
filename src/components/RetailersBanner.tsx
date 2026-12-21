import Link from "next/link";
import { retailers } from "@/data/retailers";

const FEATURED_CITIES = [
  "Stockholm",
  "Göteborg",
  "Uppsala",
  "Lund",
  "Linköping",
  "Jönköping",
  "Örebro",
  "Umeå",
  "Luleå",
  "Växjö",
  "Kalmar",
  "Borås",
];

export default function RetailersBanner() {
  const uniqueCities = new Set(retailers.map((r) => r.kommun)).size;

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="rounded-xl bg-[var(--obsidian)] text-[#F5F4F0] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#A39F97]">
              Återförsäljare i hela Sverige
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1] max-w-[18ch]">
              Hitta din närmaste Riakeo-butik.
            </h2>
            <p className="text-sm sm:text-base text-[#A39F97] leading-relaxed max-w-[48ch]">
              Riakeos sortiment säljs över disk hos {retailers.length} auktoriserade
              återförsäljare på {uniqueCities} orter – från Lund i söder till
              Boden i norr.
            </p>
            <div className="pt-2">
              <Link
                href="/aterforsaljare"
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-lg bg-[#F5F4F0] text-[var(--obsidian)] text-sm font-medium hover:bg-white transition-colors"
              >
                Öppna karta och butikslista
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: City Overview */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[var(--obsidian-border)] pt-7 lg:pt-0 lg:pl-10 space-y-4">
            <p className="text-xs font-medium text-[#A39F97]">
              Exempel på orter med återförsäljare
            </p>
            <div className="flex flex-wrap gap-2">
              {FEATURED_CITIES.map((city) => (
                <span
                  key={city}
                  className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-xs text-[#E5E2DC]"
                >
                  {city}
                </span>
              ))}
              <span className="px-3 py-1.5 rounded-md text-xs text-[#A39F97]">
                + {Math.max(0, uniqueCities - FEATURED_CITIES.length)} till
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
