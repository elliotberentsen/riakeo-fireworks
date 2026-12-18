import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCatalog from "@/components/ProductCatalog";
import { ItemListJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { products } from "@/data/products";

export const metadata = {
  title: "Batterier - Bombtårtor",
  description:
    "Köp bombtårtor från Riakeo. Kraftfulla batterier med upp till 61 skott för en spektakulär fyrverkerishow. Perfekt för nyår och evenemang.",
  openGraph: {
    title: "Batterier - Fyrverkeribatterier | Riakeo Fireworks",
    description:
      "Kraftfulla fyrverkeribatterier med upp till 61 skott för en spektakulär show.",
  },
  alternates: {
    canonical: "/sortiment/batterier",
  },
};

export default function BatterierPage() {
  const batterier = products.filter(
    (product) =>
      product.category === "batteri" ||
      product.subcategoryLabel?.toLowerCase() === "batterier"
  );

  const breadcrumbItems = [
    { name: "Hem", url: "https://riakeo.se" },
    { name: "Sortiment", url: "https://riakeo.se/sortiment" },
    { name: "Batterier", url: "https://riakeo.se/sortiment/batterier" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <ItemListJsonLd
        name="Fyrverkeribatterier från Riakeo"
        description="Kraftfulla fyrverkeribatterier för en spektakulär show"
        products={batterier}
      />
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <Header />

      <main className="flex-1 pt-28 pb-24 lg:pt-32 lg:pb-32">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="space-y-6">
            <nav
              className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[var(--ink)] transition-colors">
                Hem
              </Link>
              <span className="mx-2.5">/</span>
              <Link
                href="/sortiment"
                className="hover:text-[var(--ink)] transition-colors"
              >
                Sortiment
              </Link>
              <span className="mx-2.5">/</span>
              <span className="text-[var(--ink)]" aria-current="page">
                Batterier
              </span>
            </nav>

            <div className="max-w-2xl space-y-4">
              <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
                Batterier
              </h1>
              <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                Riakeos bombtårtor är utformade för att leverera en kraftfull och
                välkomponerad fyrverkerishow med en enda tändning. Varje batteri
                skjuter upp en synkroniserad sekvens av skott och färger.
              </p>
            </div>
          </div>

          <ProductCatalog products={batterier} selectId="batterier-sort" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
