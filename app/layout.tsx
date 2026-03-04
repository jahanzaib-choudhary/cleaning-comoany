import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "SparkClean Services | Professional Cleaning Company",
    template: "%s | SparkClean Services"
  },
  description:
    "Trusted American cleaning company for residential and commercial spaces. Licensed, insured, and 5-star rated. Book professional cleaning services today.",
  metadataBase: new URL("https://www.example-cleaning-company.com"),
  openGraph: {
    title: "SparkClean Services | Professional Cleaning Company",
    description:
      "Trusted American cleaning company for residential and commercial spaces. Licensed, insured, and 5-star rated.",
    url: "https://www.example-cleaning-company.com",
    siteName: "SparkClean Services",
    type: "website",
    locale: "en_US"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}


