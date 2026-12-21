import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-24 flex items-center">
        <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl space-y-6">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              Fel 404
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
              Sidan kunde inte hittas.
            </h1>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Länken du följde verkar inte längre finnas eller så är adressen
              felstavad. Gå tillbaka till sortimentet eller startsidan.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/sortiment"
                className="inline-flex items-center justify-center h-12 px-6 rounded-lg bg-[var(--obsidian)] text-[#F5F4F0] text-sm font-medium hover:bg-[#262624] transition-colors"
              >
                Till sortimentet
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center h-12 px-6 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border-strong)] text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
              >
                Till startsidan
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
