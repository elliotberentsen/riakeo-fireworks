import Link from "next/link";
import { products, type ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

interface SimilarProductsProps {
  currentSlug: string;
  category: ProductCategory;
}

export default function SimilarProducts({
  currentSlug,
  category,
}: SimilarProductsProps) {
  const similarProducts = products
    .filter((product) => product.category === category && product.slug !== currentSlug)
    .slice(0, 3);

  if (similarProducts.length === 0) {
    return null;
  }

  const categoryHref =
    category === "compound" ? "/sortiment/compounds" : "/sortiment/batterier";
  const categoryLabel = category === "compound" ? "compounds" : "batterier";

  return (
    <section className="py-16 lg:py-20 border-t border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
            Liknande {categoryLabel}
          </h2>
          <Link
            href={categoryHref}
            className="text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors inline-flex items-center gap-1.5"
          >
            Visa alla {categoryLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {similarProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
