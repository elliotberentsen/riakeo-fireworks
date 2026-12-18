import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Integritetspolicy",
  description:
    "Läs om hur Riakeo Fireworks hanterar din integritet och personuppgifter.",
  alternates: {
    canonical: "/integritetspolicy",
  },
};

const SECTIONS = [
  {
    title: "Sammanfattning",
    body: "Riakeo Fireworks värnar om din integritet. Vår webbplats samlar inte in, lagrar eller delar personuppgifter. Vi använder inga cookies, spårning eller marknadsföringsverktyg.",
  },
  {
    title: "Ingen datainsamling",
    body: "Vi samlar inte in någon personlig information när du besöker vår webbplats. Du kan surfa på våra sidor helt anonymt.",
  },
  {
    title: "Cookies",
    body: "Vår webbplats använder inga cookies – varken förstaparts- eller tredjepartscookies. Vi använder inte Google Analytics, Facebook Pixel eller andra spårningsverktyg.",
  },
  {
    title: "Karttjänst",
    body: "För att visa våra återförsäljare på en karta använder vi Mapbox. Kartorna laddas direkt från Mapbox servrar. Vi skickar ingen personlig information till Mapbox och inga cookies sätts av denna tjänst.",
  },
  {
    title: "Kontakt",
    body: "Om du kontaktar oss via e-post eller telefon behandlar vi endast den information du frivilligt delar med oss för att kunna besvara din förfrågan. Vi delar aldrig din information med tredje part.",
  },
  {
    title: "Externa länkar",
    body: "Vår webbplats kan innehålla länkar till externa webbplatser. Vi ansvarar inte för innehållet eller integritetspolicyn på dessa sidor.",
  },
  {
    title: "Ändringar",
    body: "Vi kan uppdatera denna policy vid behov. Eventuella ändringar publiceras på denna sida med ett uppdaterat datum.",
  },
];

export default function IntegritetspolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <Header />

      <main className="flex-1 pt-28 pb-24 lg:pt-32 lg:pb-32">
        <article className="max-w-3xl mx-auto px-5 sm:px-8">
          <nav
            className="mb-8 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[var(--ink)] transition-colors">
              Hem
            </Link>
            <span className="mx-2.5">/</span>
            <span className="text-[var(--ink)]" aria-current="page">
              Integritetspolicy
            </span>
          </nav>

          <header className="pb-10 border-b border-[var(--border)] space-y-4">
            <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[var(--ink)]">
              Integritetspolicy
            </h1>
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
              Senast uppdaterad:{" "}
              {new Date().toLocaleDateString("sv-SE", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </header>

          <div className="divide-y divide-[var(--border)]">
            {SECTIONS.map((section, index) => (
              <section key={section.title} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    0{index + 1}
                  </span>
                  <h2 className="text-base font-medium text-[var(--ink)]">
                    {section.title}
                  </h2>
                </div>
                <p className="sm:col-span-8 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.7]">
                  {section.body}
                </p>
              </section>
            ))}

            <section className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-4 flex items-baseline gap-3">
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  0{SECTIONS.length + 1}
                </span>
                <h2 className="text-base font-medium text-[var(--ink)]">
                  Frågor
                </h2>
              </div>
              <p className="sm:col-span-8 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.7]">
                Har du frågor om vår integritetspolicy? Kontakta oss på{" "}
                <a
                  href="mailto:kundtjanst@festivalfyrverkeri.com"
                  className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)] transition-colors"
                >
                  kundtjanst@festivalfyrverkeri.com
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
