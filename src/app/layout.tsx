import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/lenis-provider";
import { Preloader } from "@/components/preloader";
import { Cursor } from "@/components/cursor";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "Naruto — The Will of Fire · 火の意志";
const description =
  "An unofficial digital exhibition of twenty Naruto characters. Twenty prints, five great villages, twelve hand seals and one stubborn dream — in ink, fog and a little chakra.";

export const metadata: Metadata = {
  metadataBase: new URL("https://naruto-will-of-fire.vercel.app"),
  title,
  description,
  applicationName: "Naruto — The Will of Fire",
  keywords: [
    "Naruto",
    "exhibition",
    "fan project",
    "Kishimoto",
    "shinobi",
    "Konoha",
  ],
  authors: [{ name: "@aestheticsguyz", url: "https://x.com/aestheticsguyz" }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: { google: "pa_iS8hXdCenOhv9THwF9Z_EHczbpI07-h8nEz8gYZk" },
  openGraph: {
    title,
    description:
      "Twenty shinobi. One village. One dream that refused to die. An unofficial Naruto exhibition.",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Twenty shinobi. One village. One dream that refused to die. An unofficial Naruto exhibition.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f3efe6",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${interTight.variable} ${jetbrains.variable}`}
    >
      <body>
        <noscript>
          <style>{`.preloader{display:none!important}html{overflow:auto!important}`}</style>
        </noscript>
        <LenisProvider>
          <Preloader />
          <Cursor />
          <Nav />
          <main>{children}</main>
          <Footer />
          <ScrollReveal />
        </LenisProvider>
      </body>
    </html>
  );
}
