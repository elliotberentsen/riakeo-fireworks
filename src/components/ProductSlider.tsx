"use client";

import { useState } from "react";
import Link from "next/link";
import { products, type ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductSlider() {
  const [filter, setFilter] = useState<"all" | ProductCategory>("all");

  const batteriCount = products.filter((p) => p.category === "batteri").length;
  const compoundCount = products.filter((p) => p.category === "compound").length;

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.category === filter);

  const displayedProducts =
    filter === "all" ? filteredProducts.slice(0, 6) : filteredProducts;

  return (
    <section className="py-16 lg:py-24 border-b border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Pill Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Vårt sortiment
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Klicka på en produkt för att se effektvideo och fullständiga specifikationer.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filtrera sortiment"
          >
            {[
              { key: "all" as const, label: "Utvalda", count: products.length },
              { key: "batteri" as const, label: "Batterier", count: batteriCount },
              { key: "compound" as const, label: "Compounds", count: compoundCount },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--obsidian)] text-[#F5F4F0]"
                      : "bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`ml-1.5 text-xs tabular-nums ${
                      active ? "text-[#A39F97]" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Responsive Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href={
              filter === "batteri"
                ? "/sortiment/batterier"
                : filter === "compound"
                ? "/sortiment/compounds"
                : "/sortiment"
            }
            className="inline-flex items-center gap-2.5 h-12 px-7 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-strong)] text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--surface)] transition-colors"
          >
            {filter === "all"
              ? `Visa alla ${products.length} produkter & sortera`
              : filter === "batteri"
              ? `Gå till Batterier (${batteriCount})`
              : `Gå till Compounds (${compoundCount})`}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
