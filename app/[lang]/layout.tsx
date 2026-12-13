import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "../globals.css";
import { getDictionary, hasLocale, locales } from "./dictionaries";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL("https://rouge-residence.vercel.app"),
    applicationName: "Rouge Residence Prishtina",
    title: t.meta.title,
    description: t.meta.description,
    openGraph: {
      title: t.meta.ogTitle,
      description: t.meta.description,
      type: "website",
      locale: lang,
      siteName: "Rouge Residence Prishtina",
      images: [
        {
          url: "/images/og-rouge-residence.png",
          width: 1200,
          height: 630,
          alt: "Rouge Residence Prishtina",
        },
      ],
    },
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    // The public pages are indexed. The Wi-Fi password and exact address
    // live only on the private guest link, which sets its own noindex.
    robots: { index: true, follow: true },
  };
}

// Tells Google the site's name, so search results show
// "Rouge Residence Prishtina" instead of the hosting provider.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rouge Residence Prishtina",
  alternateName: ["Rouge Residence", "Rouge Residence Koral Tower"],
  url: "https://rouge-residence.vercel.app/",
};

export const viewport: Viewport = {
  themeColor: "#5d171b",
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${display.variable} ${sans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
