import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import CopyButton from "../components/CopyButton";
import Icon, { type IconName } from "../components/Icon";
import { getDictionary, type Locale } from "./dictionaries";

// Private guest link. Guests get it from the host; it is not linked
// anywhere on the public site and is kept out of search engines.
export const PRIVATE_GUIDE_SEGMENT = "guest-fprpn46g";

const WHATSAPP = "https://wa.me/38345397952";
const WHATSAPP_LABEL = "+383 45 397 952";
const WIFI_NAME = "Rouge Residence";
const WIFI_PASSWORD = "87654321";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Koral+Tower+Prishtina";

// Language-independent data. Texts live in ./dictionaries and are matched by position.
const cardLinks: { href: string; icon: IconName }[] = [
  { href: "#apartment", icon: "key" },
  { href: "#checkin", icon: "door" },
  { href: "#food", icon: "food" },
  { href: "#explore", icon: "map" },
  { href: "#transport", icon: "bus" },
  { href: "#shopping", icon: "bag" },
  { href: "#emergency", icon: "alert" },
];

const checkInImages = [
  "/images/checkin-1-entrance-b.webp",
  "/images/checkin-2-elevator.webp",
  "/images/checkin-3-second-floor.webp",
  "/images/checkin-4-apartment-2.webp",
  "/images/checkin-5-smart-lock.webp",
  "/images/checkin-6-access-code.webp",
  "/images/checkin-7-open-door.webp",
];

const restaurants = [
  { name: "Extreme Pizza", menu: "https://www.extremeks.com/pizza", phone: "+38345333300", phoneLabel: "+383 45 333 300" },
  { name: "PANO", menu: "https://simplebooklet.com/panomenuenglish", phone: "+38348868686", phoneLabel: "+383 48 868 686" },
  { name: "KFC Kosovo", menu: "https://kfckosova.com/", phone: "", phoneLabel: "" },
  { name: "Napoli Pizza", menu: "https://restaurantguru.com/Napoli-Pizza-Bregu-i-Diellit-Prishtina-2", phone: "", phoneLabel: "" },
];

const attractions = [
  { image: "/images/explore-mother-teresa-square.webp", maps: "https://www.google.com/maps/search/?api=1&query=Mother+Teresa+Square+Prishtina" },
  { image: "/images/explore-newborn.webp", maps: "https://www.google.com/maps/search/?api=1&query=NEWBORN+Monument+Prishtina" },
  { image: "/images/explore-bill-clinton.webp", maps: "https://www.google.com/maps/search/?api=1&query=Bill+Clinton+Statue+Prishtina" },
  { image: "/images/explore-national-library.webp", maps: "https://www.google.com/maps/search/?api=1&query=National+Library+of+Kosovo" },
  { image: "/images/explore-cathedral.webp", maps: "https://www.google.com/maps/search/?api=1&query=Cathedral+Saint+Mother+Teresa+Prishtina" },
  { image: "/images/explore-germia-park.webp", maps: "https://www.google.com/maps/search/?api=1&query=Germia+Park+Prishtina" },
  { image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1200&q=75", maps: "https://www.google.com/maps/search/?api=1&query=Prishtina+Mall+Kosovo" },
  { image: "https://images.unsplash.com/photo-1567449303078-57ad995bd17a?auto=format&fit=crop&w=1200&q=75", maps: "https://www.google.com/maps/search/?api=1&query=Albi+Mall+Prishtina" },
  { image: "/images/explore-old-bazaar.webp", maps: "https://www.google.com/maps/search/?api=1&query=Old+Town+Prishtina+Kosovo" },
];

const taxis = [
  { name: "Scan Taxi", phone: "+38344151515", phoneLabel: "+383 44 151 515", website: "" },
  { name: "ETAXI", phone: "+38346212200", phoneLabel: "+383 46 21 22 00", website: "https://www.etaxi-ks.com/" },
  { name: "Blue Taxi", phone: "080080090", phoneLabel: "0800 800 90", website: "https://bluetaxipr.com/" },
];

function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`text-xs font-medium uppercase tracking-[0.4em] ${light ? "text-white/60" : "text-[#9e6250]"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 text-4xl font-semibold md:text-6xl ${light ? "text-white" : ""}`}>{title}</h2>
      <div className={`mt-5 h-px w-16 bg-[#8c1018] ${center ? "mx-auto" : ""}`} />
      {text && <p className={`mt-5 leading-7 ${light ? "text-white/75" : "text-[#735f58]"}`}>{text}</p>}
    </div>
  );
}

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#8c1018] px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-[#a5141e]";
const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#8c1018] px-6 py-3 text-center text-sm font-medium text-[#8c1018] transition hover:bg-[#8c1018] hover:text-white";
const card = "rounded-[24px] bg-white p-6 shadow-[0_20px_50px_rgba(77,33,28,0.12)]";
const eyebrowSm = "text-xs font-medium uppercase tracking-[0.25em] text-[#9e6250]";

// The public page (indexed by Google) leaves out the Wi-Fi password,
// the exact apartment address and the check-in walkthrough.
// The private guest link shows everything.
export default function GuidePage({
  lang,
  isPrivate,
}: {
  lang: Locale;
  isPrivate: boolean;
}) {
  const t = getDictionary(lang);
  const cityLine = t.footer.addressLines[t.footer.addressLines.length - 1];
  const guideCards = t.guide.cards
    .map((c, i) => ({ ...c, ...cardLinks[i] }))
    .filter((c) => isPrivate || c.href !== "#checkin");

  return (
    <main id="top" className="bg-[#f6f1ec] text-[#351616]">
      <SiteHeader
        lang={lang}
        labels={t.nav}
        whatsapp={WHATSAPP}
        showCheckin={isPrivate}
        pathSuffix={isPrivate ? `/${PRIVATE_GUIDE_SEGMENT}` : ""}
      />

      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-koral-tower.webp"
          alt={t.hero.imageAlt}
          fill
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />

        <div className="relative z-10 max-w-4xl px-6 pb-28 pt-32 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.45em] text-white/80 md:text-sm">
            {t.hero.eyebrow}
            <span className="hidden sm:inline"> · Koral Tower · Prishtina</span>
          </p>
          <h1 className="mb-6 text-6xl font-semibold leading-[0.95] text-white md:text-8xl lg:text-9xl">
            {t.hero.welcome}{" "}
            <span className="mt-2 block italic text-[#f2cdbd]">Rouge Residence</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-7 text-white/85 md:text-lg">{t.hero.text}</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={isPrivate ? "#checkin" : "#guide"}
              className="rounded-full bg-[#8c1018] px-8 py-4 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#a5141e]"
            >
              {t.hero.startCheckin}
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/60 bg-black/20 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-[#561619]"
            >
              {t.hero.contactHost}
            </a>
          </div>
        </div>

        <a href="#essentials" aria-label={t.hero.scroll} className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70">
          <svg className="h-6 w-6 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </a>
      </section>

      {/* QUICK ESSENTIALS */}
      <section id="essentials" className="relative z-10 px-6 md:px-12 lg:px-16">
        <div className="mx-auto -mt-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className={card}>
            <div className="flex items-center gap-3 text-[#8c1018]">
              <Icon name="wifi" />
              <p className={eyebrowSm}>{t.quick.wifi}</p>
            </div>
            <p className="mt-4 text-sm text-[#735f58]">{WIFI_NAME}</p>
            {isPrivate ? (
              <div className="mt-1 flex items-center justify-between gap-3">
                <p className="text-xl font-semibold tracking-[0.12em] text-[#8c1018]">{WIFI_PASSWORD}</p>
                <CopyButton
                  value={WIFI_PASSWORD}
                  label={t.quick.copy}
                  copiedLabel={t.quick.copied}
                  className="border-[#dfd1c8] text-[#8c1018] hover:bg-[#f6f1ec]"
                />
              </div>
            ) : (
              <p className="mt-1 text-sm leading-6 text-[#735f58]">{t.privacy.wifiPrivate}</p>
            )}
          </div>

          <div className={card}>
            <div className="flex items-center gap-3 text-[#8c1018]">
              <Icon name="clock" />
              <p className={eyebrowSm}>{t.quick.checkout}</p>
            </div>
            <p className="mt-4 font-display text-4xl font-semibold">{t.quick.checkoutTime}</p>
            <a href="#apartment" className="mt-1 inline-block text-sm text-[#8c1018]">
              {t.quick.checkoutLink}
            </a>
          </div>

          <div className={card}>
            <div className="flex items-center gap-3 text-[#8c1018]">
              <Icon name="pin" />
              <p className={eyebrowSm}>{t.quick.address}</p>
            </div>
            <p className="mt-4 font-semibold">Koral Tower I</p>
            <p className="text-sm leading-6 text-[#735f58]">{isPrivate ? t.quick.addressLine : cityLine}</p>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm text-[#8c1018]">
              {t.quick.openMaps}
            </a>
          </div>

          <div className="rounded-[24px] bg-[#5d171b] p-6 text-white shadow-[0_20px_50px_rgba(77,33,28,0.18)]">
            <div className="flex items-center gap-3 text-[#f2cdbd]">
              <Icon name="chat" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/65">{t.quick.host}</p>
            </div>
            <p className="mt-4 text-sm leading-6 text-white/80">{t.quick.hostText}</p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex rounded-full bg-white px-5 py-2 text-sm font-medium text-[#5d171b]"
            >
              WhatsApp {WHATSAPP_LABEL}
            </a>
          </div>
        </div>
      </section>

      {/* GUEST GUIDE */}
      <section id="guide" className="px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading center eyebrow={t.guide.eyebrow} title={t.guide.title} text={t.guide.text} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guideCards.map((c) => (
              <a
                key={c.href}
                href={c.href}
                className="group rounded-[24px] border border-[#dfd1c8] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#8c1018]/40 hover:shadow-[0_18px_50px_rgba(77,33,28,0.12)]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#f6f1ec] text-[#8c1018] transition group-hover:bg-[#8c1018] group-hover:text-white">
                  <Icon name={c.icon} className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-2xl font-semibold">{c.title}</h3>
                <p className="text-sm leading-6 text-[#78645d]">{c.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* APARTMENT */}
      <section id="apartment" className="border-t border-[#e6d8cf] bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.apartment.eyebrow} title={t.apartment.title} />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] bg-[#f7f2ee] p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">{t.apartment.checkoutEyebrow}</p>
              <h3 className="mt-2 text-3xl font-semibold">{t.apartment.beforeLeave}</h3>
              <ul className="mt-6 space-y-4">
                {t.apartment.checkoutList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#735f58]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8c1018] text-white">
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-[28px] bg-[#5d171b] p-7 text-white md:p-9">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/65">{t.apartment.smartEyebrow}</p>
                <h3 className="mt-2 text-3xl font-semibold">{t.apartment.smartTitle}</h3>
                <p className="mt-4 leading-7 text-white/75">{t.apartment.smartText}</p>
              </div>
              <a
                href="#checkin"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#5d171b]"
              >
                {t.apartment.howToEnter} <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-5 rounded-[28px] border border-[#e2d5cc] p-7 md:p-9">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">{t.apartment.rulesEyebrow}</p>
            <h3 className="mb-8 mt-2 text-3xl font-semibold">{t.apartment.rulesTitle}</h3>
            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
              {t.apartment.rules.map((rule) => (
                <div key={rule.title} className="border-l-2 border-[#8c1018] pl-5">
                  <h4 className="mb-1 text-xl font-semibold">{rule.title}</h4>
                  <p className="text-sm leading-6 text-[#735f58]">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SELF CHECK-IN */}
      {isPrivate && (
      <section id="checkin" className="bg-[#f6f1ec] px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.checkin.eyebrow} title={t.checkin.title} text={t.checkin.text} />

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.checkin.steps.map((step, i) => (
              <li
                key={checkInImages[i]}
                className="overflow-hidden rounded-[28px] border border-[#dfd1c8] bg-white shadow-[0_12px_35px_rgba(77,33,28,0.06)]"
              >
                <div className="relative aspect-[4/5] bg-[#e9ded7] lg:aspect-square">
                  <Image
                    src={checkInImages[i]}
                    alt={step.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#8c1018] text-sm font-semibold text-white shadow-lg">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-[#735f58]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-[28px] bg-[#5d171b] p-8 text-white md:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">{t.checkin.leaveEyebrow}</p>
            <h3 className="mt-3 text-3xl font-semibold">{t.checkin.leaveTitle}</h3>
            <p className="mt-5 max-w-4xl leading-7 text-white/80">{t.checkin.leaveText}</p>
            <div className="mt-6 rounded-[20px] bg-white/10 p-5">
              <p className="font-medium">{t.checkin.leaveNote}</p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* FOOD */}
      <section id="food" className="bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.food.eyebrow} title={t.food.title} text={t.food.text} />
          <div className="grid gap-5 md:grid-cols-2">
            {restaurants.map((r, i) => (
              <div key={r.name} className="flex flex-col justify-between rounded-[28px] border border-[#dfd1c8] bg-[#f8f4f0] p-7">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#a06b58]">{t.food.restaurants[i].type}</p>
                  <h3 className="mt-3 text-3xl font-semibold">{r.name}</h3>
                  <p className="mt-3 leading-7 text-[#735f58]">{t.food.restaurants[i].description}</p>
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={r.menu} target="_blank" rel="noreferrer" className={btnPrimary}>
                    {t.food.restaurants[i].button}
                  </a>
                  {r.phone && (
                    <a href={`tel:${r.phone}`} className={btnOutline}>
                      <Icon name="phone" className="h-4 w-4" />
                      {r.phoneLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE */}
      <section id="explore" className="bg-[#f6f1ec] px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading center eyebrow={t.explore.eyebrow} title={t.explore.title} text={t.explore.text} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.explore.places.map((place, i) => (
              <article key={attractions[i].maps} className="flex flex-col overflow-hidden rounded-[28px] border border-[#e5d7ce] bg-white">
                <div className="relative h-[240px] bg-[#e9ded7]">
                  <Image
                    src={attractions[i].image}
                    alt={place.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-white/75">{place.category}</p>
                    <h3 className="mt-1 text-2xl font-semibold text-white md:text-3xl">{place.name}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-sm leading-6 text-[#735f58]">{place.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#dfd2c9] pt-4">
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <Icon name="clock" className="h-4 w-4 text-[#8c1018]" />
                      {place.time}
                    </p>
                    <a
                      href={attractions[i].maps}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#8c1018]"
                    >
                      {t.explore.map} <Icon name="arrow" className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPORT */}
      <section id="transport" className="bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.transport.eyebrow} title={t.transport.title} text={t.transport.text} />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] bg-[#5d171b] p-8 text-white md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">{t.transport.busEyebrow}</p>
              <h3 className="mt-3 text-3xl font-semibold">{t.transport.busTitle}</h3>
              <p className="mt-5 leading-7 text-white/80">{t.transport.busText}</p>
              <p className="mt-4 leading-7 text-white/80">
                {t.transport.routeLabel} <strong>{t.transport.route}</strong>.
              </p>
              <a
                href="https://trafikurban-pr.com/2022/orari-dhe-linjat/"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex rounded-full bg-white px-7 py-3 text-sm font-medium text-[#5d171b]"
              >
                {t.transport.scheduleButton}
              </a>
            </div>
            <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-[#dfd1c8]">
              <Image
                src="/images/bus-stop-map.webp"
                alt={t.transport.mapAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <details className="group mt-5 overflow-hidden rounded-[28px] border border-[#dfd1c8]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-7 md:p-9">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">{t.transport.scheduleEyebrow}</p>
                <h3 className="mt-2 text-3xl font-semibold">{t.transport.scheduleTitle}</h3>
              </div>
              <span className="shrink-0 rounded-full border border-[#8c1018] px-4 py-2 text-sm text-[#8c1018]">
                <span className="group-open:hidden">{t.transport.show}</span>
                <span className="hidden group-open:inline">{t.transport.hide}</span>
              </span>
            </summary>
            <Image
              src="/images/bus-7c-schedule.webp"
              alt={t.transport.scheduleAlt}
              width={2048}
              height={945}
              className="h-auto w-full border-t border-[#e8ddd5]"
            />
          </details>

          <div className="mt-5 flex flex-col justify-between gap-6 rounded-[28px] border border-[#dfd1c8] p-8 md:flex-row md:items-end md:p-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">{t.transport.stationEyebrow}</p>
              <h3 className="mt-3 text-3xl font-semibold">{t.transport.stationTitle}</h3>
              <p className="mt-4 max-w-3xl leading-7 text-[#735f58]">{t.transport.stationText}</p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Prishtina+Bus+Station"
              target="_blank"
              rel="noreferrer"
              className={`${btnPrimary} shrink-0`}
            >
              {t.transport.openMaps}
            </a>
          </div>

          <div className="mt-16">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">{t.transport.taxiEyebrow}</p>
            <h3 className="mt-3 text-4xl font-semibold">{t.transport.taxiTitle}</h3>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {taxis.map((taxi, i) => (
                <div key={taxi.name} className="flex flex-col justify-between rounded-[28px] border border-[#dfd1c8] bg-[#f8f4f0] p-7">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#a06b58]">{t.transport.taxis[i].subtitle}</p>
                    <h4 className="mt-3 text-3xl font-semibold">{taxi.name}</h4>
                    <p className="mt-3 leading-7 text-[#735f58]">{t.transport.taxis[i].description}</p>
                  </div>
                  <div className="mt-7 flex flex-col gap-3">
                    <a href={`tel:${taxi.phone}`} className={btnPrimary}>
                      <Icon name="phone" className="h-4 w-4" />
                      {t.transport.call} {taxi.phoneLabel}
                    </a>
                    {taxi.website && (
                      <a href={taxi.website} target="_blank" rel="noreferrer" className={btnOutline}>
                        {t.transport.taxis[i].button}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ESSENTIALS */}
      <section id="shopping" className="bg-[#f6f1ec] px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow={t.shopping.eyebrow} title={t.shopping.title} />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] bg-[#5d171b] p-8 text-white md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">{t.shopping.vivaEyebrow}</p>
              <h3 className="mt-3 text-4xl font-semibold">Viva Fresh Store</h3>
              <p className="mt-2 text-lg text-[#f2cdbd]">{t.shopping.vivaDistance}</p>
              <p className="mt-5 leading-7 text-white/80">{t.shopping.vivaText}</p>
              <div className="mt-7 inline-flex rounded-full bg-white/10 px-5 py-3 text-sm">{t.shopping.vivaHours}</div>
            </div>
            <div className="rounded-[28px] bg-[#2a1012] p-8 text-white md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/55">{t.shopping.hibEyebrow}</p>
              <h3 className="mt-3 text-4xl font-semibold">HIB Petrol · Dardha</h3>
              <p className="mt-2 text-lg text-[#f2cdbd]">{t.shopping.hibDistance}</p>
              <p className="mt-5 leading-7 text-white/75">{t.shopping.hibText}</p>
              <div className="mt-7 inline-flex rounded-full bg-white/10 px-5 py-3 text-sm">{t.shopping.hibHours}</div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {t.shopping.places.map((place) => (
              <div key={place.name} className="rounded-[28px] border border-[#e2d5cc] bg-white p-7">
                <p className="text-xs uppercase tracking-[0.28em] text-[#9e6250]">{place.type}</p>
                <h3 className="mt-3 text-2xl font-semibold">{place.name}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#f6f1ec] px-4 py-2 text-xs font-medium text-[#8c1018]">{place.distance}</span>
                  <span className="rounded-full bg-[#f6f1ec] px-4 py-2 text-xs font-medium text-[#735f58]">{place.hours}</span>
                </div>
                <p className="mt-5 text-sm leading-6 text-[#735f58]">{place.description}</p>
                <div className="mt-5 border-t border-[#ded0c7] pt-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#a06b58]">{t.shopping.howToGetThere}</p>
                  <p className="mt-2 text-sm leading-6 text-[#735f58]">{place.directions}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMERGENCY */}
      <section id="emergency" className="bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-[#2a1012] p-7 text-white md:p-12">
          <SectionHeading light eyebrow={t.emergency.eyebrow} title={t.emergency.title} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: t.emergency.general, number: "112" },
              { label: t.emergency.police, number: "192" },
              { label: t.emergency.ambulance, number: "194" },
              { label: t.emergency.fire, number: "193" },
            ].map((item) => (
              <a key={item.number} href={`tel:${item.number}`} className="rounded-2xl bg-white/10 p-5 transition hover:bg-white/15">
                <p className="text-sm text-white/60">{item.label}</p>
                <p className="mt-1 font-display text-4xl font-semibold">{item.number}</p>
              </a>
            ))}
          </div>
          <div className="mt-8 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-2">
            <div>
              <p className="text-sm text-white/50">{t.emergency.addressLabel}</p>
              <p className="mt-2 text-lg font-medium">
                {isPrivate ? t.emergency.addressLine : `Koral Tower I · ${cityLine}`}
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-sm text-white/50">{t.emergency.hostLabel}</p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-2 inline-block text-lg font-medium text-[#f2cdbd]">
                WhatsApp {WHATSAPP_LABEL}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1d0a0b] px-6 pb-12 pt-16 text-white md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.2em]">ROUGE RESIDENCE</p>
            <p className="mt-2 text-xs tracking-[0.3em] text-white/50">KORAL TOWER · PRISHTINA</p>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">{t.footer.tagline}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{t.footer.guide}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-white/75">
              {guideCards.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="hover:text-[#f2cdbd]">
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">{t.footer.contact}</p>
            <p className="mt-4 text-sm leading-6 text-white/75">
              {(isPrivate ? t.footer.addressLines : ["Koral Tower I", cityLine]).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-full bg-[#8c1018] px-5 py-2 text-sm font-medium"
            >
              WhatsApp {WHATSAPP_LABEL}
            </a>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Rouge Residence · Prishtina</p>
          <p className="flex gap-4">
            <Link href="/en" hrefLang="en" className="hover:text-white">English</Link>
            <Link href="/sq" hrefLang="sq" className="hover:text-white">Shqip</Link>
            <Link href="/de" hrefLang="de" className="hover:text-white">Deutsch</Link>
          </p>
        </div>
      </footer>
    </main>
  );
}
