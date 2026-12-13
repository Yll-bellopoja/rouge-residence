import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rouge Residence · Guest Guide · Koral Tower, Prishtina",
  description:
    "Your guest guide for Rouge Residence at Koral Tower, Prishtina: self check-in, Wi-Fi, house rules, food, transport and local tips.",
  openGraph: {
    title: "Rouge Residence · Guest Guide",
    description:
      "Self check-in, Wi-Fi, house rules, food, transport and local tips for your stay at Koral Tower, Prishtina.",
    type: "website",
  },
  // This guide contains the apartment address and Wi-Fi details,
  // so it is kept out of search engines. Guests reach it via the link.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#5d171b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
