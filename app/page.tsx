const cards = [
  {
    title: "Apartment Guide",
    text: "Wi-Fi, house rules, smart lock, check-out and apartment information.",
    href: "#apartment",
  },
  {
    title: "Self Check-In",
    text: "Simple step-by-step instructions for finding and entering the apartment.",
    href: "#checkin",
  },
  {
    title: "Food & Delivery",
    text: "Popular restaurants, pizza, delivery contacts and local recommendations.",
    href: "#food",
  },
  {
    title: "Explore Prishtina",
    text: "Discover landmarks, attractions, shopping and beautiful places in the city.",
    href: "#explore",
  },
  {
    title: "Taxi & Transport",
    text: "City bus 7C, taxi services, main bus station and useful transport links.",
    href: "#transport",
  },
  {
    title: "Shopping & Essentials",
    text: "Supermarkets, pharmacy, bakery, ATM and useful places just minutes away.",
    href: "#shopping",
  },
  {
    title: "Emergency",
    text: "Important emergency numbers, your exact address and host contact.",
    href: "#emergency",
  },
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
    image: "/Find Entrance B.png",
  },
  {
    number: "02",
    title: "Take the Elevator",
    text: "After entering the building, use the elevator to reach the apartment.",
    image: "/Take the Elevator.png",
  },
  {
    number: "03",
    title: "Select the 2nd Floor",
    text: "Inside the elevator, select the 2nd Floor.",
    image: "/Select the 2nd Floor .png",
  },
  {
    number: "04",
    title: "Find Apartment No. 2",
    text: "After leaving the elevator, follow the corridor to Apartment No. 2.",
    image: "/find apartment no.2.png.jpeg",
  },
  {
    number: "05",
    title: "Locate the Smart Lock",
    text: "Rouge Residence uses a digital smart lock. No physical key is required for check-in.",
    image: "/Locate the smart lock.png.jpeg",
  },
  {
    number: "06",
    title: "Activate the Keypad",
    text: "Gently touch the keypad to wake up and activate the smart lock.",
    image: "/Locate the smart lock.png.jpeg",
  },
  {
    number: "07",
    title: "Enter Your Private Access Code",
    text: "Enter the temporary access code sent to you privately by the host.",
    image: "/enter your private access code.png.jpeg",
  },
  {
    number: "08",
    title: "Confirm & Wait",
    text: "Press the confirmation symbol and wait until you hear the smart lock unlock the door.",
    image: "/WhatsApp Image 2026-07-31 at 1.33.39 AM.jpeg",
  },
  {
    number: "09",
    title: "Open the Door",
    text: "Once the lock has opened, simply push the door and enter Rouge Residence.",
    image: "/open the door.png.jpeg",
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
    image: "/Mother-Teresa.png",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Mother+Teresa+Square+Prishtina",
  },
  {
    name: "NEWBORN Monument",
    category: "Landmark · Modern History",
    description:
      "One of Kosovo's most recognizable landmarks and one of the most popular places for visitors to take photos in Prishtina.",
    time: "Approx. 8–10 min drive",
    image: "/Newborn-png.jpg",
    maps:
      "https://www.google.com/maps/search/?api=1&query=NEWBORN+Monument+Prishtina",
  },
  {
    name: "Bill Clinton Memorial",
    category: "Landmark · Modern History",
    description:
      "A well-known Prishtina landmark on Bill Clinton Boulevard featuring the statue of former U.S. President Bill Clinton.",
    time: "Approx. 5–8 min drive",
    image: "/bill-clinton-memorial.png",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Bill+Clinton+Statue+Prishtina",
  },
  {
    name: "National Library of Kosovo",
    category: "Architecture & Culture",
    description:
      "One of Prishtina's most distinctive buildings, famous for its unique architecture and cultural importance.",
    time: "Approx. 8–12 min drive",
    image: "/National-Library.png",
    maps:
      "https://www.google.com/maps/search/?api=1&query=National+Library+of+Kosovo",
  },
  {
    name: "Cathedral of Saint Mother Teresa",
    category: "Architecture",
    description:
      "A major city landmark with impressive architecture near Prishtina's main boulevard.",
    time: "Approx. 8–12 min drive",
    image: "/Mother-Teresa-Cathedral.png",
    maps:
      "https://www.google.com/maps/search/?api=1&query=Cathedral+Saint+Mother+Teresa+Prishtina",
  },
  {
    name: "Germia Park",
    category: "Nature & Relax",
    description:
      "A large green area ideal for walking, running and relaxing away from the busy city center.",
    time: "Approx. 15–20 min drive",
    image: "/Germia-Park.png",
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
    image: "/KOSOVO-PRISTINA-old-bazaar.png",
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

export default function Home() {
  return (
    <main className="bg-[#f6f1ec] text-[#351616]">
      {/* HERO */}
      <section
        className="relative min-h-screen overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/koral-tower.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />

        <nav className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-6 md:px-12 lg:px-16">
          <div>
            <p className="text-lg font-semibold tracking-[0.20em] text-white md:text-xl">
              ROUGE RESIDENCE
            </p>

            <p className="mt-1 text-[10px] tracking-[0.38em] text-white/70">
              KORAL TOWER
            </p>
          </div>

          <div className="hidden items-center gap-7 text-sm text-white/90 md:flex">
            <a href="#apartment" className="transition hover:text-[#efc4b3]">
              Apartment
            </a>

            <a href="#checkin" className="transition hover:text-[#efc4b3]">
              Check-In
            </a>

            <a href="#food" className="transition hover:text-[#efc4b3]">
              Food
            </a>

            <a href="#explore" className="transition hover:text-[#efc4b3]">
              Explore
            </a>

            <a href="#transport" className="transition hover:text-[#efc4b3]">
              Transport
            </a>

            <a href="#shopping" className="transition hover:text-[#efc4b3]">
              Essentials
            </a>

            <a href="#emergency" className="transition hover:text-[#efc4b3]">
              Emergency
            </a>
          </div>
        </nav>

        <div className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center">
          <div className="max-w-4xl pt-20">
            <p className="mb-5 text-xs uppercase tracking-[0.45em] text-white/80 md:text-sm">
              Koral Tower · Prishtina
            </p>

            <h1 className="mb-6 text-5xl font-semibold leading-[0.95] tracking-tight text-white md:text-7xl lg:text-8xl">
              Welcome to
              <span className="mt-3 block text-[#f2cdbd]">
                Rouge Residence
              </span>
            </h1>

            <p className="mx-auto mb-9 max-w-2xl text-base leading-7 text-white/85 md:text-lg">
              Your elegant stay in Prishtina. Everything you need for your
              apartment, dining, transport and city experience in one place.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#guide"
                className="rounded-full bg-[#8c1018] px-8 py-4 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#a5141e]"
              >
                Explore Guest Guide
              </a>

              <a
                href="https://wa.me/38345397952"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/60 bg-black/20 px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-[#561619]"
              >
                Contact Host
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* GUEST GUIDE */}
      <section id="guide" className="px-6 py-20 md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[#9e6250]">
              Everything you need
            </p>

            <h2 className="text-4xl font-semibold md:text-5xl">
              Your Guest Guide
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#735f58]">
              Everything you need for an easy, comfortable and memorable stay
              at Rouge Residence.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, index) => (
              <a
                key={card.title}
                href={card.href}
                className="group rounded-[28px] border border-[#dfd1c8] bg-white p-7 shadow-[0_10px_35px_rgba(77,33,28,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(77,33,28,0.12)]"
              >
                <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-full bg-[#8c1018] text-sm font-semibold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="mb-3 text-2xl font-semibold">{card.title}</h3>

                <p className="leading-7 text-[#78645d]">{card.text}</p>

                <p className="mt-7 text-sm font-medium text-[#8c1018]">
                  Explore →
                </p>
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
          <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
            Rouge Residence
          </p>

          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
            Apartment Guide
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-[28px] bg-[#f7f2ee] p-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                Wi-Fi
              </p>

              <h3 className="mt-2 text-2xl font-semibold">Rouge Residence</h3>

              <p className="mt-4 text-[#735f58]">Password</p>

              <p className="mt-1 text-xl font-semibold tracking-[0.15em] text-[#8c1018]">
                87654321
              </p>
            </div>

            <div className="rounded-[28px] bg-[#f7f2ee] p-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                Check-out
              </p>

              <h3 className="mt-2 text-3xl font-semibold">11:00 AM</h3>

              <p className="mt-4 leading-7 text-[#735f58]">
                Collect your belongings, close the windows, switch off
                unnecessary lights and secure the entrance door.
              </p>
            </div>

            <div className="rounded-[28px] bg-[#5d171b] p-7 text-white">
              <p className="text-xs uppercase tracking-[0.3em] text-white/65">
                Smart Door Access
              </p>

              <h3 className="mt-2 text-2xl font-semibold">
                Private Digital Code
              </h3>

              <p className="mt-4 leading-7 text-white/75">
                Your access code is valid only during your reservation and
                automatically expires after your scheduled check-out.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[28px] border border-[#e2d5cc] p-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                Apartment Address
              </p>

              <h3 className="mt-3 text-2xl font-semibold">Koral Tower I</h3>

              <div className="mt-5 space-y-2 leading-7 text-[#735f58]">
                <p>Entrance B</p>
                <p>2nd Floor</p>
                <p>Apartment No. 2</p>
                <p>Prishtina, Kosovo</p>
              </div>
            </div>

            <div className="rounded-[28px] border border-[#e2d5cc] p-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                Need Help?
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                Contact Your Host
              </h3>

              <a
                href="https://wa.me/38345397952"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full bg-[#8c1018] px-7 py-3 text-sm font-medium text-white"
              >
                WhatsApp +383 45 397 952
              </a>
            </div>
          </div>

          <div className="mt-5 rounded-[28px] bg-[#f7f2ee] p-7 md:p-9">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
              Please Respect
            </p>

            <h3 className="mb-8 mt-2 text-3xl font-semibold">House Rules</h3>

            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              {houseRules.map((rule) => (
                <div
                  key={rule.title}
                  className="border-b border-[#ddcfc5] pb-5"
                >
                  <h4 className="mb-2 text-lg font-semibold">{rule.title}</h4>
                  <p className="leading-6 text-[#735f58]">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SELF CHECK-IN */}
      <section
        id="checkin"
        className="bg-[#f6f1ec] px-6 py-20 md:px-12 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
              Simple Self Check-In
            </p>

            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
              How to Enter Rouge Residence
            </h2>

            <p className="mt-5 leading-7 text-[#735f58]">
              Follow these simple steps from Entrance B all the way to your
              apartment. Your private access code will be sent to you directly
              before check-in.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {checkInSteps.map((step) => (
              <article
                key={step.number}
                className="overflow-hidden rounded-[30px] border border-[#dfd1c8] bg-white shadow-[0_12px_35px_rgba(77,33,28,0.06)]"
              >
                <div
                  className="relative h-[260px] bg-[#e9ded7] bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${step.image}')`,
                  }}
                >
                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#8c1018] text-sm font-semibold text-white shadow-lg">
                    {step.number}
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-semibold">{step.title}</h3>

                  <p className="mt-4 leading-7 text-[#735f58]">
                    {step.text}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-[30px] bg-[#5d171b] p-8 text-white md:p-10">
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

            <div className="mt-6 rounded-[22px] bg-white/10 p-5">
              <p className="font-medium">
                After check-out, your access code automatically expires and can
                no longer be used to enter the apartment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOD */}
      <section
        id="food"
        className="bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
            Eat & Enjoy
          </p>

          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
            Food & Delivery
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#735f58]">
            A selection of our recommended food choices in Prishtina. Many
            offer delivery directly to Rouge Residence.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant.name}
                className="rounded-[30px] border border-[#dfd1c8] bg-[#f8f4f0] p-7"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-[#a06b58]">
                  {restaurant.type}
                </p>

                <h3 className="mt-3 text-3xl font-semibold">
                  {restaurant.name}
                </h3>

                <p className="mt-4 leading-7 text-[#735f58]">
                  {restaurant.description}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={restaurant.menu}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-[#8c1018] px-6 py-3 text-center text-sm font-medium text-white"
                  >
                    {restaurant.button}
                  </a>

                  {restaurant.phone && (
                    <a
                      href={`tel:${restaurant.phone}`}
                      className="rounded-full border border-[#8c1018] px-6 py-3 text-center text-sm font-medium text-[#8c1018]"
                    >
                      Call {restaurant.phoneLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE */}
      <section
        id="explore"
        className="bg-[#f6f1ec] px-6 py-20 md:px-12 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
              Discover the City
            </p>

            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
              Explore Prishtina
            </h2>

            <p className="mx-auto mt-4 max-w-3xl leading-7 text-[#735f58]">
              Discover popular attractions, landmarks, shopping destinations
              and relaxing places during your stay.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {attractions.map((place) => (
              <article
                key={place.name}
                className="overflow-hidden rounded-[30px] border border-[#e5d7ce] bg-white"
              >
                <div
                  className="relative h-[260px] bg-cover bg-center md:h-[320px]"
                  style={{ backgroundImage: `url('${place.image}')` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                      {place.category}
                    </p>

                    <h3 className="mt-2 text-3xl font-semibold text-white">
                      {place.name}
                    </h3>
                  </div>
                </div>

                <div className="p-7">
                  <p className="leading-7 text-[#735f58]">
                    {place.description}
                  </p>

                  <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#dfd2c9] pt-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#a06b58]">
                        From Rouge Residence
                      </p>

                      <p className="mt-1 font-semibold">{place.time}</p>
                    </div>

                    <a
                      href={place.maps}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[#8c1018] px-6 py-3 text-center text-sm font-medium text-white"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPORT */}
      <section
        id="transport"
        className="bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
            Easy Connections
          </p>

          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
            Taxi & Transport
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#735f58]">
            Rouge Residence is exceptionally well connected. A city bus stop,
            the main bus station and several taxi options are all within easy
            reach.
          </p>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[30px] bg-[#5d171b] p-8 text-white md:p-10">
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
                <strong>
                  Kalabri → City Center → Kalabri
                </strong>
                .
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

            <div className="overflow-hidden rounded-[30px] border border-[#dfd1c8]">
              <img
                src="/bus-stop-map.png"
                alt="Map showing nearby 7C bus stop"
                className="h-full min-h-[360px] w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-[30px] border border-[#dfd1c8]">
            <div className="p-7 md:p-9">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
                City Transport
              </p>

              <h3 className="mt-2 text-3xl font-semibold">
                Line 7C Schedule
              </h3>
            </div>

            <img
              src="/bus-7c-schedule.png"
              alt="Trafiku Urban Line 7C schedule"
              className="w-full border-t border-[#e8ddd5]"
            />
          </div>

          <div className="mt-5 rounded-[30px] border border-[#dfd1c8] p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9e6250]">
              Regional & Intercity Travel
            </p>

            <h3 className="mt-3 text-3xl font-semibold">
              Main Bus Station · About 3–4 Minutes Away
            </h3>

            <p className="mt-5 max-w-3xl leading-7 text-[#735f58]">
              Prishtina&apos;s main bus station is only a few minutes from
              Rouge Residence and is convenient for intercity travel and
              airport transport connections.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Prishtina+Bus+Station"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex rounded-full bg-[#8c1018] px-7 py-3 text-sm font-medium text-white"
            >
              Open Main Bus Station
            </a>
          </div>

          <div className="mt-16">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
              Door-to-Door Transport
            </p>

            <h3 className="mt-3 text-4xl font-semibold">
              Taxi Services in Prishtina
            </h3>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {taxiServices.map((taxi) => (
                <div
                  key={taxi.name}
                  className="flex flex-col justify-between rounded-[30px] border border-[#dfd1c8] bg-[#f8f4f0] p-7"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#a06b58]">
                      {taxi.subtitle}
                    </p>

                    <h4 className="mt-3 text-3xl font-semibold">
                      {taxi.name}
                    </h4>

                    <p className="mt-4 leading-7 text-[#735f58]">
                      {taxi.description}
                    </p>
                  </div>

                  <div className="mt-8 space-y-3">
                    <a
                      href={`tel:${taxi.phone}`}
                      className="block rounded-full bg-[#8c1018] px-6 py-3 text-center text-sm font-medium text-white"
                    >
                      Call {taxi.phoneLabel}
                    </a>

                    {taxi.website && (
                      <a
                        href={taxi.website}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-full border border-[#8c1018] px-6 py-3 text-center text-sm font-medium text-[#8c1018]"
                      >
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
      <section
        id="shopping"
        className="bg-[#f6f1ec] px-6 py-20 md:px-12 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[#9e6250]">
            Everything Close By
          </p>

          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
            Nearby Essentials
          </h2>

          <div className="mt-12 rounded-[32px] bg-[#5d171b] p-8 text-white md:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              Closest Supermarket
            </p>

            <h3 className="mt-3 text-4xl font-semibold">
              Viva Fresh Store
            </h3>

            <p className="mt-3 text-lg text-[#f2cdbd]">
              About 1 minute from Rouge Residence
            </p>

            <p className="mt-5 max-w-3xl leading-7 text-white/80">
              Exit through the main entrance, go straight down toward the
              parking area and keep to the right. The large Viva Fresh
              supermarket is practically just below the building.
            </p>

            <div className="mt-7 inline-flex rounded-full bg-white/10 px-5 py-3 text-sm">
              Open until 11:00 PM
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {nearbyEssentials.map((place) => (
              <div
                key={place.name}
                className="rounded-[30px] border border-[#e2d5cc] bg-white p-7"
              >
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

                <p className="mt-5 leading-7 text-[#735f58]">
                  {place.description}
                </p>

                <div className="mt-6 border-t border-[#ded0c7] pt-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#a06b58]">
                    How to get there
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#735f58]">
                    {place.directions}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-[30px] bg-[#2f1012] p-8 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-white/55">
              Open 24/7
            </p>

            <h3 className="mt-3 text-3xl font-semibold">
              HIB Petrol · Dardha Complex
            </h3>

            <p className="mt-4 max-w-3xl leading-7 text-white/75">
              A useful option at any hour for a convenience market, ATM, fuel
              and essential late-night needs.
            </p>
          </div>
        </div>
      </section>

      {/* EMERGENCY */}
      <section
        id="emergency"
        className="bg-white px-6 py-20 md:px-12 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-7xl rounded-[30px] bg-[#2f1012] p-7 text-white md:p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-white/55">
            Emergency
          </p>

          <h3 className="mb-7 mt-3 text-3xl font-semibold">
            Important Numbers
          </h3>

          <div className="grid gap-4 sm:grid-cols-3">
            <a href="tel:192" className="rounded-2xl bg-white/10 p-5">
              <p className="text-sm text-white/60">Police</p>
              <p className="mt-1 text-3xl font-semibold">192</p>
            </a>

            <a href="tel:194" className="rounded-2xl bg-white/10 p-5">
              <p className="text-sm text-white/60">Ambulance</p>
              <p className="mt-1 text-3xl font-semibold">194</p>
            </a>

            <a href="tel:193" className="rounded-2xl bg-white/10 p-5">
              <p className="text-sm text-white/60">Fire Brigade</p>
              <p className="mt-1 text-3xl font-semibold">193</p>
            </a>
          </div>

          <div className="mt-7 border-t border-white/10 pt-7">
            <p className="text-sm text-white/50">
              Your address in case of emergency
            </p>

            <p className="mt-2 text-lg font-medium">
              Koral Tower I · Entrance B · 2nd Floor · Apartment No. 2 ·
              Prishtina
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#210b0d] px-6 py-12 text-center text-white">
        <p className="text-lg font-semibold tracking-[0.2em]">
          ROUGE RESIDENCE
        </p>

        <p className="mt-2 text-xs tracking-[0.3em] text-white/50">
          KORAL TOWER · PRISHTINA
        </p>

        <p className="mt-5 text-sm text-white/60">
          Thank you for choosing Rouge Residence. We wish you a wonderful stay.
        </p>
      </footer>
    </main>
  );
}