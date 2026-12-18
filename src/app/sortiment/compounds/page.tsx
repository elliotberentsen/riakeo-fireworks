import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCatalog from "@/components/ProductCatalog";
import { ItemListJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { products } from "@/data/products";

export const metadata = {
  title: "Compounds - Professionella Fyrverkerier",
  description:
    "Köp compounds från Riakeo - professionella fyrverkeripjäser med upp till 208 skott och 85 sekunders brinntid. Maximal effekt för stora evenemang.",
  openGraph: {
    title: "Compounds - Professionella Fyrverkerier | Riakeo Fireworks",
    description:
      "Professionella compounds med upp till 208 skott för en imponerande fyrverkerishow.",
  },
  alternates: {
    canonical: "/sortiment/compounds",
  },
};

export default function CompoundsPage() {
  const compounds = products.filter(
    (product) =>
      product.category === "compound" ||
      product.subcategoryLabel?.toLowerCase() === "compounds"
  );

  const breadcrumbItems = [
    { name: "Hem", url: "https://riakeo.se" },
    { name: "Sortiment", url: "https://riakeo.se/sortiment" },
    { name: "Compounds", url: "https://riakeo.se/sortiment/compounds" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <ItemListJsonLd
        name="Compounds från Riakeo"
        description="Professionella compounds för en imponerande fyrverkerishow"
        products={compounds}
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
                Compounds
              </span>
            </nav>

            <div className="max-w-2xl space-y-4">
              <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
                Compounds
              </h1>
              <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                Exklusiva, sammankopplade fyrverkeripjäser för dig som vill ha en
                komplett och långvarig show. Maximal volym, varierade vinklar och
                kraftfulla finaler – med en enda tändning.
              </p>
            </div>
          </div>

          <ProductCatalog products={compounds} selectId="compounds-sort" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
