import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCatalog from "@/components/ProductCatalog";
import { ItemListJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { products } from "@/data/products";

export const metadata = {
  title: "Sortiment - Alla Fyrverkerier",
  description:
    "Utforska Riakeos kompletta sortiment av fyrverkerier. Batterier, compounds och mer - högkvalitativa fyrverkerier för nyår, bröllop och evenemang i Sverige.",
  openGraph: {
    title: "Sortiment - Alla Fyrverkerier | Riakeo Fireworks",
    description:
      "Utforska vårt kompletta sortiment av högkvalitativa fyrverkerier. Batterier, compounds och mer.",
  },
  alternates: {
    canonical: "/sortiment",
  },
};

export default function SortimentPage() {
  const breadcrumbItems = [
    { name: "Hem", url: "https://riakeo.se" },
    { name: "Sortiment", url: "https://riakeo.se/sortiment" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <ItemListJsonLd
        name="Riakeo Fyrverkerier - Komplett Sortiment"
        description="Alla fyrverkerier från Riakeo - batterier, compounds och mer"
        products={products}
      />
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <Header />

      <main className="flex-1 pt-28 pb-24 lg:pt-32 lg:pb-32">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          {/* Page Header */}
          <div className="space-y-6">
            <nav
              className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[var(--ink)] transition-colors">
                Hem
              </Link>
              <span className="mx-2.5">/</span>
              <span className="text-[var(--ink)]" aria-current="page">
                Sortiment
              </span>
            </nav>

            <div className="max-w-2xl space-y-4">
              <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
                Sortiment
              </h1>
              <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                Utforska hela Riakeos kollektion av batterier och compounds –
                utvecklade för hög färgklarhet, tydliga sekvenser och kraftfulla
                avslut.
              </p>
            </div>
          </div>

          <ProductCatalog
            products={products}
            showCategoryFilter
            selectId="sortiment-sort"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
