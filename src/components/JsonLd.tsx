import { Product } from "@/data/products";
import { Retailer } from "@/data/retailers";

const BASE_URL = "https://riakeo.se";

// Organization Schema - for the whole site
export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "Riakeo Fireworks",
    alternateName: ["Riakeo", "Riakeo Sverige", "Riakeo Fyrverkerier"],
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/logo-riakeo.png`,
    },
    description:
      "Officiell leverantör av Riakeo Fireworks i Sverige. Koreograferade fyrverkeribatterier och compounds via auktoriserade återförsäljare i hela landet.",
    areaServed: {
      "@type": "Country",
      name: "Sweden",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "SE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "kundtjanst@festivalfyrverkeri.com",
      contactType: "customer service",
      availableLanguage: "Swedish",
    },
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Website Schema
export function WebsiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: "Riakeo Fireworks Sverige",
    alternateName: ["Riakeo", "Riakeo Fireworks", "Riakeo Fyrverkerier"],
    url: BASE_URL,
    inLanguage: "sv-SE",
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    description:
      "Officiell webbplats för Riakeo Fireworks i Sverige med sortiment av batterier, compounds, effektvideor och auktoriserade återförsäljare.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Homepage WebPage + FAQ Schema to anchor brand entity on "/"
interface FaqItem {
  question: string;
  answer: string;
}

export function HomePageJsonLd({ faqs }: { faqs: FaqItem[] }) {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}/#webpage`,
    url: BASE_URL,
    name: "Riakeo Fireworks Sverige | Batterier, Compounds & Återförsäljare",
    inLanguage: "sv-SE",
    isPartOf: {
      "@id": `${BASE_URL}/#website`,
    },
    about: {
      "@id": `${BASE_URL}/#organization`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${BASE_URL}/logo-riakeo.png`,
    },
    description:
      "Officiell sida för Riakeo Fireworks i Sverige. Utforska Riakeos sortiment av batterier och compounds, se effektvideor och hitta närmaste återförsäljare.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

// Product Schema
interface ProductJsonLdProps {
  product: Product;
}

export function ProductJsonLd({ product }: ProductJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${BASE_URL}${product.images.main}`,
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: "Riakeo",
      url: BASE_URL,
    },
    manufacturer: {
      "@id": `${BASE_URL}/#organization`,
    },
    category: product.categoryLabel,
    offers: {
      "@type": "Offer",
      url: `${BASE_URL}/produkt/${product.slug}`,
      price: product.priceSek,
      priceCurrency: "SEK",
      availability: "https://schema.org/InStock",
      seller: {
        "@id": `${BASE_URL}/#organization`,
      },
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Antal skott",
        value: product.specifications.shots,
      },
      {
        "@type": "PropertyValue",
        name: "Effekthöjd",
        value: `${product.specifications.effectHeight}m`,
      },
      {
        "@type": "PropertyValue",
        name: "Brinntid",
        value: `${product.specifications.duration} sekunder`,
      },
      {
        "@type": "PropertyValue",
        name: "Kaliber",
        value: `${product.specifications.caliber}mm`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Breadcrumb Schema
interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbJsonLdProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ItemList Schema for category pages
interface ItemListJsonLdProps {
  name: string;
  description: string;
  products: Product[];
}

export function ItemListJsonLd({
  name,
  description,
  products,
}: ItemListJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: name,
    description: description,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        url: `${BASE_URL}/produkt/${product.slug}`,
        image: `${BASE_URL}${product.images.main}`,
        brand: {
          "@type": "Brand",
          name: "Riakeo",
          url: BASE_URL,
        },
        offers: {
          "@type": "Offer",
          price: product.priceSek,
          priceCurrency: "SEK",
        },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Local Business & Retailers Directory Schema for retailers page
export function LocalBusinessJsonLd({
  retailers = [],
}: {
  retailers?: Retailer[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Återförsäljare av Riakeo Fireworks i Sverige",
    description:
      "Auktoriserade återförsäljare som säljer Riakeo fyrverkerier i Sverige",
    numberOfItems: retailers.length,
    itemListElement: retailers.map((retailer, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Store",
        name: `${retailer.name} (${retailer.kommun})`,
        telephone: retailer.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: retailer.address,
          addressLocality: retailer.kommun,
          addressCountry: "SE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: retailer.coordinates.lat,
          longitude: retailer.coordinates.lng,
        },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
