import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "../dictionaries";
import GuidePage from "../GuidePage";

// Full guest guide with Wi-Fi password and exact address.
// Shared privately with guests and never shown in search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  alternates: { canonical: null, languages: {} },
};

export default async function PrivateGuide({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <GuidePage lang={lang} isPrivate />;
}
