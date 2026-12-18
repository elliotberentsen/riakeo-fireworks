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
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 border-b border-[var(--border)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12 lg:py-4">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
                  Riakeo Fireworks Sverige · The New Generation of Fireworks
                </p>
              </div>

              <h1 className="text-[40px] sm:text-[54px] lg:text-[64px] font-medium tracking-[-0.035em] leading-[1.04] text-[var(--ink)] max-w-[14ch]">
                Riakeo – precision på natthimlen.
              </h1>

              <p className="text-[16px] sm:text-[18px] text-[var(--ink-secondary)] leading-[1.65] max-w-[48ch]">
                Riakeo Fireworks erbjuder koreograferade fyrverkeribatterier och
                professionella compounds i Sverige. Utvecklade för hög
                färgklarhet, tydlig rytm och kraftfulla finaler – tillgängliga
                hos utvalda återförsäljare över hela landet.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/sortiment"
                  className="inline-flex items-center justify-center gap-3 h-12 px-7 bg-[var(--obsidian)] text-[#F5F4F0] text-sm font-medium tracking-[0.01em] hover:bg-[#262624] transition-colors"
                >
                  Utforska sortimentet
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
                <Link
                  href="/aterforsaljare"
                  className="inline-flex items-center justify-center h-12 px-7 border border-[var(--border-strong)] text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                >
                  Hitta återförsäljare
                </Link>
              </div>
            </div>

            {/* Functional Data Strip */}
            <div className="pt-8 border-t border-[var(--border)] grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-mono-tech text-2xl sm:text-[26px] text-[var(--ink)] leading-none">
                  {products.length}
                </p>
                <p className="text-xs text-[var(--ink-muted)] mt-2">
                  Riakeo-pjäser
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-2xl sm:text-[26px] text-[var(--ink)] leading-none">
                  {maxShots}
                </p>
                <p className="text-xs text-[var(--ink-muted)] mt-2">
                  Max antal skott
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-2xl sm:text-[26px] text-[var(--ink)] leading-none">
                  {uniqueCities}
                </p>
                <p className="text-xs text-[var(--ink-muted)] mt-2">
                  Orter i Sverige
                </p>
              </div>
            </div>
          </div>

          {/* Flagship Product Stage */}
          <div className="lg:col-span-5 flex flex-col bg-[var(--obsidian)] text-[#F5F4F0]">
            {/* Top Bar: Selector */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--obsidian-border)]">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8A867E]">
                Utvald pjäs
              </span>
              <div className="flex items-center gap-1" role="tablist" aria-label="Välj utvald produkt">
                {featuredProducts.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(idx)}
                      className={`font-mono-tech text-[11px] px-2.5 py-1 transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#F5F4F0] text-[var(--obsidian)]"
                          : "text-[#8A867E] hover:text-[#F5F4F0]"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Image */}
            <Link
              href={`/produkt/${activeProduct.slug}`}
              className="group relative flex-1 min-h-[300px] sm:min-h-[360px] flex items-center justify-center p-8 sm:p-10"
            >
              <div className="relative w-full h-full min-h-[240px] sm:min-h-[290px]">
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

            {/* Technical Footer */}
            <div className="px-6 py-5 border-t border-[var(--obsidian-border)] space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8A867E]">
                    Riakeo · {activeProduct.categoryLabel}
                  </p>
                  <h2 className="text-xl font-medium tracking-tight text-[#F5F4F0] mt-0.5">
                    {activeProduct.name}
                  </h2>
                </div>
                <p className="font-mono-tech text-base text-[#F5F4F0]">
                  {activeProduct.priceSek.toLocaleString("sv-SE")} kr
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[var(--obsidian-border)]">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8A867E]">
                    Skott
                  </p>
                  <p className="font-mono-tech text-sm text-[#F5F4F0] mt-0.5">
                    {activeProduct.specifications.shots}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8A867E]">
                    Brinntid
                  </p>
                  <p className="font-mono-tech text-sm text-[#F5F4F0] mt-0.5">
                    {activeProduct.specifications.duration} sek
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8A867E]">
                    Kaliber
                  </p>
                  <p className="font-mono-tech text-sm text-[#F5F4F0] mt-0.5">
                    {activeProduct.specifications.caliber} mm
                  </p>
                </div>
              </div>

              <Link
                href={`/produkt/${activeProduct.slug}`}
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#D4D1CA] hover:text-white transition-colors pt-1"
              >
                Visa specifikationer
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
