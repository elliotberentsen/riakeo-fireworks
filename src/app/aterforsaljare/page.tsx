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
      <div className="h-16" />

      {/* Interactive Map */}
      <RetailersMapClient retailers={retailers} />

      {/* Server-Rendered Directory for Accessibility & Local SEO */}
      <section className="py-20 lg:py-28 border-t border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Butiksförteckning · {retailers.length} butiker på {uniqueCities} orter
            </p>
            <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              Alla Riakeo-återförsäljare i Sverige
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border)] bg-[var(--surface-elevated)]">
            {retailers.map((retailer) => (
              <div
                key={`${retailer.name}-${retailer.address}`}
                className="p-5 sm:p-6 border-r border-b border-[var(--border)] space-y-1.5"
              >
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {retailer.kommun}
                </p>
                <h3 className="text-base font-medium text-[var(--ink)]">
                  {retailer.name}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {retailer.address}
                </p>
                <a
                  href={`tel:${retailer.phone}`}
                  className="inline-block pt-1 font-mono-tech text-xs text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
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
