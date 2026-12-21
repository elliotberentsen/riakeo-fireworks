import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className = "" }: ProductCardProps) {
  return (
    <Link
      href={`/produkt/${product.slug}`}
      className={`group flex flex-col rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:shadow-[0_8px_24px_rgba(18,18,17,0.06)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden ${className}`}
    >
      {/* Product Image */}
      <div className="relative aspect-[4/3] bg-[var(--surface)] overflow-hidden">
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-md bg-[var(--surface-elevated)]/90 backdrop-blur-sm border border-[var(--border)] text-[11px] font-medium text-[var(--ink-secondary)]">
            {product.categoryLabel}
          </span>
          {product.videoUrl && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[var(--obsidian)]/80 text-[#F5F4F0] text-[11px] font-medium">
              <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Video
            </span>
          )}
        </div>

        <Image
          src={product.images.main}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-contain p-7 sm:p-8 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Product Info */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-medium tracking-[-0.01em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
              {product.name}
            </h3>
            <span className="text-base font-semibold tabular-nums text-[var(--ink)] whitespace-nowrap">
              {product.priceSek.toLocaleString("sv-SE")} kr
            </span>
          </div>

          <p className="text-sm text-[var(--ink-secondary)] tabular-nums">
            {product.specifications.shots} skott · {product.specifications.effectHeight} m · {product.specifications.duration} sek
          </p>
        </div>

        <div className="pt-3.5 border-t border-[var(--border)] flex items-center justify-between text-xs font-medium text-[var(--ink-secondary)]">
          <span>Kaliber {product.specifications.caliber} mm</span>
          <span className="inline-flex items-center gap-1 text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            Visa produkt
            <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
