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
    <section className="py-20 lg:py-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[var(--obsidian)] text-[#F5F4F0] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#8A867E]">
              Återförsäljare
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] leading-[1.08] max-w-[16ch]">
              Hitta din närmaste butik i Sverige.
            </h2>
            <p className="text-sm sm:text-base text-[#A39F97] leading-relaxed max-w-[48ch]">
              Riakeos sortiment säljs via {retailers.length} auktoriserade
              återförsäljare på {uniqueCities} orter – från Lund i söder till
              Boden i norr.
            </p>
            <div className="pt-2">
              <Link
                href="/aterforsaljare"
                className="inline-flex items-center gap-3 h-12 px-7 bg-[#F5F4F0] text-[var(--obsidian)] text-sm font-medium hover:bg-white transition-colors"
              >
                Se karta och butiker
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right: Quiet Typographic City Directory */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[var(--obsidian-border)] pt-8 lg:pt-0 lg:pl-12 space-y-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8A867E]">
              Utvalda orter
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-y-2.5 gap-x-6 text-sm text-[#D4D1CA]">
              {FEATURED_CITIES.map((city) => (
                <span key={city} className="truncate">
                  {city}
                </span>
              ))}
            </div>
            <p className="font-mono-tech text-[11px] text-[#8A867E] pt-2">
              + {Math.max(0, uniqueCities - FEATURED_CITIES.length)} ytterligare orter
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
