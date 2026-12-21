"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { retailers } from "@/data/retailers";

const FEATURED_SLUGS = ["shaolin-2", "pyro-addict-1", "vanquish"];

export default function Hero() {
  const featuredProducts = FEATURED_SLUGS.map((slug) =>
    products.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = featuredProducts[activeIndex] ?? products[0];

  const maxShots = Math.max(...products.map((p) => p.specifications.shots));
  const uniqueCities = new Set(retailers.map((r) => r.kommun)).size;

  return (
    <section className="pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 border-b border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <p className="text-xs font-medium text-[var(--ink-secondary)]">
                  Riakeo Fireworks Sverige
                </p>
              </div>

              <h1 className="text-[38px] sm:text-[52px] lg:text-[60px] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--ink)] max-w-[15ch]">
                Riakeo – precision på natthimlen.
              </h1>

              <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[48ch]">
                Koreograferade fyrverkeribatterier och compounds med klara
                färger och kraftfulla finaler. Se effektvideor och hitta din
                närmaste återförsäljare i Sverige.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/sortiment"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-lg bg-[var(--obsidian)] text-[#F5F4F0] text-sm font-medium hover:bg-[#262624] transition-colors"
              >
                Se hela sortimentet
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <Link
                href="/aterforsaljare"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-strong)] text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
              >
                Hitta återförsäljare
              </Link>
            </div>

            {/* Key Facts */}
            <div className="pt-6 border-t border-[var(--border)] grid grid-cols-3 gap-6 max-w-md">
              <div>
                <p className="text-2xl font-semibold tabular-nums text-[var(--ink)] leading-none">
                  {products.length}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-1.5">
                  Riakeo-pjäser
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold tabular-nums text-[var(--ink)] leading-none">
                  {maxShots}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-1.5">
                  Max antal skott
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold tabular-nums text-[var(--ink)] leading-none">
                  {uniqueCities}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-1.5">
                  Orter i Sverige
                </p>
              </div>
            </div>
          </div>

          {/* Flagship Product Stage */}
          <div className="lg:col-span-5 flex flex-col rounded-xl overflow-hidden bg-[var(--obsidian)] text-[#F5F4F0] border border-[var(--obsidian)]">
            {/* Named Product Tabs */}
            <div
              className="flex items-center gap-1.5 p-3 border-b border-[var(--obsidian-border)] overflow-x-auto scrollbar-hide"
              role="tablist"
              aria-label="Välj utvald produkt"
            >
              {featuredProducts.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex-1 whitespace-nowrap rounded-lg text-xs font-medium px-3 py-2 transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#F5F4F0] text-[var(--obsidian)]"
                        : "text-[#A39F97] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            {/* Product Image */}
            <Link
              href={`/produkt/${activeProduct.slug}`}
              className="group relative flex items-center justify-center p-8 sm:p-10 min-h-[260px] sm:min-h-[300px]"
            >
              <div className="relative w-full h-[220px] sm:h-[250px]">
                <Image
                  key={activeProduct.slug}
                  src={activeProduct.images.main}
                  alt={`Riakeo ${activeProduct.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </Link>

            {/* Info & CTA Footer */}
            <div className="p-5 sm:p-6 border-t border-[var(--obsidian-border)] space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-[#A39F97]">
                    {activeProduct.categoryLabel}
                  </p>
                  <h2 className="text-xl font-medium text-[#F5F4F0] mt-0.5">
                    {activeProduct.name}
                  </h2>
                </div>
                <p className="text-lg font-semibold tabular-nums text-[#F5F4F0]">
                  {activeProduct.priceSek.toLocaleString("sv-SE")} kr
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 py-3 border-y border-[var(--obsidian-border)] text-sm">
                <div>
                  <p className="text-[11px] text-[#8A867E]">Skott</p>
                  <p className="font-medium tabular-nums text-[#F5F4F0] mt-0.5">
                    {activeProduct.specifications.shots} st
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#8A867E]">Brinntid</p>
                  <p className="font-medium tabular-nums text-[#F5F4F0] mt-0.5">
                    {activeProduct.specifications.duration} sek
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#8A867E]">Kaliber</p>
                  <p className="font-medium tabular-nums text-[#F5F4F0] mt-0.5">
                    {activeProduct.specifications.caliber} mm
                  </p>
                </div>
              </div>

              <Link
                href={`/produkt/${activeProduct.slug}`}
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-sm font-medium text-white transition-colors"
              >
                <span>Se video & specifikationer</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
