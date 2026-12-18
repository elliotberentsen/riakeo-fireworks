"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { products, type ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<"all" | ProductCategory>("all");

  const visibleProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.category === filter);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 360;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-20 lg:py-28 border-b border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Sortiment
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              Utforska kollektionen
            </h2>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-8">
            {/* Minimal Category Filter */}
            <div className="flex items-center gap-5" role="tablist" aria-label="Filtrera sortiment">
              {[
                { key: "all" as const, label: "Alla" },
                { key: "batteri" as const, label: "Batterier" },
                { key: "compound" as const, label: "Compounds" },
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(tab.key);
                      scrollRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                    }}
                    className={`text-sm pb-1 border-b transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--ink)] text-[var(--ink)] font-medium"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Desktop Arrows */}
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
          </div>
        </div>

        {/* Horizontal Gallery Rail */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory"
        >
          {visibleProducts.map((product) => (
            <div
              key={product.slug}
              className="flex-shrink-0 w-[280px] sm:w-[320px] snap-start"
            >
              <ProductCard product={product} className="h-full" />
            </div>
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-10 flex items-center justify-between pt-6 border-t border-[var(--border)]">
          <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
            Visar {visibleProducts.length} av {products.length} pjäser
          </p>
          <Link
            href="/sortiment"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            Se hela sortimentet
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
