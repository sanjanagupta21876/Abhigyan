import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ABHIGYAN – Learning & Leadership | Corporate Training by MeraPath Limited",
  description:
    "Transforming Knowledge into Performance. ABHIGYAN is the corporate training initiative by MeraPath Limited, partnering with organisations to build capable, confident and future-ready teams through Seven Signature Pillars of Impact.",
  keywords: [
    "ABHIGYAN",
    "Learning and Leadership",
    "MeraPath Limited",
    "Corporate Training",
    "Leadership Development",
    "Experiential Learning",
    "Outbound Training",
    "BFSI Training",
    "Cyber Saarthi",
    "Organisational Development",
  ],
  openGraph: {
    title: "ABHIGYAN – Learning & Leadership | Transforming Knowledge into Performance",
    description:
      "A corporate training initiative by MeraPath Limited. One integrated framework across seven pillars: Sankalp, Navachar, Kriyanvayan, Samanvay, Pragati, Pragya, and Cyber Saarthi.",
    type: "website",
    locale: "en_IN",
    siteName: "ABHIGYAN – Learning & Leadership",
  },
  twitter: {
    card: "summary_large_image",
    title: "ABHIGYAN – Learning & Leadership",
    description:
      "Transforming Knowledge into Performance. Corporate Training Initiative by MeraPath Limited.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#E5F1FF] selection:text-[#1A4E8A]">
        {children}
      </body>
    </html>
  );
}
