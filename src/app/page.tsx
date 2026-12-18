import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryOverview from "@/components/CategoryOverview";
import ProductSlider from "@/components/ProductSlider";
import RetailersBanner from "@/components/RetailersBanner";
import Footer from "@/components/Footer";
import { HomePageJsonLd } from "@/components/JsonLd";
import { retailers } from "@/data/retailers";

export const metadata: Metadata = {
  title: {
    absolute: "Riakeo Fireworks Sverige | Batterier, Compounds & Återförsäljare",
  },
  description:
    "Officiell sida för Riakeo Fireworks i Sverige. Utforska Riakeos sortiment av batterier och compounds, se effektvideor och hitta auktoriserade återförsäljare.",
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: "https://riakeo.se",
    siteName: "Riakeo Fireworks",
    title: "Riakeo Fireworks Sverige | Batterier, Compounds & Återförsäljare",
    description:
      "Officiell sida för Riakeo Fireworks i Sverige. Batterier, compounds, effektvideor och auktoriserade återförsäljare över hela landet.",
    images: [
      {
        url: "/logo-riakeo.png",
        width: 400,
        height: 120,
        alt: "Riakeo Fireworks Logo",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

const PRINCIPLES = [
  {
    index: "01",
    title: "Koreograferad helhet",
    body: "Varje batteri och compound från Riakeo är komponerat med tydliga sekvenser, växlad intensitet och en avslutande final – med en enda tändning.",
  },
  {
    index: "02",
    title: "CE-certifierad säkerhet",
    body: "Samtliga fyrverkerier från Riakeo uppfyller EU:s och svenska säkerhetskrav med dokumenterad effekthöjd, brinntid och nettovikt krut (NEM).",
  },
  {
    index: "03",
    title: "Rikstäckande nätverk",
    body: "Riakeo säljs genom auktoriserade, fackkunniga återförsäljare runt om i Sverige som ger personlig rådgivning inför firandet.",
  },
];

const uniqueCities = new Set(retailers.map((r) => r.kommun)).size;

const HOME_FAQS = [
  {
    question: "Var kan jag köpa Riakeo fyrverkerier i Sverige?",
    answer: `Riakeo Fireworks säljs över disk hos ${retailers.length} auktoriserade återförsäljare på ${uniqueCities} orter i Sverige – från Lund i söder till Boden i norr. Du hittar alla butiker med adresser och karta på vår återförsäljarsida.`,
  },
  {
    question: "Vad är skillnaden mellan Riakeo batterier och compounds?",
    answer:
      "Riakeos batterier (bombtårtor) är kompakta pjäser med 25–61 skott och hög effekthöjd, medan Riakeos compounds är sammankopplade helhetsshower med upp till 208 skott, längre brinntid och växlande raka samt vinkelställda sekvenser på en enda tändning.",
  },
  {
    question: "Vad kännetecknar fyrverkerier från Riakeo?",
    answer:
      "Riakeo är känt för ovanligt klara färger, jämnt tempo och lång hängtid i luften. Sortimentet i Sverige omfattar grova kalibrar på 20–30 mm med noggrant komponerade kombinationer av guldregn, regnbågseffekter och breda solfjäderspartier.",
  },
  {
    question: "Vilka regler gäller för inköp och användning i Sverige?",
    answer:
      "Alla Riakeo-produkter som säljs i Sverige är CE-märkta för konsumentbruk. 18-årsgräns gäller alltid vid inköp och användning, och lokala ordningsföreskrifter i din kommun styr när fyrverkerier får avfyras.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <HomePageJsonLd faqs={HOME_FAQS} />
      <Header />
      <main>
        <Hero />
        <CategoryOverview />
        <ProductSlider />

        {/* Editorial Principles Strip */}
        <section className="py-20 lg:py-24 border-b border-[var(--border)]">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
              {PRINCIPLES.map((item) => (
                <div key={item.index} className="space-y-4">
                  <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    {item.index}
                  </p>
                  <h3 className="text-lg font-medium tracking-[-0.01em] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Om Riakeo Fireworks — Authoritative Brand Overview & FAQ */}
        <section className="py-20 lg:py-28 border-b border-[var(--border)]">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 lg:space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Om Riakeo
                </p>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[var(--ink)]">
                  Riakeo Fireworks i Sverige.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-[var(--ink-secondary)] leading-[1.75]">
                <p>
                  Riakeo Fireworks representerar en ny generation
                  konsumentfyrverkerier med fokus på rena färgkompositioner,
                  hög precision och genomtänkt koreografi. På den svenska
                  marknaden består sortimentet av utvalda{" "}
                  <Link
                    href="/sortiment/batterier"
                    className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)] transition-colors"
                  >
                    batterier
                  </Link>{" "}
                  och{" "}
                  <Link
                    href="/sortiment/compounds"
                    className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)] transition-colors"
                  >
                    compounds
                  </Link>{" "}
                  – från kompakta 25-skotts pjäser till storskaliga shower med
                  över 200 skott och nära fyra kilo krut.
                </p>
                <p>
                  Varje produkt i Riakeos kollektion presenteras med fullständiga
                  tekniska specifikationer och effektvideo så att du enkelt kan
                  jämföra kaliber, brinntid och effekthöjd innan du besöker din
                  närmaste{" "}
                  <Link
                    href="/aterforsaljare"
                    className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)] transition-colors"
                  >
                    Riakeo-återförsäljare i Sverige
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Minimal FAQ Grid */}
            <div className="pt-12 border-t border-[var(--border)] space-y-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Vanliga frågor
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
                {HOME_FAQS.map((faq) => (
                  <div key={faq.question} className="space-y-2.5">
                    <h3 className="text-base font-medium text-[var(--ink)]">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <RetailersBanner />
      </main>
      <Footer />
    </div>
  );
}
