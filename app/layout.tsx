import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://neathomespark.com"),
  title: "NeatHomeSpark | Home Cleaning Tools & Organization Guides",
  description:
    "Expert-reviewed vacuums, mops, microfiber cloths, scrub brushes, and organizers to help you keep a cleaner, tidier home.",
  openGraph: {
    title: "NeatHomeSpark | Home Cleaning Tools & Organization Guides",
    description:
      "Expert-reviewed vacuums, mops, microfiber cloths, scrub brushes, and organizers to help you keep a cleaner, tidier home.",
    url: "https://neathomespark.com",
    siteName: "NeatHomeSpark",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${lora.variable} ${inter.variable} font-sans antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
