import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RetailersMapClient from "@/components/RetailersMapClient";
import { BreadcrumbJsonLd, LocalBusinessJsonLd } from "@/components/JsonLd";
import { retailers } from "@/data/retailers";

export const metadata = {
  title: "Hitta Återförsäljare",
  description:
    "Hitta din närmaste Riakeo-återförsäljare i Sverige. Vi har butiker över hela landet som säljer våra högkvalitativa fyrverkerier.",
  openGraph: {
    title: "Hitta Återförsäljare | Riakeo Fireworks",
    description:
      "Hitta din närmaste återförsäljare av Riakeo fyrverkerier i Sverige.",
  },
  alternates: {
    canonical: "/aterforsaljare",
  },
};

export default function AterforsaljarePage() {
  const uniqueCities = new Set(retailers.map((r) => r.kommun)).size;
  const breadcrumbItems = [
    { name: "Riakeo", url: "https://riakeo.se" },
    { name: "Återförsäljare", url: "https://riakeo.se/aterforsaljare" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <LocalBusinessJsonLd retailers={retailers} />
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <Header />

      {/* Compact Orientation Header */}
      <div className="pt-20 pb-5 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Hitta Riakeo-återförsäljare
            </h1>
            <p className="text-sm text-[var(--ink-secondary)]">
              {retailers.length} auktoriserade butiker på {uniqueCities} orter i Sverige – sök på kartan eller bläddra i listan.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#butikslista"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-strong)] text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
            >
              Visa som lista
              <span aria-hidden="true">↓</span>
            </a>
            <Link
              href="/sortiment"
              className="inline-flex items-center h-10 px-4 rounded-lg text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              Se sortiment →
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <RetailersMapClient retailers={retailers} />

      {/* Server-Rendered Directory for Accessibility & Local SEO */}
      <section
        id="butikslista"
        className="scroll-mt-20 py-16 lg:py-24 border-t border-[var(--border)] bg-[var(--bg)]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Alla återförsäljare i alfabetisk ordning
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Samtliga {retailers.length} butiker på {uniqueCities} orter som säljer Riakeo Fireworks i Sverige.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {retailers.map((retailer) => (
              <div
                key={`${retailer.name}-${retailer.address}`}
                className="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] space-y-1.5"
              >
                <p className="text-xs font-medium text-[var(--ink-muted)]">
                  {retailer.kommun}
                </p>
                <h3 className="text-base font-semibold text-[var(--ink)]">
                  {retailer.name}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {retailer.address}
                </p>
                <a
                  href={`tel:${retailer.phone}`}
                  className="inline-block pt-1 text-sm font-medium tabular-nums text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  {retailer.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
