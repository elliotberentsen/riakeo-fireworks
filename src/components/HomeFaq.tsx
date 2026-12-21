"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function HomeFaq({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] bg-[var(--surface-elevated)] rounded-xl overflow-hidden border">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-[var(--surface)]/50 transition-colors cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="text-[15px] sm:text-base font-medium text-[var(--ink)]">
                {faq.question}
              </span>
              <span
                className={`flex-shrink-0 w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center text-sm text-[var(--ink-secondary)] transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
