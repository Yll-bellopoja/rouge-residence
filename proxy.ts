import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "sq", "de"];
const defaultLocale = "en";

// Picks the guest's language: a language they chose before (cookie),
// otherwise the first supported language their phone/browser asks for.
function getLocale(request: NextRequest): string {
  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  if (saved && locales.includes(saved)) return saved;

  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { lang } of preferred) {
    if (lang === "sq" || lang === "al") return "sq";
    if (locales.includes(lang)) return lang;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${getLocale(request)}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Only the bare main link is redirected; /en, /sq, /de and files are untouched.
  matcher: ["/"],
};
