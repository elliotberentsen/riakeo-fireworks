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
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  const counts = useMemo(() => {
    const batteri = products.filter((p) => p.category === "batteri").length;
    const compound = products.filter((p) => p.category === "compound").length;
    return { all: products.length, batteri, compound };
  }, [products]);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.produktfordelar.some((f) => f.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });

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
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
        {/* Category Pills or Count */}
        <div>
          {showCategoryFilter ? (
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filtrera kategori"
            >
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
          ) : (
            <p className="text-sm font-medium text-[var(--ink-secondary)] tabular-nums">
              {filteredAndSorted.length} produkter
            </p>
          )}
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:w-56">
            <svg
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
              />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Sök produkt..."
              aria-label="Sök produkt"
              className="w-full h-10 pl-9 pr-3 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--ink)] transition-colors"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor={selectId}
              className="text-sm text-[var(--ink-secondary)] whitespace-nowrap"
            >
              Sortera:
            </label>
            <select
              id={selectId}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="flex-1 sm:flex-none h-10 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-strong)] px-3 pr-8 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--ink)] cursor-pointer transition-colors"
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
        <div className="py-16 text-center space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)]">
          <p className="text-[var(--ink-secondary)]">
            Inga produkter matchade din sökning.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="inline-flex items-center px-4 py-2 rounded-lg border border-[var(--border-strong)] text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
          >
            Återställ filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSorted.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
