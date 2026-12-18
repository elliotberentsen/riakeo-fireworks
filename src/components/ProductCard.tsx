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
      className={`group flex flex-col bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors duration-300 ${className}`}
    >
      {/* Gallery Plinth */}
      <div className="relative aspect-[4/3] bg-[var(--surface)] overflow-hidden">
        <span className="absolute top-3.5 left-3.5 z-10 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
          {product.categoryLabel}
        </span>
        <Image
          src={product.images.main}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-contain p-7 sm:p-9 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Metadata */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[17px] font-medium tracking-[-0.01em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {product.name}
          </h3>
          <span className="font-mono-tech text-[14px] text-[var(--ink)] whitespace-nowrap">
            {product.priceSek.toLocaleString("sv-SE")} kr
          </span>
        </div>

        {/* Technical Spec Row */}
        <div className="pt-4 border-t border-[var(--border)] grid grid-cols-3 gap-2">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Skott
            </p>
            <p className="font-mono-tech text-[13px] text-[var(--ink)] mt-0.5">
              {product.specifications.shots}
            </p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Höjd
            </p>
            <p className="font-mono-tech text-[13px] text-[var(--ink)] mt-0.5">
              {product.specifications.effectHeight} m
            </p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Brinntid
            </p>
            <p className="font-mono-tech text-[13px] text-[var(--ink)] mt-0.5">
              {product.specifications.duration} sek
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
