import React, { useEffect, useState } from "react";

const BikeDetails = () => {
  const [currentBike, setCurrentBike] = useState(0);

  const bikes = [
    {
      brand: "Royal Enfield",
      model: "Classic 350",
      category: "Modern Classic",
      price: "₹699",
      image:
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "Yamaha",
      model: "MT-15",
      category: "Street Fighter",
      price: "₹599",
      image:
        "https://images.unsplash.com/photo-1558980664-10ea7e84e1a3?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "KTM",
      model: "Duke 390",
      category: "Performance",
      price: "₹899",
      image:
        "https://images.unsplash.com/photo-1558980394-0c7f0b3e3b6d?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "Bajaj",
      model: "Pulsar NS200",
      category: "Street Performance",
      price: "₹549",
      image:
        "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "Honda",
      model: "CB350",
      category: "Roadster",
      price: "₹749",
      image:
        "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "TVS",
      model: "Apache RTR 200",
      category: "Sport Naked",
      price: "₹579",
      image:
        "https://images.unsplash.com/photo-1580310614729-ccd69652491d?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "BMW",
      model: "G 310 R",
      category: "Premium Street",
      price: "₹1,299",
      image:
        "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "Jawa",
      model: "42",
      category: "Classic Roadster",
      price: "₹649",
      image:
        "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "Hero",
      model: "Xtreme 160R",
      category: "Urban Sport",
      price: "₹499",
      image:
        "https://images.unsplash.com/photo-1619771914272-e3c1d8c5b5b8?auto=format&fit=crop&w=2200&q=90",
    },
    {
      brand: "Suzuki",
      model: "Gixxer SF",
      category: "Sport Touring",
      price: "₹679",
      image:
        "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=2200&q=90",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBike((prev) => (prev + 1) % bikes.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const bike = bikes[currentBike];

  return (
    <>
      {/* ================= BIKE DETAILS — SECTION 01 ================= */}

      <section className="relative min-h-screen overflow-hidden bg-[#050705] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(163,230,53,0.08),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-screen max-w-[1700px] flex-col justify-center px-5 py-20 sm:px-8 lg:px-12">
          {/* HEADER */}

          <div className="mb-10 flex items-end justify-between gap-8">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.45em] text-orange-400">
                  RK Rental / Bikes
                </span>
              </div>

              <h1 className="text-2xl font-black leading-[0.8] tracking-[-0.09em] sm:text-8xl lg:text-[8rem]">
                FIND YOUR
                <span className="block text-orange-400">PERFECT RIDE.</span>
              </h1>
            </div>

            <div className="hidden text-right sm:block">
              <p className="font-mono text-[9px] text-gray-600">
                10 PREMIUM BRANDS
              </p>

              <p className="mt-2 font-mono text-[9px] text-orange-400">
                AUTO CHANGING
              </p>
            </div>
          </div>

          {/* MAIN SHOWCASE */}

          <div className="relative grid min-h-[620px] overflow-hidden border border-white/[0.08] bg-[#0a0d0a] lg:grid-cols-[0.72fr_1.28fr]">
            {/* LEFT CONTENT */}

            <div className="relative z-10 flex flex-col justify-between border-b border-white/[0.08] p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
              <div>
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-full w-full animate-ping bg-orange-400" />
                    <span className="relative h-2 w-2 bg-orange-400" />
                  </span>

                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Live Bike Showcase
                  </span>
                </div>

                <div
                  key={currentBike}
                  className="mt-12 animate-[fadeIn_0.7s_ease-out]"
                >
                  <p className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-600">
                    {bike.category}
                  </p>

                  <h2 className="mt-5 text-5xl font-black leading-[0.82] tracking-[-0.08em] sm:text-7xl">
                    {bike.brand}

                    <span className="block text-gray-600">{bike.model}</span>
                  </h2>

                  <p className="mt-7 max-w-sm text-xs leading-7 text-gray-500">
                    Premium motorcycle available for flexible rental periods.
                    Choose your machine and make every journey memorable.
                  </p>
                </div>
              </div>

              {/* PRICE */}

              <div className="mt-12 grid grid-cols-2 border-t border-white/[0.08]">
                <div className="border-r border-white/[0.08] py-7">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Starting From
                  </p>

                  <p className="mt-3 text-3xl font-black text-orange-400">
                    {bike.price}
                    <span className="ml-1 text-[9px] font-normal text-gray-600">
                      /day
                    </span>
                  </p>
                </div>

                <div className="py-7 pl-7">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Rental Period
                  </p>

                  <p className="mt-3 text-3xl font-black">
                    1–30
                    <span className="ml-1 text-[9px] font-normal text-gray-600">
                      days
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}

            <div className="relative min-h-[500px] overflow-hidden">
              <img
                key={currentBike}
                src={bike.image}
                alt={`${bike.brand} ${bike.model}`}
                className="absolute inset-0 h-full w-full object-cover animate-[bikeImage_0.8s_ease-out]"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#050705]/80 via-transparent to-transparent" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

              {/* BRAND TAG */}

              <div
                key={`brand-${currentBike}`}
                className="absolute left-7 top-7 animate-[fadeIn_0.7s_ease-out] sm:left-10 sm:top-10"
              >
                <div className="border border-white/20 bg-black/40 px-5 py-4 backdrop-blur-xl">
                  <p className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-500">
                    Brand
                  </p>

                  <p className="mt-1 text-sm font-black">{bike.brand}</p>
                </div>
              </div>

              {/* NUMBER */}

              <div className="absolute right-7 top-5 select-none text-[8rem] font-black leading-none text-white/[0.08] sm:right-10 sm:text-[12rem]">
                {String(currentBike + 1).padStart(2, "0")}
              </div>

              {/* BOTTOM */}

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
                <div className="flex flex-wrap items-end justify-between gap-8">
                  <div
                    key={`title-${currentBike}`}
                    className="animate-[fadeIn_0.7s_ease-out]"
                  >
                    <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                      Now Showing
                    </p>

                    <h3 className="mt-3 text-4xl font-black tracking-[-0.07em] sm:text-6xl">
                      {bike.model}
                    </h3>
                  </div>

                  <button
                    type="button"
                    className="group flex items-center gap-5 bg-orange-400 px-6 py-4 text-[8px] font-black uppercase tracking-[0.2em] text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.25)]"
                  >
                    Explore Bike
                    <span className="flex h-9 w-9 items-center justify-center bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BRAND INDICATORS */}

          <div className="border-x border-b border-white/[0.08] bg-[#080a08]">
            <div className="flex overflow-x-auto">
              {bikes.map((item, index) => (
                <button
                  key={item.brand}
                  type="button"
                  onClick={() => setCurrentBike(index)}
                  className={`min-w-[145px] border-r border-white/[0.06] px-5 py-6 transition-all duration-500 ${
                    currentBike === index
                      ? "bg-orange-400 text-gray-950"
                      : "text-gray-600 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className="block text-[8px] font-black uppercase tracking-[0.15em]">
                    {item.brand}
                  </span>

                  <span className="mt-2 block font-mono text-[7px] opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* PROGRESS */}

          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-1.5">
              {bikes.map((_, index) => (
                <span
                  key={index}
                  className={`h-1 transition-all duration-500 ${
                    currentBike === index
                      ? "w-10 bg-orange-400"
                      : "w-3 bg-white/10"
                  }`}
                />
              ))}
            </div>

            <p className="font-mono text-[8px] uppercase tracking-[0.25em] text-gray-600">
              Changing every 3 seconds
            </p>
          </div>
        </div>
      </section>
      {/* =========================================================
   BIKE DETAILS — SECTION 02
   ONE BRAND / 10 BIKES / HORIZONTAL SCROLL
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#070907] py-24 text-white">
        {/* Background */}
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-400/[0.05] blur-[160px]" />

        <div className="relative mx-auto max-w-[1750px]">
          {/* ================= HEADER ================= */}

          <div className="mb-12 flex flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-12">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.45em] text-orange-400">
                  RK Rental / Royal Enfield
                </span>

                <span className="border border-white/10 px-3 py-1 text-[7px] font-black tracking-[0.25em] text-gray-500">
                  SECTION 02
                </span>
              </div>

              <h2 className="text-5xl font-black leading-[0.82] tracking-[-0.08em] sm:text-7xl lg:text-8xl">
                ROYAL
                <span className="text-gray-600"> ENFIELD</span>
                <span className="block text-orange-400">COLLECTION.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                  10 Bikes Available
                </p>

                <p className="font-mono text-[8px] text-orange-400">
                  ₹699 / DAY STARTING
                </p>
              </div>

              <p className="text-xs leading-7 text-gray-600">
                Choose your perfect Royal Enfield. Compare rental duration, fuel
                requirements, mileage, security deposit and daily pricing before
                booking.
              </p>
            </div>
          </div>

          {/* ================= SCROLL CONTROLS ================= */}

          <div className="mb-5 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse bg-orange-400" />

              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                Swipe / Scroll to explore
              </span>
            </div>

            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("royal-enfield-bikes")
                    ?.scrollBy({ left: -500, behavior: "smooth" })
                }
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-lg text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("royal-enfield-bikes")
                    ?.scrollBy({ left: 500, behavior: "smooth" })
                }
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-lg text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                →
              </button>
            </div>
          </div>

          {/* ================= HORIZONTAL BIKE COLLECTION ================= */}

          <div
            id="royal-enfield-bikes"
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 scrollbar-none sm:px-8 lg:px-12"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {[
              {
                name: "Classic 350",
                type: "Modern Classic",
                price: "₹699",
                km: "35 KM/L",
                fuel: "Petrol",
                engine: "349 CC",
                deposit: "₹3,000",
                image:
                  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Hunter 350",
                type: "Urban Roadster",
                price: "₹749",
                km: "36 KM/L",
                fuel: "Petrol",
                engine: "349 CC",
                deposit: "₹3,000",
                image:
                  "https://images.unsplash.com/photo-1558980664-10ea7e84e1a3?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Meteor 350",
                type: "Cruiser",
                price: "₹799",
                km: "35 KM/L",
                fuel: "Petrol",
                engine: "349 CC",
                deposit: "₹3,500",
                image:
                  "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Bullet 350",
                type: "Classic",
                price: "₹699",
                km: "37 KM/L",
                fuel: "Petrol",
                engine: "349 CC",
                deposit: "₹3,000",
                image:
                  "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Continental GT",
                type: "Cafe Racer",
                price: "₹999",
                km: "27 KM/L",
                fuel: "Petrol",
                engine: "648 CC",
                deposit: "₹5,000",
                image:
                  "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Interceptor 650",
                type: "Roadster",
                price: "₹1,099",
                km: "25 KM/L",
                fuel: "Petrol",
                engine: "648 CC",
                deposit: "₹5,000",
                image:
                  "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Super Meteor 650",
                type: "Cruiser",
                price: "₹1,199",
                km: "23 KM/L",
                fuel: "Petrol",
                engine: "648 CC",
                deposit: "₹5,500",
                image:
                  "https://images.unsplash.com/photo-1580310614729-ccd69652491d?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Himalayan 450",
                type: "Adventure",
                price: "₹1,099",
                km: "30 KM/L",
                fuel: "Petrol",
                engine: "452 CC",
                deposit: "₹5,000",
                image:
                  "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Scram 411",
                type: "Adventure",
                price: "₹899",
                km: "29 KM/L",
                fuel: "Petrol",
                engine: "411 CC",
                deposit: "₹4,000",
                image:
                  "https://images.unsplash.com/photo-1619771914272-e3c1d8c5b5b8?auto=format&fit=crop&w=1200&q=90",
              },
              {
                name: "Shotgun 650",
                type: "Custom",
                price: "₹1,099",
                km: "22 KM/L",
                fuel: "Petrol",
                engine: "648 CC",
                deposit: "₹5,500",
                image:
                  "https://images.unsplash.com/photo-1558980394-0c7f0b3e3b6d?auto=format&fit=crop&w=1200&q=90",
              },
            ].map((bike, index) => (
              <article
                key={bike.name}
                className="group min-w-[310px] snap-start overflow-hidden border border-white/[0.08] bg-[#0c0f0c] transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/40 hover:shadow-[0_25px_80px_rgba(0,0,0,0.35)] sm:min-w-[350px] lg:min-w-[380px]"
              >
                {/* IMAGE */}

                <div className="relative h-[270px] overflow-hidden">
                  <img
                    src={bike.image}
                    alt={bike.name}
                    className="h-full w-full object-cover grayscale-[20%] transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  {/* NUMBER */}

                  <span className="absolute right-5 top-4 text-5xl font-black text-white/[0.12]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* TYPE */}

                  <span className="absolute bottom-5 left-5 border border-white/20 bg-black/40 px-4 py-2 text-[7px] font-black uppercase tracking-[0.25em] backdrop-blur-md">
                    {bike.type}
                  </span>
                </div>

                {/* DETAILS */}

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                        Royal Enfield
                      </p>

                      <h3 className="mt-2 text-2xl font-black tracking-[-0.05em]">
                        {bike.name}
                      </h3>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        From
                      </p>

                      <p className="mt-1 text-xl font-black text-orange-400">
                        {bike.price}
                        <span className="text-[8px] text-gray-600">/day</span>
                      </p>
                    </div>
                  </div>

                  {/* SPECS */}

                  <div className="mt-6 grid grid-cols-2 border-y border-white/[0.07]">
                    <div className="border-r border-white/[0.07] py-4">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Mileage
                      </p>

                      <p className="mt-1 text-xs font-black">{bike.km}</p>
                    </div>

                    <div className="py-4 pl-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Engine
                      </p>

                      <p className="mt-1 text-xs font-black">{bike.engine}</p>
                    </div>
                  </div>

                  {/* FUEL */}

                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Fuel
                      </p>

                      <p className="mt-1 text-xs font-bold">{bike.fuel}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Security Deposit
                      </p>

                      <p className="mt-1 text-xs font-bold">{bike.deposit}</p>
                    </div>
                  </div>

                  {/* RENTAL DURATION */}

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Hourly
                      </p>

                      <p className="mt-1 text-sm font-black text-orange-400">
                        {bike.price === "₹1,199"
                          ? "₹220/hr"
                          : bike.price === "₹1,099"
                            ? "₹200/hr"
                            : bike.price === "₹999"
                              ? "₹180/hr"
                              : "₹130/hr"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Rental Limit
                      </p>

                      <p className="mt-1 text-sm font-black">Up to 30 Days</p>
                    </div>
                  </div>

                  {/* BUTTON */}

                  <button
                    type="button"
                    className="group/btn mt-6 flex w-full items-center justify-between bg-white/[0.05] px-5 py-4 text-[8px] font-black uppercase tracking-[0.25em] transition-all duration-300 hover:bg-orange-400 hover:text-gray-950"
                  >
                    View Bike Details
                    <span className="text-lg transition-transform duration-300 group-hover/btn:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* ================= BOTTOM INFO ================= */}

          <div className="mt-6 grid border border-white/[0.08] sm:grid-cols-4">
            {[
              ["₹130+", "HOURLY RENTAL"],
              ["₹699+", "DAILY RENTAL"],
              ["30 DAYS", "MAX DURATION"],
              ["24/7", "ROAD SUPPORT"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="group border-b border-white/[0.08] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:border-b-0 sm:border-r last:sm:border-r-0"
              >
                <p className="text-2xl font-black text-orange-400 group-hover:text-gray-950">
                  {value}
                </p>

                <p className="mt-2 text-[7px] font-black uppercase tracking-[0.25em] text-gray-600 group-hover:text-gray-800">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* =========================================================
   BIKE DETAILS — SECTION 03
   YAMAHA COLLECTION — 10 BIKES
   HORIZONTAL SCROLL + COMPLETE RENTAL DETAILS
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#050705] py-28 text-white">
        {/* BACKGROUND EFFECTS */}
        <div className="pointer-events-none absolute left-[-200px] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-orange-400/[0.04] blur-[150px]" />
        <div className="pointer-events-none absolute right-[-150px] top-20 h-[400px] w-[400px] rounded-full bg-white/[0.03] blur-[140px]" />

        <div className="relative mx-auto max-w-[1750px]">
          {/* ================= HEADER ================= */}

          <div className="mb-14 grid gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_420px] lg:px-12">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-16 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.45em] text-orange-400">
                  RK Rental / Yamaha
                </span>

                <span className="border border-white/10 px-3 py-1 text-[7px] font-black tracking-[0.25em] text-gray-600">
                  SECTION 03
                </span>
              </div>

              <h2 className="text-5xl font-black leading-[0.8] tracking-[-0.09em] sm:text-7xl lg:text-[8rem]">
                YAMAHA
                <span className="block text-gray-600">PERFORMANCE.</span>
              </h2>
            </div>

            <div className="self-end">
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                  Premium Collection
                </span>

                <span className="text-[8px] font-black text-orange-400">
                  10 MODELS
                </span>
              </div>

              <p className="text-xs leading-7 text-gray-500">
                From aggressive street machines to premium touring motorcycles,
                explore Yamaha bikes with transparent hourly and daily rental
                pricing.
              </p>
            </div>
          </div>

          {/* ================= TOP STRIP ================= */}

          <div className="mb-6 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center border border-orange-400/30 text-[10px] text-orange-400">
                Y
              </span>

              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.25em]">
                  Yamaha Fleet
                </p>

                <p className="mt-1 text-[7px] text-gray-600">
                  Scroll horizontally to explore
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("yamaha-collection")
                    ?.scrollBy({ left: -550, behavior: "smooth" })
                }
                className="flex h-10 w-10 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("yamaha-collection")
                    ?.scrollBy({ left: 550, behavior: "smooth" })
                }
                className="flex h-10 w-10 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                →
              </button>
            </div>
          </div>

          {/* ================= YAMAHA BIKES ================= */}

          <div
            id="yamaha-collection"
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-10 sm:px-8 lg:px-12"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {[
              {
                name: "MT-15 V2",
                type: "Street Naked",
                price: "₹599",
                hour: "₹110/hr",
                mileage: "48 KM/L",
                engine: "155 CC",
                fuel: "Petrol",
                deposit: "₹2,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1558980664-10ea7e84e1a3?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "R15 V4",
                type: "Supersport",
                price: "₹799",
                hour: "₹145/hr",
                mileage: "45 KM/L",
                engine: "155 CC",
                fuel: "Petrol",
                deposit: "₹3,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1558980394-0c7f0b3e3b6d?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "FZ-FI V3",
                type: "Street",
                price: "₹549",
                hour: "₹100/hr",
                mileage: "45 KM/L",
                engine: "149 CC",
                fuel: "Petrol",
                deposit: "₹2,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "FZ-X",
                type: "Neo Retro",
                price: "₹579",
                hour: "₹105/hr",
                mileage: "42 KM/L",
                engine: "149 CC",
                fuel: "Petrol",
                deposit: "₹2,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "R15S",
                type: "Sport Bike",
                price: "₹699",
                hour: "₹125/hr",
                mileage: "40 KM/L",
                engine: "155 CC",
                fuel: "Petrol",
                deposit: "₹3,000",
                duration: "1–21 Days",
                image:
                  "https://images.unsplash.com/photo-1580310614729-ccd69652491d?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "Aerox 155",
                type: "Maxi Scooter",
                price: "₹649",
                hour: "₹115/hr",
                mileage: "40 KM/L",
                engine: "155 CC",
                fuel: "Petrol",
                deposit: "₹2,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "FZ25",
                type: "Street Cruiser",
                price: "₹699",
                hour: "₹125/hr",
                mileage: "38 KM/L",
                engine: "249 CC",
                fuel: "Petrol",
                deposit: "₹3,000",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "MT-03",
                type: "Premium Street",
                price: "₹1,199",
                hour: "₹220/hr",
                mileage: "26 KM/L",
                engine: "321 CC",
                fuel: "Petrol",
                deposit: "₹5,000",
                duration: "1–15 Days",
                image:
                  "https://images.unsplash.com/photo-1619771914272-e3c1d8c5b5b8?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "R3",
                type: "Sport Touring",
                price: "₹1,299",
                hour: "₹240/hr",
                mileage: "25 KM/L",
                engine: "321 CC",
                fuel: "Petrol",
                deposit: "₹5,000",
                duration: "1–15 Days",
                image:
                  "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1400&q=90",
              },
              {
                name: "Tenere 700",
                type: "Adventure",
                price: "₹1,799",
                hour: "₹320/hr",
                mileage: "20 KM/L",
                engine: "689 CC",
                fuel: "Petrol",
                deposit: "₹8,000",
                duration: "1–10 Days",
                image:
                  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=90",
              },
            ].map((bike, index) => (
              <article
                key={bike.name}
                className="group min-w-[315px] snap-start overflow-hidden border border-white/[0.08] bg-[#0a0d0a] transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/40 sm:min-w-[360px] lg:min-w-[390px]"
              >
                {/* IMAGE */}

                <div className="relative h-[275px] overflow-hidden">
                  <img
                    src={bike.image}
                    alt={bike.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="bg-orange-400 px-3 py-2 text-[7px] font-black uppercase tracking-[0.2em] text-gray-950">
                      Yamaha
                    </span>

                    <span className="border border-white/20 bg-black/30 px-3 py-2 text-[7px] font-black text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5">
                    <p className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                      {bike.type}
                    </p>

                    <h3 className="mt-2 text-3xl font-black tracking-[-0.06em]">
                      {bike.name}
                    </h3>
                  </div>
                </div>

                {/* INFORMATION */}

                <div className="p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.25em] text-gray-600">
                        Daily Rental
                      </p>

                      <p className="mt-2 text-3xl font-black text-orange-400">
                        {bike.price}
                        <span className="ml-1 text-[8px] font-normal text-gray-600">
                          /day
                        </span>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.25em] text-gray-600">
                        Hourly
                      </p>

                      <p className="mt-2 text-lg font-black">{bike.hour}</p>
                    </div>
                  </div>

                  {/* SPECS */}

                  <div className="mt-6 grid grid-cols-2 border-y border-white/[0.07]">
                    <div className="border-r border-white/[0.07] py-4">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Mileage
                      </p>

                      <p className="mt-1 text-xs font-black">{bike.mileage}</p>
                    </div>

                    <div className="py-4 pl-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Engine
                      </p>

                      <p className="mt-1 text-xs font-black">{bike.engine}</p>
                    </div>
                  </div>

                  {/* FUEL + DEPOSIT */}

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Fuel
                      </p>

                      <p className="mt-2 text-xs font-bold">{bike.fuel}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Security
                      </p>

                      <p className="mt-2 text-xs font-bold">{bike.deposit}</p>
                    </div>
                  </div>

                  {/* RENTAL PERIOD */}

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Maximum Rental
                      </p>

                      <p className="mt-2 text-xs font-black">{bike.duration}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Fuel Policy
                      </p>

                      <p className="mt-2 text-xs font-black">Full → Full</p>
                    </div>
                  </div>

                  {/* CTA */}

                  <button
                    type="button"
                    className="group/btn mt-6 flex w-full items-center justify-between bg-white/[0.05] px-5 py-4 text-[8px] font-black uppercase tracking-[0.25em] transition-all duration-300 hover:bg-orange-400 hover:text-gray-950"
                  >
                    Check Availability
                    <span className="text-lg transition-transform duration-300 group-hover/btn:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* ================= RENTAL INFO BAR ================= */}

          <div className="mx-5 mt-2 grid border border-white/[0.08] sm:mx-8 sm:grid-cols-4 lg:mx-12">
            {[
              ["₹100+", "HOURLY PLANS"],
              ["₹549+", "DAILY PLANS"],
              ["01–30", "RENTAL DAYS"],
              ["24/7", "SUPPORT"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`group p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                  index !== 3 ? "border-b sm:border-b-0 sm:border-r" : ""
                } border-white/[0.08]`}
              >
                <p className="text-2xl font-black text-orange-400 group-hover:text-gray-950">
                  {value}
                </p>

                <p className="mt-2 text-[7px] font-black uppercase tracking-[0.25em] text-gray-600 group-hover:text-gray-800">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* =========================================================
   BIKE DETAILS — FINAL SECTION
   MULTI-BRAND PREMIUM BIKE COLLECTION
   10 BIKES + HORIZONTAL SCROLL + RENTAL DETAILS
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#030503] py-28 text-white">
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_40%,rgba(163,230,53,0.07),transparent_30%),radial-gradient(circle_at_85%_70%,rgba(255,255,255,0.035),transparent_28%)]" />

        <div className="relative mx-auto max-w-[1750px]">
          {/* ================= FINAL HEADER ================= */}

          <div className="px-5 sm:px-8 lg:px-12">
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-16 bg-orange-400" />

              <span className="text-[9px] font-black uppercase tracking-[0.5em] text-orange-400">
                RK Rental / Final Garage
              </span>

              <span className="border border-orange-400/20 bg-orange-400/[0.04] px-3 py-1 text-[7px] font-black tracking-[0.3em] text-orange-400">
                FINAL SECTION
              </span>
            </div>

            <div className="grid gap-12 lg:grid-cols-[1fr_500px] lg:items-end">
              <div>
                <p className="mb-4 font-mono text-[9px] tracking-[0.35em] text-gray-700">
                  05 / 05 — THE ULTIMATE RIDE
                </p>

                <h2 className="text-6xl font-black leading-[0.78] tracking-[-0.1em] sm:text-8xl lg:text-[9rem]">
                  RIDE
                  <span className="text-gray-700"> WITHOUT</span>
                  <span className="block text-orange-400">LIMITS.</span>
                </h2>
              </div>

              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Premium Fleet
                  </span>

                  <span className="text-[8px] font-black text-orange-400">
                    10 BIKES
                  </span>
                </div>

                <p className="text-xs leading-7 text-gray-500">
                  Your journey ends here only to begin somewhere better. Pick
                  from our premium multi-brand fleet and rent by the hour, day
                  or for an extended adventure.
                </p>
              </div>
            </div>
          </div>

          {/* ================= STATS ================= */}

          <div className="mt-14 grid border-y border-white/[0.08] sm:grid-cols-4">
            {[
              ["10+", "PREMIUM BIKES"],
              ["8+", "TRUSTED BRANDS"],
              ["₹99+", "STARTING / HOUR"],
              ["24/7", "ROAD ASSISTANCE"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`group p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                  index !== 3 ? "border-b sm:border-b-0 sm:border-r" : ""
                } border-white/[0.08]`}
              >
                <p className="text-3xl font-black text-orange-400 transition-colors group-hover:text-gray-950">
                  {value}
                </p>

                <p className="mt-2 text-[7px] font-black uppercase tracking-[0.3em] text-gray-600 group-hover:text-gray-800">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* ================= SCROLL BAR HEADER ================= */}

          <div className="mt-10 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse bg-orange-400" />

              <span className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-600">
                Explore The Fleet
              </span>
            </div>

            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("final-bike-fleet")
                    ?.scrollBy({ left: -600, behavior: "smooth" })
                }
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("final-bike-fleet")
                    ?.scrollBy({ left: 600, behavior: "smooth" })
                }
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                →
              </button>
            </div>
          </div>

          {/* ================= 10 BIKES ================= */}

          <div
            id="final-bike-fleet"
            className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-12 sm:px-8 lg:px-12"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {[
              {
                brand: "KTM",
                model: "Duke 390",
                type: "Performance",
                price: "₹899",
                hour: "₹165/hr",
                mileage: "28 KM/L",
                engine: "373 CC",
                fuel: "Petrol",
                deposit: "₹4,000",
                duration: "1–21 Days",
                image:
                  "https://images.unsplash.com/photo-1558980394-0c7f0b3e3b6d?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "BMW",
                model: "G 310 R",
                type: "Premium Street",
                price: "₹1,299",
                hour: "₹240/hr",
                mileage: "30 KM/L",
                engine: "313 CC",
                fuel: "Petrol",
                deposit: "₹5,000",
                duration: "1–15 Days",
                image:
                  "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "Bajaj",
                model: "Pulsar NS200",
                type: "Street Sport",
                price: "₹549",
                hour: "₹100/hr",
                mileage: "40 KM/L",
                engine: "199 CC",
                fuel: "Petrol",
                deposit: "₹2,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "Honda",
                model: "CB350",
                type: "Roadster",
                price: "₹749",
                hour: "₹135/hr",
                mileage: "35 KM/L",
                engine: "348 CC",
                fuel: "Petrol",
                deposit: "₹3,000",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "TVS",
                model: "Apache RTR 200",
                type: "Sport Naked",
                price: "₹579",
                hour: "₹105/hr",
                mileage: "38 KM/L",
                engine: "197 CC",
                fuel: "Petrol",
                deposit: "₹2,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1580310614729-ccd69652491d?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "Jawa",
                model: "42",
                type: "Classic Roadster",
                price: "₹649",
                hour: "₹120/hr",
                mileage: "33 KM/L",
                engine: "294 CC",
                fuel: "Petrol",
                deposit: "₹3,000",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "Suzuki",
                model: "Gixxer SF",
                type: "Sport Touring",
                price: "₹679",
                hour: "₹125/hr",
                mileage: "45 KM/L",
                engine: "155 CC",
                fuel: "Petrol",
                deposit: "₹3,000",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "Hero",
                model: "Xtreme 160R",
                type: "Urban Sport",
                price: "₹499",
                hour: "₹90/hr",
                mileage: "48 KM/L",
                engine: "163 CC",
                fuel: "Petrol",
                deposit: "₹2,000",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1619771914272-e3c1d8c5b5b8?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "Yamaha",
                model: "R15 V4",
                type: "Supersport",
                price: "₹799",
                hour: "₹145/hr",
                mileage: "45 KM/L",
                engine: "155 CC",
                fuel: "Petrol",
                deposit: "₹3,500",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1558980664-10ea7e84e1a3?auto=format&fit=crop&w=1400&q=90",
              },
              {
                brand: "Royal Enfield",
                model: "Himalayan 450",
                type: "Adventure",
                price: "₹1,099",
                hour: "₹200/hr",
                mileage: "30 KM/L",
                engine: "452 CC",
                fuel: "Petrol",
                deposit: "₹5,000",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=90",
              },
            ].map((bike, index) => (
              <article
                key={`${bike.brand}-${bike.model}`}
                className="group min-w-[320px] snap-start overflow-hidden border border-white/[0.08] bg-[#090c09] transition-all duration-500 hover:-translate-y-3 hover:border-orange-400/40 hover:shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:min-w-[365px] lg:min-w-[395px]"
              >
                {/* IMAGE */}

                <div className="relative h-[285px] overflow-hidden">
                  <img
                    src={bike.image}
                    alt={`${bike.brand} ${bike.model}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  {/* NUMBER */}

                  <div className="absolute right-5 top-4 text-6xl font-black leading-none text-white/[0.12]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* BRAND */}

                  <div className="absolute left-5 top-5">
                    <span className="border border-orange-400/40 bg-black/50 px-4 py-2 text-[7px] font-black uppercase tracking-[0.25em] text-orange-400 backdrop-blur-md">
                      {bike.brand}
                    </span>
                  </div>

                  {/* MODEL */}

                  <div className="absolute bottom-5 left-5">
                    <p className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                      {bike.type}
                    </p>

                    <h3 className="mt-2 text-3xl font-black tracking-[-0.07em]">
                      {bike.model}
                    </h3>
                  </div>
                </div>

                {/* DETAILS */}

                <div className="p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        Rental Price
                      </p>

                      <p className="mt-2 text-3xl font-black text-orange-400">
                        {bike.price}
                        <span className="ml-1 text-[8px] font-normal text-gray-600">
                          /day
                        </span>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        Short Ride
                      </p>

                      <p className="mt-2 text-lg font-black">{bike.hour}</p>
                    </div>
                  </div>

                  {/* SPECS */}

                  <div className="mt-6 grid grid-cols-2 border-y border-white/[0.07]">
                    <div className="border-r border-white/[0.07] py-4">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Mileage
                      </p>

                      <p className="mt-2 text-xs font-black">{bike.mileage}</p>
                    </div>

                    <div className="py-4 pl-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Engine
                      </p>

                      <p className="mt-2 text-xs font-black">{bike.engine}</p>
                    </div>
                  </div>

                  {/* FUEL + DEPOSIT */}

                  <div className="mt-5 flex justify-between">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Fuel
                      </p>

                      <p className="mt-2 text-xs font-black">{bike.fuel}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Deposit
                      </p>

                      <p className="mt-2 text-xs font-black">{bike.deposit}</p>
                    </div>
                  </div>

                  {/* RENTAL DURATION */}

                  <div className="mt-5 grid grid-cols-2 border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Duration
                      </p>

                      <p className="mt-2 text-xs font-black">{bike.duration}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Fuel Policy
                      </p>

                      <p className="mt-2 text-xs font-black">Full → Full</p>
                    </div>
                  </div>

                  {/* CTA */}

                  <button
                    type="button"
                    className="group/btn mt-6 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-[8px] font-black uppercase tracking-[0.25em] text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_35px_rgba(255,165,0,0.2)]"
                  >
                    Reserve This Bike
                    <span className="text-lg transition-transform duration-300 group-hover/btn:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* ================= FINAL CTA ================= */}

          <div className="mx-5 mt-6 overflow-hidden border border-white/[0.08] bg-[#0a0d0a] sm:mx-8 lg:mx-12">
            <div className="grid lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="p-8 sm:p-12">
                <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  Your next journey starts here
                </p>

                <h3 className="mt-4 max-w-3xl text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-6xl">
                  PICK THE BIKE.
                  <span className="text-gray-600"> WE HANDLE THE REST.</span>
                </h3>

                <p className="mt-5 max-w-xl text-xs leading-7 text-gray-600">
                  Transparent pricing, flexible rental durations, verified bikes
                  and support whenever you need it.
                </p>
              </div>

              <button
                type="button"
                className="m-6 flex items-center justify-center gap-6 bg-orange-400 px-8 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_60px_rgba(255,165,0,0.2)]"
              >
                Explore All Bikes
                <span className="text-xl">↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION ANIMATIONS */}

      <style>{`
        @keyframes bikeImage {
          0% {
            opacity: 0;
            transform: scale(1.08);
          }

          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default BikeDetails;
