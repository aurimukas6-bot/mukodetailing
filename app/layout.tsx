import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mukodetailing.lt"),
  title: "MukO detailing | Automobilių poliravimas, remontas ir kvapukai Lentvaryje",
  description:
    "Automobilių estetika ir priežiūra Lentvaryje (Trakų raj.): dviejų etapų kėbulo poliravimas (nuo 150 €), lempų poliravimas (40 €), sausas salono valymas, ratų kosmetinis remontas (nuo 80 €), Android sistemų montavimas (nuo 50 €), sezoninis ratų keitimas (nuo 35 €) ir individualūs automobilio kvapukai (15 €).",
  keywords: [
    "MukO detailing",
    "automobilių poliravimas Lentvaris",
    "lempų poliravimas Lentvaris",
    "salono valymas Lentvaris",
    "ratų keitimas Lentvaris",
    "ratų remontas Trakai",
    "Android montavimas automobiliui",
    "individualūs automobilio kvapukai",
    "detailing Lentvaris Trakai",
  ],
  openGraph: {
    title: "MukO detailing | Automobilių estetika ir kvapukai Lentvaryje",
    description:
      "Profesionalus poliravimas, salono valymas, smulkus remontas ir 34 šablonų individualūs kvapukai Lentvaryje.",
    url: "https://mukodetailing.lt",
    siteName: "MukO detailing",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "MukO detailing logotipas",
      },
    ],
    locale: "lt_LT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "MukO detailing",
    url: "https://mukodetailing.lt",
    logo: "https://mukodetailing.lt",
    description:
      "Automobilių poliravimas, lempų atnaujinimas, salono valymas, ratų keitimas ir individualūs automobilio kvapukai Lentvaryje.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lentvaris",
      addressRegion: "Trakų raj.",
      addressCountry: "LT",
    },
    areaServed: ["Lentvaris", "Trakai", "Vilnius"],
  };

  return (
    <html lang="lt">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
