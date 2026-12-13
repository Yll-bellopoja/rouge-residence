import Image from "next/image";
import SiteHeader from "./components/SiteHeader";
import CopyButton from "./components/CopyButton";
import Icon, { type IconName } from "./components/Icon";

const WHATSAPP = "https://wa.me/38345397952";
const WHATSAPP_LABEL = "+383 45 397 952";
const WIFI_NAME = "Rouge Residence";
const WIFI_PASSWORD = "87654321";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Koral+Tower+Prishtina";

const cards: { title: string; text: string; href: string; icon: IconName }[] = [
  {
    title: "Apartment Guide",
    text: "Wi-Fi, house rules, smart lock, check-out and apartment information.",
    href: "#apartment",
    icon: "key",
  },
  {
    title: "Self Check-In",
    text: "Simple step-by-step instructions for finding and entering the apartment.",
    href: "#checkin",
    icon: "door",
  },
  {
    title: "Food & Delivery",
    text: "Popular restaurants, pizza, delivery contacts and local recommendations.",
    href: "#food",
    icon: "food",
  },
  {
    title: "Explore Prishtina",
    text: "Discover landmarks, attractions, shopping and beautiful places in the city.",
    href: "#explore",
    icon: "map",
  },
  {
    title: "Taxi & Transport",
    text: "City bus 7C, taxi services, main bus station and useful transport links.",
    href: "#transport",
    icon: "bus",
  },
  {
    title: "Shopping & Essentials",
    text: "Supermarkets, pharmacy, bakery, ATM and useful places just minutes away.",
    href: "#shopping",
    icon: "bag",
  },
  {
    title: "Emergency",
    text: "Important emergency numbers, your exact address and host contact.",
    href: "#emergency",
    icon: "alert",
  },
];

const checkOutList = [
  "Collect all your belongings",
  "Close the windows",
  "Switch off lights and appliances",
  "Close the door completely and make sure it is locked",
];

const houseRules = [
  {
    title: "No Smoking",
    text: "Smoking is strictly prohibited inside the apartment.",
  },
  {
    title: "No Parties",
    text: "Parties, events and large gatherings are not allowed.",
  },
  {
    title: "Registered Guests Only",
    text: "Only guests included in the reservation may stay overnight.",
  },
  {
    title: "No Pets",
    text: "Pets are not permitted inside the apartment.",
  },
  {
    title: "Quiet Hours",
    text: "Please keep noise to a minimum from 10:00 PM to 8:00 AM.",
  },
  {
    title: "Respect the Property",
    text: "Please take care of the furniture, appliances and apartment during your stay.",
  },
];

const checkInSteps = [
  {
    number: "01",
    title: "Find Entrance B",
    text: "Enter Koral Tower through Entrance B. This is the correct building entrance for Rouge Residence.",
    image: "/images/checkin-1-entrance-b.webp",
  },
  {
    number: "02",
    title: "Take the Elevator",
    text: "After entering the building, use the elevator to reach the apartment.",
    image: "/images/checkin-2-elevator.webp",
  },
  {
    number: "03",
    title: "Select the 2nd Floor",
    text: "Inside the elevator, select the 2nd Floor.",
    image: "/images/checkin-3-second-floor.webp",
  },
  {
    number: "04",
    title: "Find Apartment No. 2",
    text: "After leaving the elevator, follow the corridor to Apartment No. 2.",
    image: "/images/checkin-4-apartment-2.webp",
  },
  {
    number: "05",
    title: "Wake Up the Smart Lock",
    text: "Rouge Residence uses a digital smart lock, so no physical key is needed. Gently touch the keypad to activate it.",
    image: "/images/checkin-5-smart-lock.webp",
  },
  {
    number: "06",
    title: "Enter Your Code & Confirm",
    text: "Enter the private access code sent to you by the host, press the ✓ symbol and wait until you hear the lock open.",
    image: "/images/checkin-6-access-code.webp",
  },
  {
    number: "07",
    title: "Open the Door",
    text: "Once the lock has opened, simply push the door and enter Rouge Residence. Welcome!",
    image: "/images/checkin-7-open-door.webp",
  },
];

const restaurants = [
  {
    name: "Extreme Pizza",
    type: "Pizza · Delivery",
    description:
      "A popular local choice for pizza and casual food in Prishtina.",
    menu: "https://www.extremeks.com/pizza",
    phone: "+38345333300",
    phoneLabel: "+383 45 333 300",
    button: "View Menu & Order",
  },
  {
    name: "PANO",
    type: "Pizza · Local Favorite",
    description:
      "One of our recommended local choices for pizza and casual dining.",
    menu: "https://simplebooklet.com/panomenuenglish",
    phone: "+38348868686",
    phoneLabel: "+383 48 868 686",
    button: "View Menu",
  },
  {
    name: "KFC Kosovo",
    type: "Chicken · Fast Food · Delivery",
    description:
      "Chicken, burgers, wraps, sides and other fast-food options.",
    menu: "https://kfckosova.com/",
    phone: "",
    phoneLabel: "",
    button: "View Menu & Delivery",
  },
  {
    name: "Napoli Pizza",
    type: "Pizza · Pasta · Restaurant",
    description:
      "A popular Prishtina restaurant offering pizza, pasta and casual dining.",
    menu:
      "https://restaurantguru.com/Napoli-Pizza-Bregu-i-Diellit-Prishtina-2#google_vignette",
    phone: "",
    phoneLabel: "",
    button: "View Restaurant",
  },
];

const attractions = [
  {
    name: "Mother Teresa Square",
    category: "City Center",
    description:
      "The heart of Prishtina and a great place to begin exploring the city, surrounded by cafés, restaurants and pedestrian streets.",
    time: "Approx. 10–15 min drive",
    image: "/images/explore-mother-teresa-square.webp",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Mother+Teresa+Square+Prishtina",
  },
  {
    name: "NEWBORN Monument",
    category: "Landmark · Modern History",
    description:
      "One of Kosovo's most recognizable landmarks and one of the most popular places for visitors to take photos in Prishtina.",
    time: "Approx. 8–10 min drive",
    image: "/images/explore-newborn.webp",
    maps:
      "https://www.google.com/maps/search/?api=1&query=NEWBORN+Monument+Prishtina",
  },
  {
    name: "Bill Clinton Memorial",
    category: "Landmark · Modern History",
    description:
      "A well-known Prishtina landmark on Bill Clinton Boulevard featuring the statue of former U.S. President Bill Clinton.",
    time: "Approx. 5–8 min drive",
    image: "/images/explore-bill-clinton.webp",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Bill+Clinton+Statue+Prishtina",
  },
  {
    name: "National Library of Kosovo",
    category: "Architecture & Culture",
    description:
      "One of Prishtina's most distinctive buildings, famous for its unique architecture and cultural importance.",
    time: "Approx. 8–12 min drive",
    image: "/images/explore-national-library.webp",
    maps:
      "https://www.google.com/maps/search/?api=1&query=National+Library+of+Kosovo",
  },
  {
    name: "Cathedral of Saint Mother Teresa",
    category: "Architecture",
    description:
      "A major city landmark with impressive architecture near Prishtina's main boulevard.",
    time: "Approx. 8–12 min drive",
    image: "/images/explore-cathedral.webp",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Cathedral+Saint+Mother+Teresa+Prishtina",
  },
  {
    name: "Germia Park",
    category: "Nature & Relax",
    description:
      "A large green area ideal for walking, running and relaxing away from the busy city center.",
    time: "Approx. 15–20 min drive",
    image: "/images/explore-germia-park.webp",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Germia+Park+Prishtina",
  },
  {
    name: "Prishtina Mall",
    category: "Shopping & Entertainment",
    description:
      "A major shopping and entertainment destination with international brands, restaurants, cafés, cinema and family activities.",
    time: "Approx. 15–20 min drive",
    image:
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1400&q=80",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Prishtina+Mall+Kosovo",
  },
  {
    name: "Albi Mall",
    category: "Shopping",
    description:
      "A convenient shopping destination with stores, restaurants, cafés and useful services.",
    time: "Approx. 10 min drive",
    image:
      "https://images.unsplash.com/photo-1567449303078-57ad995bd17a?auto=format&fit=crop&w=1400&q=80",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Albi+Mall+Prishtina",
  },
  {
    name: "Old Prishtina & Bazaar Area",
    category: "History & Culture",
    description:
      "Explore traditional streets, local shops and historical landmarks around the older part of Prishtina.",
    time: "Approx. 15 min drive",
    image: "/images/explore-old-bazaar.webp",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Old+Town+Prishtina+Kosovo",
  },
];

const taxiServices = [
  {
    name: "Scan Taxi",
    subtitle: "Quick Local Taxi",
    description:
      "A convenient option for trips around Prishtina. Call directly to request a taxi.",
    phone: "+38344151515",
    phoneLabel: "+383 44 151 515",
    website: "",
    button: "",
  },
  {
    name: "ETAXI",
    subtitle: "Electric Taxi · 24/7",
    description:
      "Book an electric taxi in Prishtina with a convenient online service.",
    phone: "+38346212200",
    phoneLabel: "+383 46 21 22 00",
    website: "https://www.etaxi-ks.com/",
    button: "Open ETAXI",
  },
  {
    name: "Blue Taxi",
    subtitle: "Taxi Service · 24/7",
    description:
      "A well-established taxi service in Prishtina for city rides and airport transfers.",
    phone: "080080090",
    phoneLabel: "0800 800 90",
    website: "https://bluetaxipr.com/",
    button: "Open Blue Taxi",
  },
];

const nearbyEssentials = [
  {
    name: "Pharmacy",
    type: "Health & Essentials",
    distance: "About 2 minutes",
    hours: "Nearby",
    description:
      "A convenient pharmacy is located only a short walk from the apartment for medicine and basic health essentials.",
    directions:
      "Walk down from Koral Tower toward the nearby local shops and services.",
  },
  {
    name: "Bakery & Small Market",
    type: "Food & Everyday Items",
    distance: "About 2 minutes",
    hours: "Nearby",
    description:
      "Fresh bread, pastries, drinks, snacks and everyday items are available within a very short walk from Rouge Residence.",
    directions:
      "Located in the nearby neighborhood just a couple of minutes from the building.",
  },
  {
    name: "Nearby Restaurants",
    type: "Lunch & Dinner",
    distance: "About 2 minutes",
    hours: "Day & Evening",
    description:
      "Several local restaurants are available nearby for lunch and dinner. Not all restaurants remain open late at night.",
    directions:
      "Walk down toward the parking area and surrounding local businesses.",
  },
  {
    name: "HIB Petrol · Dardha Complex",
    type: "24/7 Essentials",
    distance: "About 2–3 minutes",
    hours: "Open 24 Hours",
    description:
      "A useful late-night option with a convenience market, ATM, fuel station and other essential services.",
    directions:
      "From the building, head down toward the parking area and continue toward the left side and uphill to the Dardha Complex.",
  },
  {
    name: "Main Bus Station",
    type: "Transport Hub",
    distance: "About 3–4 minutes",
    hours: "Intercity & Regional Travel",
    description:
      "Prishtina's main bus station is very close to the apartment and is useful for regional travel and airport transport connections.",
    directions:
      "The station is located only a few minutes away and is visible from the area around Koral Tower.",
  },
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
      <p
        className={`text-xs font-medium uppercase tracking-[0.4em] ${
          light ? "text-white/60" : "text-[#9e6250]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-4xl font-semibold md:text-6xl ${
          light ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-5 h-px w-16 bg-[#8c1018] ${center ? "mx-auto" : ""}`}
      />
      {text && (
        <p
          className={`mt-5 leading-7 ${light ? "text-white/75" : "text-[#735f58]"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#8c1018] px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-[#a5141e]";
const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#8c1018] px-6 py-3 text-center text-sm font-medium text-[#8c1018] transition hover:bg-[#8c1018] hover:text-white";

export default function Home() {
  return (
    <main id="top" className="bg-[#f6f1ec] text-[#351616]">
      <SiteHeader />

      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-koral-tower.webp"
          alt="Koral Tower, Prishtina"
          fill
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />

        <div className="relative z-10 max-w-4xl px-6 pb-28 pt-32 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.45em] text-white/80 md:text-sm">
            Guest Guide<span className="hidden sm:inline"> · Koral Tower · Prishtina</span>
          </p>

          <h1 className="mb-6 text-6xl font-semibold leading-[0.95] text-white md:text-8xl lg:text-9xl">
            Welcome to
            <span className="mt-2 block italic text-[#f2cdbd]">
              Rouge Residence
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-base leading-7 text-white/85 md:text-lg">
            Your elegant stay in Prishtina. Everything you need for your
            apartment, dining, transport and city experience in one place.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#checkin"
              className="rounded-full bg-[#8c1018] px-8 py-4 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#a5141e]"
            >
              Start Self Check-In
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/60 bg-black/20 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-[#561619]"
            >
              Contact Host
            </a>
          </div>
        </div>

        <a
          href="#essentials"
          aria-label="Scroll down"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70"
        >
          <svg className="h-6 w-6 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </a>
      </section>

      {/* QUICK ESSENTIALS */}
      <section id="essentials" className="relative z-10 px-6 md:px-12 lg:px-16">
        <div className="mx-auto -mt-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_50px_rgba(77,33,28,0.12)]">
            <div className="flex items-center gap-3 text-[#8c1018]">
              <Icon name="wifi" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#9e6250]">
                Wi-Fi
              </p>
            </div>
            <p className="mt-4 text-sm text-[#735f58]">{WIFI_NAME}</p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <p className="text-xl font-semibold tracking-[0.12em] text-[#8c1018]">
                {WIFI_PASSWORD}
              </p>
              <CopyButton
                value={WIFI_PASSWORD}
                className="border-[#dfd1c8] text-[#8c1018] hover:bg-[#f6f1ec]"
              />
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_50px_rgba(77,33,28,0.12)]">
            <div className="flex items-center gap-3 text-[#8c1018]">
              <Icon name="clock" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#9e6250]">
                Check-out
              </p>
            </div>
            <p className="mt-4 font-display text-4xl font-semibold">11:00 AM</p>
            <a href="#apartment" className="mt-1 inline-block text-sm text-[#8c1018]">
              Check-out checklist →
            </a>
          </div>

          <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_50px_rgba(77,33,28,0.12)]">
            <div className="flex items-center gap-3 text-[#8c1018]">
              <Icon name="pin" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#9e6250]">
                Address
              </p>
            </div>
            <p className="mt-4 font-semibold">Koral Tower I</p>
            <p className="text-sm leading-6 text-[#735f58]">
              Entrance B · 2nd Floor · Apt. No. 2
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-sm text-[#8c1018]"
            >
              Open in Google Maps →
            </a>
          </div>

          <div className="rounded-[24px] bg-[#5d171b] p-6 text-white shadow-[0_20px_50px_rgba(77,33,28,0.18)]">
            <div className="flex items-center gap-3 text-[#f2cdbd]">
              <Icon name="chat" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/65">
                Your Host
              </p>
            </div>
            <p className="mt-4 text-sm leading-6 text-white/80">
              Questions during your stay? Message us any time.
            </p>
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
          <SectionHeading
            center
            eyebrow="Everything you need"
            title="Your Guest Guide"
            text="Everything you need for an easy, comfortable and memorable stay at Rouge Residence."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <a
                key={card.title}
                href={card.href}
                className="group rounded-[24px] border border-[#dfd1c8] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#8c1018]/40 hover:shadow-[0_18px_50px_rgba(77,33,28,0.12)]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#f6f1ec] text-[#8c1018] transition group-hover:bg-[#8c1018] group-hover:text-white">
                  <Icon name={card.icon} className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-2xl font-semibold">{card.title}</h3>
                <p className="text-sm leading-6 text-[#78645d]">{card.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* APARTMENT */}
      <section
        id="apartment"
        className="border-t border-[#e6d8cf] bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Rouge Residence" title="Apartment Guide" />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] bg-[#f7f2ee] p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                Check-out · 11:00 AM
              </p>
              <h3 className="mt-2 text-3xl font-semibold">Before You Leave</h3>
              <ul className="mt-6 space-y-4">
                {checkOutList.map((item) => (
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
                <p className="text-xs uppercase tracking-[0.3em] text-white/65">
                  Smart Door Access
                </p>
                <h3 className="mt-2 text-3xl font-semibold">
                  Private Digital Code
                </h3>
                <p className="mt-4 leading-7 text-white/75">
                  Your access code is sent to you privately before check-in.
                  It is valid only during your reservation and automatically
                  expires after your scheduled check-out.
                </p>
              </div>
              <a
                href="#checkin"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#5d171b]"
              >
                How to enter <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-5 rounded-[28px] border border-[#e2d5cc] p-7 md:p-9">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
              Please Respect
            </p>
            <h3 className="mb-8 mt-2 text-3xl font-semibold">House Rules</h3>

            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
              {houseRules.map((rule) => (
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
      <section id="checkin" className="bg-[#f6f1ec] px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Simple Self Check-In"
            title="How to Enter Rouge Residence"
            text="Follow these simple steps from Entrance B all the way to your apartment. Your private access code will be sent to you directly before check-in."
          />

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {checkInSteps.map((step) => (
              <li
                key={step.number}
                className="overflow-hidden rounded-[28px] border border-[#dfd1c8] bg-white shadow-[0_12px_35px_rgba(77,33,28,0.06)]"
              >
                <div className="relative aspect-[4/5] bg-[#e9ded7] lg:aspect-square">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#8c1018] text-sm font-semibold text-white shadow-lg">
                    {step.number}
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
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              When Leaving the Apartment
            </p>
            <h3 className="mt-3 text-3xl font-semibold">
              Please Make Sure the Door Is Secure
            </h3>
            <p className="mt-5 max-w-4xl leading-7 text-white/80">
              Close the apartment door completely and make sure it is securely
              locked before leaving. Your private access code remains active
              only until your scheduled check-out time.
            </p>
            <div className="mt-6 rounded-[20px] bg-white/10 p-5">
              <p className="font-medium">
                After check-out, your access code automatically expires and can
                no longer be used to enter the apartment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOD */}
      <section id="food" className="bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Eat & Enjoy"
            title="Food & Delivery"
            text="A selection of our recommended food choices in Prishtina. Many offer delivery directly to Rouge Residence."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant.name}
                className="flex flex-col justify-between rounded-[28px] border border-[#dfd1c8] bg-[#f8f4f0] p-7"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#a06b58]">
                    {restaurant.type}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold">{restaurant.name}</h3>
                  <p className="mt-3 leading-7 text-[#735f58]">
                    {restaurant.description}
                  </p>
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={restaurant.menu} target="_blank" rel="noreferrer" className={btnPrimary}>
                    {restaurant.button}
                  </a>
                  {restaurant.phone && (
                    <a href={`tel:${restaurant.phone}`} className={btnOutline}>
                      <Icon name="phone" className="h-4 w-4" />
                      {restaurant.phoneLabel}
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
          <SectionHeading
            center
            eyebrow="Discover the City"
            title="Explore Prishtina"
            text="Discover popular attractions, landmarks, shopping destinations and relaxing places during your stay."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {attractions.map((place) => (
              <article
                key={place.name}
                className="flex flex-col overflow-hidden rounded-[28px] border border-[#e5d7ce] bg-white"
              >
                <div className="relative h-[240px] bg-[#e9ded7]">
                  <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-white/75">
                      {place.category}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
                      {place.name}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-sm leading-6 text-[#735f58]">{place.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#dfd2c9] pt-4">
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <Icon name="clock" className="h-4 w-4 text-[#8c1018]" />
                      {place.time.replace("Approx. ", "")}
                    </p>
                    <a
                      href={place.maps}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#8c1018]"
                    >
                      Map <Icon name="arrow" className="h-4 w-4" />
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
          <SectionHeading
            eyebrow="Easy Connections"
            title="Taxi & Transport"
            text="Rouge Residence is exceptionally well connected. A city bus stop, the main bus station and several taxi options are all within easy reach."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] bg-[#5d171b] p-8 text-white md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                Just Outside Koral Tower
              </p>
              <h3 className="mt-3 text-3xl font-semibold">
                City Bus 7C · About 1 Minute Away
              </h3>
              <p className="mt-5 leading-7 text-white/80">
                The nearest city bus stop is practically just below Koral
                Tower. Simply head downstairs and the 7C stop is approximately
                one minute away on foot.
              </p>
              <p className="mt-4 leading-7 text-white/80">
                Line 7C operates on the route{" "}
                <strong>Kalabri → City Center → Kalabri</strong>.
              </p>
              <a
                href="https://trafikurban-pr.com/2022/orari-dhe-linjat/"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex rounded-full bg-white px-7 py-3 text-sm font-medium text-[#5d171b]"
              >
                View Official Bus Schedule
              </a>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-[#dfd1c8]">
              <Image
                src="/images/bus-stop-map.webp"
                alt="Map showing the nearby 7C bus stop"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <details className="group mt-5 overflow-hidden rounded-[28px] border border-[#dfd1c8]">
            <summary className="flex cursor-pointer list-none items-center justify-between p-7 md:p-9">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                  City Transport
                </p>
                <h3 className="mt-2 text-3xl font-semibold">Line 7C Schedule</h3>
              </div>
              <span className="rounded-full border border-[#8c1018] px-4 py-2 text-sm text-[#8c1018]">
                <span className="group-open:hidden">Show</span>
                <span className="hidden group-open:inline">Hide</span>
              </span>
            </summary>
            <Image
              src="/images/bus-7c-schedule.webp"
              alt="Trafiku Urban Line 7C schedule"
              width={2048}
              height={945}
              className="h-auto w-full border-t border-[#e8ddd5]"
            />
          </details>

          <div className="mt-5 flex flex-col justify-between gap-6 rounded-[28px] border border-[#dfd1c8] p-8 md:flex-row md:items-end md:p-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                Regional & Intercity Travel
              </p>
              <h3 className="mt-3 text-3xl font-semibold">
                Main Bus Station · About 3–4 Minutes Away
              </h3>
              <p className="mt-4 max-w-3xl leading-7 text-[#735f58]">
                Prishtina&apos;s main bus station is only a few minutes from
                Rouge Residence and is convenient for intercity travel and
                airport transport connections.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Prishtina+Bus+Station"
              target="_blank"
              rel="noreferrer"
              className={`${btnPrimary} shrink-0`}
            >
              Open in Google Maps
            </a>
          </div>

          <div className="mt-16">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
              Door-to-Door Transport
            </p>
            <h3 className="mt-3 text-4xl font-semibold">Taxi Services in Prishtina</h3>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {taxiServices.map((taxi) => (
                <div
                  key={taxi.name}
                  className="flex flex-col justify-between rounded-[28px] border border-[#dfd1c8] bg-[#f8f4f0] p-7"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#a06b58]">
                      {taxi.subtitle}
                    </p>
                    <h4 className="mt-3 text-3xl font-semibold">{taxi.name}</h4>
                    <p className="mt-3 leading-7 text-[#735f58]">{taxi.description}</p>
                  </div>
                  <div className="mt-7 flex flex-col gap-3">
                    <a href={`tel:${taxi.phone}`} className={btnPrimary}>
                      <Icon name="phone" className="h-4 w-4" />
                      Call {taxi.phoneLabel}
                    </a>
                    {taxi.website && (
                      <a href={taxi.website} target="_blank" rel="noreferrer" className={btnOutline}>
                        {taxi.button}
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
          <SectionHeading eyebrow="Everything Close By" title="Nearby Essentials" />

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] bg-[#5d171b] p-8 text-white md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                Closest Supermarket
              </p>
              <h3 className="mt-3 text-4xl font-semibold">Viva Fresh Store</h3>
              <p className="mt-2 text-lg text-[#f2cdbd]">
                About 1 minute from Rouge Residence
              </p>
              <p className="mt-5 leading-7 text-white/80">
                Exit through the main entrance, go straight down toward the
                parking area and keep to the right. The large Viva Fresh
                supermarket is practically just below the building.
              </p>
              <div className="mt-7 inline-flex rounded-full bg-white/10 px-5 py-3 text-sm">
                Open until 11:00 PM
              </div>
            </div>

            <div className="rounded-[28px] bg-[#2a1012] p-8 text-white md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/55">
                Open 24/7
              </p>
              <h3 className="mt-3 text-4xl font-semibold">HIB Petrol · Dardha Complex</h3>
              <p className="mt-2 text-lg text-[#f2cdbd]">About 2–3 minutes away</p>
              <p className="mt-5 leading-7 text-white/75">
                A useful option at any hour for a convenience market, ATM, fuel
                and essential late-night needs.
              </p>
              <div className="mt-7 inline-flex rounded-full bg-white/10 px-5 py-3 text-sm">
                Open 24 hours
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {nearbyEssentials
              .filter((place) => !place.name.startsWith("HIB"))
              .map((place) => (
                <div key={place.name} className="rounded-[28px] border border-[#e2d5cc] bg-white p-7">
                  <p className="text-xs uppercase tracking-[0.28em] text-[#9e6250]">
                    {place.type}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{place.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#f6f1ec] px-4 py-2 text-xs font-medium text-[#8c1018]">
                      {place.distance}
                    </span>
                    <span className="rounded-full bg-[#f6f1ec] px-4 py-2 text-xs font-medium text-[#735f58]">
                      {place.hours}
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-6 text-[#735f58]">{place.description}</p>
                  <div className="mt-5 border-t border-[#ded0c7] pt-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#a06b58]">
                      How to get there
                    </p>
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
          <SectionHeading light eyebrow="Emergency" title="Important Numbers" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "General Emergency", number: "112" },
              { label: "Police", number: "192" },
              { label: "Ambulance", number: "194" },
              { label: "Fire Brigade", number: "193" },
            ].map((item) => (
              <a
                key={item.number}
                href={`tel:${item.number}`}
                className="rounded-2xl bg-white/10 p-5 transition hover:bg-white/15"
              >
                <p className="text-sm text-white/60">{item.label}</p>
                <p className="mt-1 font-display text-4xl font-semibold">{item.number}</p>
              </a>
            ))}
          </div>

          <div className="mt-8 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-2">
            <div>
              <p className="text-sm text-white/50">Your address in case of emergency</p>
              <p className="mt-2 text-lg font-medium">
                Koral Tower I · Entrance B · 2nd Floor · Apartment No. 2 · Prishtina
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-sm text-white/50">Your host</p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-lg font-medium text-[#f2cdbd]"
              >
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
            <p className="font-display text-2xl font-semibold tracking-[0.2em]">
              ROUGE RESIDENCE
            </p>
            <p className="mt-2 text-xs tracking-[0.3em] text-white/50">
              KORAL TOWER · PRISHTINA
            </p>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">
              Thank you for choosing Rouge Residence. We wish you a wonderful
              stay.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Guide</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-white/75">
              {cards.map((card) => (
                <li key={card.href}>
                  <a href={card.href} className="hover:text-[#f2cdbd]">
                    {card.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Contact</p>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Koral Tower I, Entrance B
              <br />
              2nd Floor, Apartment No. 2
              <br />
              Prishtina, Kosovo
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
        <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Rouge Residence · Prishtina
        </p>
      </footer>

    </main>
  );
}
