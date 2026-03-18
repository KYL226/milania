import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { WhatsAppFloating } from "@/components/site/WhatsAppFloating";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://milania.example"),
  title: {
    default: "MILANIA — Resto • Bar • Lounge",
    template: "%s | MILANIA",
  },
  description:
    "Resto-bar-lounge haut de gamme : cuisine fusion, cocktails signature, ambiance lounge & nightlife.",
  keywords: [
    "MILANIA",
    "resto bar lounge",
    "restaurant",
    "cocktails",
    "lounge",
    "nightlife",
    "réservation",
  ],
  openGraph: {
    title: "MILANIA — Resto • Bar • Lounge",
    description:
      "Cuisine fusion, cocktails signature et ambiance lounge premium. Réservez votre table.",
    type: "website",
    locale: "fr_FR",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloating />
      </body>
    </html>
  );
}
