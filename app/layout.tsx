import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bucktownautorepair.com"),
  title: {
    default: "Bucktown Auto Repair & Body Shop | Chicago Auto Repair",
    template: "%s | Bucktown Auto Repair",
  },
  description:
    "Walk-in auto repair & body shop in Bucktown, Chicago. 20+ years experience. Brake repair, collision, A/C, maintenance & more. Call (773) 698-7457.",
  keywords: [
    "auto repair Chicago",
    "body shop Bucktown",
    "collision repair Wicker Park",
    "brake repair Chicago 60622",
    "oil change Bucktown",
    "walk-in mechanic Chicago",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bucktownautorepair.com",
    siteName: "Bucktown Auto Repair & Body Shop",
    title: "Bucktown Auto Repair & Body Shop | We Care About Your Car",
    description:
      "Premium auto repair & body shop in Bucktown, Chicago. Walk-ins welcome. 4.0★ · 148 Google Reviews.",
    images: [{ url: "/images/hero-sportscar.jpg", width: 1920, height: 1080, alt: "Bucktown Auto" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body>
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
