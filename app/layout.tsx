import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MukO detailing | Automobilių poliravimas, remontas ir kvapukai Lentvaryje",
  description:
    "Automobilių estetika ir priežiūra Lentvaryje (Trakų raj.): dviejų etapų kėbulo poliravimas (nuo 150 €), lempų poliravimas (40 €), sausas salono valymas, ratų kosmetinis remontas, Android sistemų montavimas, sezoninis ratų keitimas ir individualūs automobilio kvapukai (15 €).",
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
      "Profesionalus poliravimas, salono valymas, smulkus remontas ir individualūs kvapukai pagal jūsų užsakymą Lentvaryje.",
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
