import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function CategoryOverview() {
  const batterier = products.filter((p) => p.category === "batteri");
  const compounds = products.filter((p) => p.category === "compound");

  const categories = [
    {
      title: "Batterier",
      subtitle: `${batterier.length} produkter`,
      cta: `Visa alla ${batterier.length} batterier`,
      href: "/sortiment/batterier",
      shotRange: `${Math.min(...batterier.map((p) => p.specifications.shots))}–${Math.max(
        ...batterier.map((p) => p.specifications.shots)
      )} skott`,
      priceFrom: Math.min(...batterier.map((p) => p.priceSek)),
      description:
        "Kompakta bombtårtor med tydligt tempo, klara färger och hög effekthöjd på en enda tändning.",
      image: "/images/product-images/pyro-addict-1.png",
      imageAlt: "Riakeo Batteri Pyro Addict 1",
    },
    {
      title: "Compounds",
      subtitle: `${compounds.length} produkter`,
      cta: `Visa alla ${compounds.length} compounds`,
      href: "/sortiment/compounds",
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
    <section className="py-16 lg:py-20 border-b border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Välj kategori
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Jämför våra två produktformat – från kompakta batterier till stora helhetsshower.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group grid grid-cols-1 sm:grid-cols-12 rounded-xl overflow-hidden bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:shadow-[0_8px_24px_rgba(18,18,17,0.06)] transition-all duration-300"
            >
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
                    <span className="font-medium text-[var(--ink)]">{cat.subtitle}</span>
                    <span>·</span>
                    <span className="tabular-nums">{cat.shotRange}</span>
                    <span>·</span>
                    <span className="tabular-nums">
                      Från {cat.priceFrom.toLocaleString("sv-SE")} kr
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {cat.cta}
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </span>
              </div>

              <div className="sm:col-span-5 relative min-h-[190px] sm:min-h-full bg-[var(--surface)] overflow-hidden">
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
