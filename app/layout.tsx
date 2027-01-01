import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MukO detailing | Lentvaris",
  description: "Automobilių estetika, remontas ir individualūs kvapukai Lentvaryje",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="lt">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
