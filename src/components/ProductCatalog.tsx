"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type SortOption =
  | "popular"
  | "price-asc"
  | "price-desc"
  | "shots-desc"
  | "duration-desc"
  | "name-asc";

interface ProductCatalogProps {
  products: Product[];
  showCategoryFilter?: boolean;
  selectId?: string;
}

export default function ProductCatalog({
  products,
  showCategoryFilter = false,
  selectId = "catalog-sort",
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProductCategory>("all");
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  const counts = useMemo(() => {
    const batteri = products.filter((p) => p.category === "batteri").length;
    const compound = products.filter((p) => p.category === "compound").length;
    return { all: products.length, batteri, compound };
  }, [products]);

  const filteredAndSorted = useMemo(() => {
    const filtered =
      selectedCategory === "all"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    const list = [...filtered];
    switch (sortBy) {
      case "price-asc":
        return list.sort((a, b) => a.priceSek - b.priceSek);
      case "price-desc":
        return list.sort((a, b) => b.priceSek - a.priceSek);
      case "shots-desc":
        return list.sort((a, b) => b.specifications.shots - a.specifications.shots);
      case "duration-desc":
        return list.sort((a, b) => b.specifications.duration - a.specifications.duration);
      case "name-asc":
        return list.sort((a, b) => a.name.localeCompare(b.name, "sv"));
      case "popular":
      default:
        return list;
    }
  }, [products, selectedCategory, sortBy]);

  return (
    <div className="space-y-10">
      {/* Filter & Sort Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-[var(--border)] py-4">
        <div className="flex flex-wrap items-center gap-6">
          {showCategoryFilter ? (
            <div className="flex items-center gap-6" role="tablist" aria-label="Filtrera kategori">
              {[
                { key: "all" as const, label: "Alla", count: counts.all },
                { key: "batteri" as const, label: "Batterier", count: counts.batteri },
                { key: "compound" as const, label: "Compounds", count: counts.compound },
              ].map((tab) => {
                const active = selectedCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab.key)}
                    className={`pb-1 border-b-[1.5px] text-sm transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--ink)] text-[var(--ink)] font-medium"
                        : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {tab.label}
                    <span className="font-mono-tech text-[11px] ml-1.5 opacity-70">
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {filteredAndSorted.length} produkter
            </p>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          {showCategoryFilter && (
            <span className="sm:hidden font-mono-tech text-xs text-[var(--ink-muted)]">
              {filteredAndSorted.length} produkter
            </span>
          )}
          <div className="flex items-center gap-3">
            <label
              htmlFor={selectId}
              className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            >
              Sortera
            </label>
            <select
              id={selectId}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-9 bg-transparent border border-[var(--border)] hover:border-[var(--border-strong)] px-3 pr-8 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--ink)] cursor-pointer transition-colors"
            >
              <option value="popular">Utvalda</option>
              <option value="price-asc">Pris: Lågt till högt</option>
              <option value="price-desc">Pris: Högt till lågt</option>
              <option value="shots-desc">Flest skott</option>
              <option value="duration-desc">Längst brinntid</option>
              <option value="name-asc">Namn: A–Ö</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredAndSorted.length === 0 ? (
        <p className="py-12 text-[var(--ink-secondary)]">
          Inga produkter hittades i denna kategori.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredAndSorted.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
