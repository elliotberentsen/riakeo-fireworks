import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductAccordion from "@/components/ProductAccordion";
import SimilarProducts from "@/components/SimilarProducts";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { products, getProductBySlug } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Produkt hittades inte" };
  }

  const description = `${product.name} - ${product.categoryLabel} med ${product.specifications.shots} skott och ${product.specifications.effectHeight}m effekthöjd. ${product.description.slice(0, 100)}...`;

  return {
    title: product.name,
    description: description.slice(0, 160),
    openGraph: {
      title: `${product.name} | Riakeo Fireworks`,
      description: description.slice(0, 160),
      type: "website",
      images: [
        {
          url: product.images.main,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: description.slice(0, 160),
      images: [product.images.main],
    },
    alternates: {
      canonical: `/produkt/${product.slug}`,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const getYouTubeId = (url: string) => {
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([^"&?\/\s]{11})/
    );
    return match ? match[1] : null;
  };

  const videoId = product.videoUrl ? getYouTubeId(product.videoUrl) : null;

  const categoryHref =
    product.category === "compound"
      ? "/sortiment/compounds"
      : "/sortiment/batterier";
  const categoryName =
    product.category === "compound" ? "Compounds" : "Batterier";

  const breadcrumbItems = [
    { name: "Riakeo", url: "https://riakeo.se" },
    { name: "Sortiment", url: "https://riakeo.se/sortiment" },
    { name: categoryName, url: `https://riakeo.se${categoryHref}` },
    { name: product.name, url: `https://riakeo.se/produkt/${product.slug}` },
  ];

  const specItems: { label: string; value: string }[] = [
    { label: "Antal skott", value: `${product.specifications.shots}` },
    { label: "Effekthöjd", value: `${product.specifications.effectHeight} m` },
    { label: "Brinntid", value: `${product.specifications.duration} sek` },
    { label: "Kaliber", value: `${product.specifications.caliber} mm` },
  ];

  if (product.specifications.shotType) {
    specItems.push({
      label: "Skottyp",
      value: product.specifications.shotType,
    });
  }

  if (product.specifications.nem != null) {
    specItems.push({
      label: "Krutvikt (NEM)",
      value: `${product.specifications.nem.toLocaleString("sv-SE")} kg`,
    });
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <ProductJsonLd product={product} />
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <Header />

      <main className="flex-1 pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <nav
            className="mb-10 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] flex flex-wrap items-center gap-y-1"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[var(--ink)] transition-colors">
              Riakeo
            </Link>
            <span className="mx-2.5">/</span>
            <Link
              href="/sortiment"
              className="hover:text-[var(--ink)] transition-colors"
            >
              Sortiment
            </Link>
            <span className="mx-2.5">/</span>
            <Link
              href={categoryHref}
              className="hover:text-[var(--ink)] transition-colors"
            >
              {categoryName}
            </Link>
            <span className="mx-2.5">/</span>
            <span className="text-[var(--ink)]" aria-current="page">
              {product.name}
            </span>
          </nav>

          {/* Main Asymmetric Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Media Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Primary Plinth */}
              <div className="relative aspect-square sm:aspect-[4/3] bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
                <Image
                  src={product.images.main}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain p-8 sm:p-14"
                />
              </div>

              {/* Effect Video */}
              {videoId && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      Effektvideo
                    </p>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                      {product.specifications.duration} sek · {product.specifications.shots} skott
                    </span>
                  </div>
                  <div className="aspect-video bg-[var(--obsidian)] border border-[var(--border)] overflow-hidden">
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title={`${product.name} effektvideo`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Specification & Info Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
              {/* Header */}
              <div className="space-y-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Riakeo · {product.categoryLabel}
                </p>
                <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--ink)]">
                  {product.name}
                </h1>
                <div className="flex items-baseline gap-3 pt-1">
                  <p className="font-mono-tech text-2xl text-[var(--ink)]">
                    {product.priceSek.toLocaleString("sv-SE")} kr
                  </p>
                  <span className="text-xs text-[var(--ink-muted)]">
                    Rek. butikspris
                  </span>
                </div>
              </div>

              {/* Technical Spec Grid */}
              <div className="grid grid-cols-2 border-t border-l border-[var(--border)] bg-[var(--surface-elevated)]">
                {specItems.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-4 sm:p-5 border-r border-b border-[var(--border)]"
                  >
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      {spec.label}
                    </p>
                    <p className="font-mono-tech text-sm sm:text-[15px] text-[var(--ink)] mt-1.5">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Primary Functional CTA */}
              <div className="space-y-3">
                <Link
                  href="/aterforsaljare"
                  className="w-full h-12 px-6 bg-[var(--obsidian)] text-[#F5F4F0] text-sm font-medium inline-flex items-center justify-between hover:bg-[#262624] transition-colors"
                >
                  <span>Hitta återförsäljare nära dig</span>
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
                <p className="text-xs text-[var(--ink-muted)]">
                  Fyrverkerier säljs endast över disk hos auktoriserade butiker (18-årsgräns).
                </p>
              </div>

              {/* Accordion */}
              <ProductAccordion
                produktfordelar={product.produktfordelar}
                description={product.description}
              />
            </div>
          </div>
        </div>
      </main>

      <SimilarProducts currentSlug={product.slug} category={product.category} />
      <Footer />
    </div>
  );
}
