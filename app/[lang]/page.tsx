import { notFound } from "next/navigation";
import { hasLocale } from "./dictionaries";
import GuidePage from "./GuidePage";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <GuidePage lang={lang} isPrivate={false} />;
}
