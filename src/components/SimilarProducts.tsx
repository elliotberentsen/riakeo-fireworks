"use client";

import { useRef } from "react";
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
  const scrollRef = useRef<HTMLDivElement>(null);

  const similarProducts = products.filter(
    (product) => product.category === category && product.slug !== currentSlug
  );

  if (similarProducts.length === 0) {
    return null;
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-20 lg:py-24 border-t border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between mb-10">
          <div className="space-y-2">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Relaterat
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              Liknande produkter
            </h2>
          </div>

          {similarProducts.length > 3 && (
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                className="w-10 h-10 border border-[var(--border)] hover:border-[var(--ink)] transition-colors flex items-center justify-center text-[var(--ink)] cursor-pointer"
                aria-label="Scrolla vänster"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                className="w-10 h-10 border border-[var(--border)] hover:border-[var(--ink)] transition-colors flex items-center justify-center text-[var(--ink)] cursor-pointer"
                aria-label="Scrolla höger"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory"
        >
          {similarProducts.map((product) => (
            <div
              key={product.slug}
              className="flex-shrink-0 w-[280px] sm:w-[310px] snap-start"
            >
              <ProductCard product={product} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
