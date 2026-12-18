import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/JsonLd";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const baseUrl = "https://riakeo.se";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Riakeo Fireworks Sverige | Batterier, Compounds & Återförsäljare",
    template: "%s | Riakeo Fireworks",
  },
  description:
    "Officiell sida för Riakeo Fireworks i Sverige. Utforska Riakeos sortiment av batterier och compounds, se effektvideor och hitta auktoriserade återförsäljare.",
  keywords: [
    "Riakeo",
    "Riakeo Fireworks",
    "Riakeo Sverige",
    "Riakeo fyrverkerier",
    "köpa Riakeo",
    "Riakeo återförsäljare",
    "fyrverkerier",
    "nyårsfyrverkerier",
    "batterier fyrverkerier",
    "compounds",
    "pyroteknik",
  ],
  authors: [{ name: "Riakeo Fireworks" }],
  creator: "Riakeo Fireworks",
  publisher: "Riakeo Fireworks",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: baseUrl,
    siteName: "Riakeo Fireworks",
    title: "Riakeo Fireworks Sverige | Batterier, Compounds & Återförsäljare",
    description:
      "Officiell sida för Riakeo Fireworks i Sverige. Utforska Riakeos sortiment av batterier och compounds och hitta närmaste återförsäljare.",
    images: [
      {
        url: "/logo-riakeo.png",
        width: 400,
        height: 120,
        alt: "Riakeo Fireworks Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riakeo Fireworks Sverige | Batterier, Compounds & Återförsäljare",
    description:
      "Officiell sida för Riakeo Fireworks i Sverige. Batterier, compounds och auktoriserade återförsäljare.",
    images: ["/logo-riakeo.png"],
  },
  category: "shopping",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={`${dmSans.variable} ${ibmPlexMono.variable}`}>
      <head>
        <OrganizationJsonLd />
        <WebsiteJsonLd />
      </head>
      <body className="antialiased bg-[var(--bg)] text-[var(--ink)] selection:bg-[var(--ink)] selection:text-[var(--bg)]">
        {children}
      </body>
    </html>
  );
}
