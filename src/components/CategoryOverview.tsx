import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function CategoryOverview() {
  const batterier = products.filter((p) => p.category === "batteri");
  const compounds = products.filter((p) => p.category === "compound");

  const categories = [
    {
      index: "01",
      title: "Batterier",
      href: "/sortiment/batterier",
      count: batterier.length,
      shotRange: `${Math.min(...batterier.map((p) => p.specifications.shots))}–${Math.max(
        ...batterier.map((p) => p.specifications.shots)
      )} skott`,
      priceFrom: Math.min(...batterier.map((p) => p.priceSek)),
      description:
        "Kompakta bombtårtor med tydligt tempo, klara färger och hög effekthöjd med en enda tändning.",
      image: "/images/product-images/pyro-addict-1.png",
      imageAlt: "Riakeo Batteri Pyro Addict 1",
    },
    {
      index: "02",
      title: "Compounds",
      href: "/sortiment/compounds",
      count: compounds.length,
      shotRange: `${Math.min(...compounds.map((p) => p.specifications.shots))}–${Math.max(
        ...compounds.map((p) => p.specifications.shots)
      )} skott`,
      priceFrom: Math.min(...compounds.map((p) => p.priceSek)),
      description:
        "Sammankopplade helhetsshower med lång brinntid, växlande vinklar och kraftfulla finaler.",
      image: "/images/product-images/dragon-wall-1.png",
      imageAlt: "Riakeo Compound Dragon Wall",
    },
  ];

  return (
    <section className="py-20 lg:py-28 border-b border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Kategorier
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              Två format. Samma standard.
            </h2>
          </div>
          <Link
            href="/sortiment"
            className="text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors inline-flex items-center gap-2"
          >
            Visa alla produkter
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group grid grid-cols-1 sm:grid-cols-12 bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors duration-300"
            >
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      {cat.index} / {cat.count} produkter
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono-tech text-[var(--ink-secondary)]">
                  <span>{cat.shotRange}</span>
                  <span>Från {cat.priceFrom.toLocaleString("sv-SE")} kr</span>
                </div>
              </div>

              <div className="sm:col-span-5 relative min-h-[200px] sm:min-h-full bg-[var(--surface)] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 768px) 90vw, 22vw"
                  className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
