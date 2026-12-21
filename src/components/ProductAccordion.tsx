"use client";

import { useState } from "react";

interface ProductAccordionProps {
  produktfordelar: string[];
  description: string;
}

export default function ProductAccordion({
  produktfordelar,
  description,
}: ProductAccordionProps) {
  const [openSection, setOpenSection] = useState<
    "description" | "benefits" | "safety" | null
  >("description");

  const sections = [
    {
      id: "description" as const,
      title: "Beskrivning",
      content: (
        <div className="space-y-4">
          {description.split("\n\n").map((paragraph, index) => (
            <p
              key={index}
              className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.7]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      ),
    },
    {
      id: "benefits" as const,
      title: "Egenskaper",
      content: (
        <ul className="flex flex-wrap gap-2">
          {produktfordelar.map((fordel) => (
            <li
              key={fordel}
              className="px-3.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-medium text-[var(--ink)]"
            >
              {fordel}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "safety" as const,
      title: "Säkerhet & hantering",
      content: (
        <ul className="space-y-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
          <li>Placera pjäsen stadigt på ett plant, hårt och icke-brännbart underlag.</li>
          <li>Följ alltid säkerhetsavstånd och bruksanvisning tryckt på produkten.</li>
          <li>18-årsgräns gäller för inköp och användning i Sverige.</li>
        </ul>
      ),
    },
  ];

  return (
    <div className="border-t border-[var(--border)]">
      {sections.map((section) => {
        const isOpen = openSection === section.id;
        return (
          <div key={section.id} className="border-b border-[var(--border)]">
            <button
              type="button"
              onClick={() => setOpenSection(isOpen ? null : section.id)}
              className="w-full py-5 flex items-center justify-between text-left cursor-pointer group"
              aria-expanded={isOpen}
            >
              <span className="text-[15px] font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                {section.title}
              </span>
              <span className="font-mono-tech text-base text-[var(--ink-muted)] leading-none">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && <div className="pb-6">{section.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
