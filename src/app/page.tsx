import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryOverview from "@/components/CategoryOverview";
import ProductSlider from "@/components/ProductSlider";
import HomeFaq from "@/components/HomeFaq";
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

        {/* Om Riakeo + Compact Interactive FAQ */}
        <section className="py-16 lg:py-24 border-b border-[var(--border)]">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Brand Overview */}
              <div className="lg:col-span-5 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  Om Riakeo Fireworks
                </h2>
                <div className="space-y-4 text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed">
                  <p>
                    Riakeo Fireworks representerar en ny generation
                    konsumentfyrverkerier med fokus på rena färgkompositioner,
                    hög precision och genomtänkt koreografi. På den svenska
                    marknaden består sortimentet av utvalda{" "}
                    <Link
                      href="/sortiment/batterier"
                      className="text-[var(--ink)] font-medium underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)] transition-colors"
                    >
                      batterier
                    </Link>{" "}
                    och{" "}
                    <Link
                      href="/sortiment/compounds"
                      className="text-[var(--ink)] font-medium underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)] transition-colors"
                    >
                      compounds
                    </Link>
                    .
                  </p>
                  <p>
                    Samtliga pjäser är CE-märkta och presenteras med fullständiga
                    specifikationer och effektvideo innan du besöker din närmaste{" "}
                    <Link
                      href="/aterforsaljare"
                      className="text-[var(--ink)] font-medium underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--ink)] transition-colors"
                    >
                      Riakeo-återförsäljare i Sverige
                    </Link>
                    .
                  </p>
                </div>
              </div>

              {/* Collapsible FAQ */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-sm font-medium text-[var(--ink-muted)]">
                  Vanliga frågor
                </h3>
                <HomeFaq faqs={HOME_FAQS} />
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
