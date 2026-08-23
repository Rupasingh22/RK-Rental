import React from "react";

const CarDetails = () => {
  return (
    <>
      {/* =========================================================
   CAR DETAILS — SECTION 01
   ========================================================= */}

      <section className="relative min-h-screen overflow-hidden bg-[#050606] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(163,230,53,0.10),transparent_32%),radial-gradient(circle_at_10%_80%,rgba(255,255,255,0.04),transparent_25%)]" />

        <div className="relative mx-auto flex min-h-screen max-w-[1800px] flex-col justify-center px-5 py-20 sm:px-8 lg:px-12">
          {/* ================= HEADER ================= */}

          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="h-px w-14 bg-orange-400" />

              <span className="text-[9px] font-black uppercase tracking-[0.45em] text-orange-400">
                RK Rental / Car Details
              </span>
            </div>

            <div className="hidden text-right sm:block">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-700">
                Premium Automotive Collection
              </p>

              <p className="mt-2 font-mono text-[9px] text-orange-400">
                10 CARS • AUTO ROTATION
              </p>
            </div>
          </div>

          {/* =====================================================
       AUTO CHANGING CAR SHOWCASE
       ===================================================== */}

          {(() => {
            const cars = [
              {
                brand: "PORSCHE",
                model: "911 Carrera",
                category: "Sports",
                price: "₹8,999",
                hour: "₹1,200",
                engine: "3.0L",
                transmission: "Automatic",
                fuel: "Petrol",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "BMW",
                model: "M4 Competition",
                category: "Performance",
                price: "₹9,499",
                hour: "₹1,350",
                engine: "3.0L Twin Turbo",
                transmission: "Automatic",
                fuel: "Petrol",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "MERCEDES",
                model: "AMG GT",
                category: "Luxury Performance",
                price: "₹12,999",
                hour: "₹1,800",
                engine: "4.0L V8",
                transmission: "Automatic",
                fuel: "Petrol",
                duration: "1–15 Days",
                image:
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "AUDI",
                model: "RS5 Coupe",
                category: "Luxury Sport",
                price: "₹10,499",
                hour: "₹1,500",
                engine: "2.9L V6",
                transmission: "Automatic",
                fuel: "Petrol",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "LAMBORGHINI",
                model: "Huracán EVO",
                category: "Supercar",
                price: "₹39,999",
                hour: "₹5,500",
                engine: "5.2L V10",
                transmission: "Automatic",
                fuel: "Petrol",
                duration: "1–7 Days",
                image:
                  "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "RANGE ROVER",
                model: "Sport",
                category: "Luxury SUV",
                price: "₹14,999",
                hour: "₹2,100",
                engine: "3.0L Turbo",
                transmission: "Automatic",
                fuel: "Diesel",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "TOYOTA",
                model: "Fortuner Legender",
                category: "Premium SUV",
                price: "₹5,999",
                hour: "₹850",
                engine: "2.8L Diesel",
                transmission: "Automatic",
                fuel: "Diesel",
                duration: "1–45 Days",
                image:
                  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "VOLVO",
                model: "XC90",
                category: "Luxury SUV",
                price: "₹11,999",
                hour: "₹1,700",
                engine: "2.0L Hybrid",
                transmission: "Automatic",
                fuel: "Hybrid",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "JEEP",
                model: "Wrangler",
                category: "Adventure SUV",
                price: "₹7,999",
                hour: "₹1,100",
                engine: "2.0L Turbo",
                transmission: "Automatic",
                fuel: "Petrol",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=2200&q=90",
              },

              {
                brand: "HYUNDAI",
                model: "Ioniq 5",
                category: "Electric Premium",
                price: "₹6,499",
                hour: "₹950",
                engine: "Electric",
                transmission: "Automatic",
                fuel: "Electric",
                duration: "1–30 Days",
                image:
                  "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=2200&q=90",
              },
            ];

            return (
              <div className="grid min-h-[650px] overflow-hidden border border-white/[0.08] bg-[#090b0a] lg:grid-cols-[0.42fr_0.58fr]">
                {/* =================================================
             LEFT — INTRO
             ================================================= */}

                <div className="relative flex flex-col justify-between border-b border-white/[0.08] p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.3em] text-gray-700">
                      01 / 06
                    </p>

                    <div className="mt-12">
                      <p className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                        Luxury Mobility
                      </p>

                      <h1 className="mt-5 text-6xl font-black leading-[0.78] tracking-[-0.09em] sm:text-7xl xl:text-[7rem]">
                        DRIVE
                        <span className="block text-gray-600">YOUR</span>
                        <span className="block text-orange-400">STORY.</span>
                      </h1>
                    </div>

                    <p className="mt-8 max-w-md text-sm leading-7 text-gray-500">
                      Discover premium cars from trusted global brands. Choose
                      your car, select your rental duration and experience a
                      smarter way to move.
                    </p>
                  </div>

                  {/* QUICK INFO */}

                  <div className="mt-12 grid grid-cols-2 border-t border-white/[0.08] pt-7">
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-700">
                        Collection
                      </p>

                      <p className="mt-2 text-sm font-black">10 Premium Cars</p>
                    </div>

                    <div className="border-l border-white/[0.08] pl-6">
                      <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-700">
                        Availability
                      </p>

                      <p className="mt-2 text-sm font-black">24 / 7</p>
                    </div>
                  </div>
                </div>

                {/* =================================================
             RIGHT — 10 AUTO CHANGING CAR CARDS
             ================================================= */}

                <div className="relative min-h-[600px] overflow-hidden">
                  {cars.map((car, index) => (
                    <div
                      key={car.brand}
                      className="absolute inset-0 opacity-0 [animation:carShow_40s_infinite]"
                      style={{
                        animationDelay: `${index * 4}s`,
                      }}
                    >
                      {/* IMAGE */}

                      <img
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        className="h-full w-full object-cover"
                      />

                      {/* IMAGE OVERLAYS */}

                      <div className="absolute inset-0 bg-gradient-to-r from-[#090b0a] via-black/20 to-transparent" />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#050606] via-transparent to-transparent" />

                      {/* TOP NUMBER */}

                      <div className="absolute right-7 top-7 text-7xl font-black leading-none text-white/[0.10] sm:right-10 sm:text-9xl">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      {/* CAR DETAILS */}

                      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 lg:p-12">
                        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
                          <div>
                            <div className="mb-4 flex flex-wrap items-center gap-3">
                              <span className="bg-orange-400 px-3 py-2 text-[7px] font-black uppercase tracking-[0.25em] text-gray-950">
                                {car.brand}
                              </span>

                              <span className="border border-white/20 bg-black/40 px-3 py-2 text-[7px] font-black uppercase tracking-[0.2em] text-gray-300 backdrop-blur-md">
                                {car.category}
                              </span>
                            </div>

                            <h2 className="text-5xl font-black tracking-[-0.08em] sm:text-7xl">
                              {car.model}
                            </h2>
                          </div>

                          {/* PRICE */}

                          <div className="sm:text-right">
                            <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                              Starting From
                            </p>

                            <p className="mt-2 text-4xl font-black text-orange-400">
                              {car.price}

                              <span className="ml-2 text-[9px] font-normal text-gray-500">
                                / day
                              </span>
                            </p>

                            <p className="mt-1 text-[8px] text-gray-600">
                              {car.hour} / hour
                            </p>
                          </div>
                        </div>

                        {/* SPECS */}

                        <div className="mt-8 grid grid-cols-2 border-y border-white/[0.10] sm:grid-cols-4">
                          <div className="border-b border-white/[0.08] py-5 sm:border-b-0 sm:border-r">
                            <p className="text-[7px] uppercase tracking-[0.25em] text-gray-600">
                              Engine
                            </p>

                            <p className="mt-2 text-sm font-black">
                              {car.engine}
                            </p>
                          </div>

                          <div className="border-b border-white/[0.08] py-5 pl-5 sm:border-b-0 sm:border-r">
                            <p className="text-[7px] uppercase tracking-[0.25em] text-gray-600">
                              Transmission
                            </p>

                            <p className="mt-2 text-sm font-black">
                              {car.transmission}
                            </p>
                          </div>

                          <div className="py-5 sm:border-r sm:border-white/[0.08] sm:pl-5">
                            <p className="text-[7px] uppercase tracking-[0.25em] text-gray-600">
                              Fuel
                            </p>

                            <p className="mt-2 text-sm font-black">
                              {car.fuel}
                            </p>
                          </div>

                          <div className="py-5 pl-5">
                            <p className="text-[7px] uppercase tracking-[0.25em] text-gray-600">
                              Rental
                            </p>

                            <p className="mt-2 text-sm font-black">
                              {car.duration}
                            </p>
                          </div>
                        </div>

                        {/* BOTTOM */}

                        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3">
                            <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />

                            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                              Vehicle {String(index + 1).padStart(2, "0")} / 10
                            </span>
                          </div>

                          <button
                            type="button"
                            className="group flex items-center justify-center gap-5 bg-orange-400 px-7 py-4 text-[8px] font-black uppercase tracking-[0.25em] text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_45px_rgba(255,165,0,0.22)]"
                          >
                            Explore Car
                            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                              ↗
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* =====================================================
       10 CAR PROGRESS
       ===================================================== */}

          <div className="mt-7 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                <span
                  key={item}
                  className={`h-1 transition-all duration-500 ${
                    item === 1 ? "w-10 bg-orange-400" : "w-3 bg-white/10"
                  }`}
                />
              ))}
            </div>

            <p className="hidden text-[8px] font-black uppercase tracking-[0.3em] text-gray-700 sm:block">
              10 Premium Vehicles
            </p>
          </div>
        </div>

        {/* =========================================================
     AUTO CHANGE ANIMATION
     10 CARS × 4 SECONDS = 40 SECOND LOOP
     ========================================================= */}

        <style>{`

    @keyframes carShow {

      0% {
        opacity: 0;
        transform: scale(1.035);
      }

      3% {
        opacity: 1;
        transform: scale(1);
      }

      9% {
        opacity: 1;
        transform: scale(1);
      }

      10% {
        opacity: 0;
        transform: scale(1.02);
      }

      100% {
        opacity: 0;
        transform: scale(1.02);
      }

    }

  `}</style>
      </section>
      {/* =========================================================
   CAR DETAILS — SECTION 02
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#040604] py-28 text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_45%,rgba(163,230,53,0.08),transparent_28%),radial-gradient(circle_at_90%_20%,rgba(255,255,255,0.035),transparent_25%)]" />

        <div className="relative mx-auto max-w-[1800px]">
          {/* =====================================================
       HEADER
       ===================================================== */}

          <div className="px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-16 bg-orange-400" />

                  <span className="text-[9px] font-black uppercase tracking-[0.5em] text-orange-400">
                    RK Rental / Collection 02
                  </span>
                </div>

                <p className="mb-4 font-mono text-[9px] tracking-[0.35em] text-gray-700">
                  SINGLE BRAND • 10 VEHICLES
                </p>

                <h2 className="text-6xl font-black leading-[0.78] tracking-[-0.1em] sm:text-8xl lg:text-[8rem]">
                  BMW
                  <span className="block text-gray-700">M</span>
                  <span className="block text-orange-400">COLLECTION.</span>
                </h2>
              </div>

              <div className="max-w-md">
                <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Premium Fleet
                  </span>

                  <span className="text-[8px] font-black text-orange-400">
                    10 MODELS
                  </span>
                </div>

                <p className="text-xs leading-7 text-gray-500">
                  One brand. Ten different driving personalities. Explore the
                  BMW collection and choose the perfect vehicle for your next
                  journey.
                </p>
              </div>
            </div>
          </div>

          {/* =====================================================
       BRAND STRIP
       ===================================================== */}

          <div className="mt-12 border-y border-white/[0.08]">
            <div className="flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
              <div className="flex items-center gap-4">
                <span className="h-2 w-2 animate-pulse bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-500">
                  BMW Performance Garage
                </span>
              </div>

              <span className="hidden font-mono text-[8px] text-gray-700 sm:block">
                10 / 10 VEHICLES
              </span>
            </div>
          </div>

          {/* =====================================================
       SCROLL CONTROLS
       ===================================================== */}

          <div className="mt-8 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <p className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-600">
              Drag / Swipe To Explore
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("bmw-fleet")?.scrollBy({
                    left: -650,
                    behavior: "smooth",
                  })
                }
                className="flex h-12 w-12 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() =>
                  document.getElementById("bmw-fleet")?.scrollBy({
                    left: 650,
                    behavior: "smooth",
                  })
                }
                className="flex h-12 w-12 items-center justify-center border border-white/10 text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                →
              </button>
            </div>
          </div>

          {/* =====================================================
       10 BMW CARS — HORIZONTAL SCROLL
       ===================================================== */}

          <div
            id="bmw-fleet"
            className="mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-10 sm:px-8 lg:px-12"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {[
              {
                model: "M4 Competition",
                type: "Performance Coupe",
                image:
                  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,350",
                day: "₹9,499",
                fuel: "Petrol",
                mileage: "10.3 KM/L",
                engine: "3.0L Twin Turbo",
                transmission: "Automatic",
                deposit: "₹25,000",
                duration: "1–15 Days",
              },

              {
                model: "M3 Competition",
                type: "Performance Sedan",
                image:
                  "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,300",
                day: "₹9,199",
                fuel: "Petrol",
                mileage: "10.2 KM/L",
                engine: "3.0L Twin Turbo",
                transmission: "Automatic",
                deposit: "₹25,000",
                duration: "1–15 Days",
              },

              {
                model: "M8 Competition",
                type: "Luxury Grand Coupe",
                image:
                  "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1400&q=90",
                hour: "₹2,000",
                day: "₹14,999",
                fuel: "Petrol",
                mileage: "8.5 KM/L",
                engine: "4.4L V8",
                transmission: "Automatic",
                deposit: "₹35,000",
                duration: "1–10 Days",
              },

              {
                model: "X5 M",
                type: "Performance SUV",
                image:
                  "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,650",
                day: "₹11,999",
                fuel: "Petrol",
                mileage: "8.9 KM/L",
                engine: "4.4L V8",
                transmission: "Automatic",
                deposit: "₹30,000",
                duration: "1–20 Days",
              },

              {
                model: "X6 M",
                type: "Luxury Performance SUV",
                image:
                  "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,750",
                day: "₹12,499",
                fuel: "Petrol",
                mileage: "8.7 KM/L",
                engine: "4.4L V8",
                transmission: "Automatic",
                deposit: "₹30,000",
                duration: "1–20 Days",
              },

              {
                model: "i7",
                type: "Electric Luxury Sedan",
                image:
                  "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,700",
                day: "₹12,999",
                fuel: "Electric",
                mileage: "625 KM Range",
                engine: "Dual Electric",
                transmission: "Automatic",
                deposit: "₹30,000",
                duration: "1–20 Days",
              },

              {
                model: "iX",
                type: "Electric SUV",
                image:
                  "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,450",
                day: "₹10,999",
                fuel: "Electric",
                mileage: "425 KM Range",
                engine: "Dual Electric",
                transmission: "Automatic",
                deposit: "₹25,000",
                duration: "1–30 Days",
              },

              {
                model: "Z4 M40i",
                type: "Roadster",
                image:
                  "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,250",
                day: "₹8,999",
                fuel: "Petrol",
                mileage: "12.5 KM/L",
                engine: "3.0L Turbo",
                transmission: "Automatic",
                deposit: "₹20,000",
                duration: "1–15 Days",
              },

              {
                model: "X7",
                type: "Luxury 7-Seater",
                image:
                  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=90",
                hour: "₹1,400",
                day: "₹10,499",
                fuel: "Diesel",
                mileage: "12.0 KM/L",
                engine: "3.0L Turbo",
                transmission: "Automatic",
                deposit: "₹25,000",
                duration: "1–30 Days",
              },

              {
                model: "3 Series",
                type: "Executive Sedan",
                image:
                  "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1400&q=90",
                hour: "₹850",
                day: "₹5,999",
                fuel: "Petrol",
                mileage: "16.1 KM/L",
                engine: "2.0L Turbo",
                transmission: "Automatic",
                deposit: "₹15,000",
                duration: "1–30 Days",
              },
            ].map((car, index) => (
              <article
                key={car.model}
                className="group min-w-[330px] snap-start overflow-hidden border border-white/[0.08] bg-[#090c09] transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/40 hover:shadow-[0_30px_90px_rgba(0,0,0,0.5)] sm:min-w-[380px] lg:min-w-[410px]"
              >
                {/* ================= IMAGE ================= */}

                <div className="relative h-[270px] overflow-hidden">
                  <img
                    src={car.image}
                    alt={`BMW ${car.model}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#090c09] via-transparent to-transparent" />

                  {/* NUMBER */}

                  <div className="absolute right-5 top-4 text-7xl font-black leading-none text-white/[0.10]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* BRAND */}

                  <div className="absolute left-5 top-5">
                    <span className="border border-orange-400/40 bg-black/60 px-4 py-2 text-[7px] font-black uppercase tracking-[0.25em] text-orange-400 backdrop-blur-md">
                      BMW
                    </span>
                  </div>

                  {/* MODEL */}

                  <div className="absolute bottom-5 left-5">
                    <p className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                      {car.type}
                    </p>

                    <h3 className="mt-2 text-3xl font-black tracking-[-0.07em]">
                      {car.model}
                    </h3>
                  </div>
                </div>

                {/* ================= DETAILS ================= */}

                <div className="p-6">
                  {/* PRICE */}

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        Hourly Rental
                      </p>

                      <p className="mt-2 text-3xl font-black text-orange-400">
                        {car.hour}
                        <span className="ml-1 text-[8px] font-normal text-gray-600">
                          /hr
                        </span>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        Daily
                      </p>

                      <p className="mt-2 text-xl font-black">{car.day}</p>
                    </div>
                  </div>

                  {/* ================= SPECS ================= */}

                  <div className="mt-6 grid grid-cols-2 border-y border-white/[0.07]">
                    <div className="border-r border-white/[0.07] py-4">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Engine
                      </p>

                      <p className="mt-2 text-xs font-black">{car.engine}</p>
                    </div>

                    <div className="py-4 pl-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Transmission
                      </p>

                      <p className="mt-2 text-xs font-black">
                        {car.transmission}
                      </p>
                    </div>
                  </div>

                  {/* ================= FUEL ================= */}

                  <div className="mt-5 grid grid-cols-2">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Fuel / Range
                      </p>

                      <p className="mt-2 text-xs font-black">{car.fuel}</p>

                      <p className="mt-1 text-[8px] text-gray-600">
                        {car.mileage}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Security Deposit
                      </p>

                      <p className="mt-2 text-xs font-black">{car.deposit}</p>
                    </div>
                  </div>

                  {/* ================= RENTAL ================= */}

                  <div className="mt-5 border-t border-white/[0.07] pt-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                          Maximum Rental
                        </p>

                        <p className="mt-2 text-xs font-black">
                          {car.duration}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                          Fuel Policy
                        </p>

                        <p className="mt-2 text-xs font-black">Full → Full</p>
                      </div>
                    </div>
                  </div>

                  {/* ================= CTA ================= */}

                  <button
                    type="button"
                    className="group/btn mt-6 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-[8px] font-black uppercase tracking-[0.25em] text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_40px_rgba(255,165,0,0.18)]"
                  >
                    View BMW {car.model}
                    <span className="text-lg transition-transform duration-300 group-hover/btn:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* =====================================================
       BOTTOM INFORMATION BAR
       ===================================================== */}

          <div className="mx-5 mt-4 border border-white/[0.08] bg-[#090c09] sm:mx-8 lg:mx-12">
            <div className="grid sm:grid-cols-3">
              <div className="border-b border-white/[0.08] p-6 sm:border-b-0 sm:border-r">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Rental Flexibility
                </p>

                <p className="mt-2 text-sm font-black">
                  Hourly • Daily • Weekly
                </p>
              </div>

              <div className="border-b border-white/[0.08] p-6 sm:border-b-0 sm:border-r">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Fuel
                </p>

                <p className="mt-2 text-sm font-black">
                  Petrol • Diesel • Electric
                </p>
              </div>

              <div className="p-6">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Assistance
                </p>

                <p className="mt-2 text-sm font-black">24/7 Roadside Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
   CAR DETAILS — SECTION 03
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#070707] py-32 text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.07),transparent_28%),radial-gradient(circle_at_15%_70%,rgba(163,230,53,0.06),transparent_25%)]" />

        <div className="relative mx-auto max-w-[1800px]">
          {/* =====================================================
       TOP HEADER
       ===================================================== */}

          <div className="px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-7 flex items-center gap-4">
                  <span className="h-px w-16 bg-orange-400" />

                  <span className="text-[9px] font-black uppercase tracking-[0.5em] text-orange-400">
                    Collection 03 / Luxury Fleet
                  </span>
                </div>

                <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.35em] text-gray-700">
                  Mercedes-Benz / 10 Available Models
                </p>

                <h2 className="text-6xl font-black leading-[0.78] tracking-[-0.1em] sm:text-8xl lg:text-[8rem]">
                  MERCEDES
                  <span className="block text-gray-700">BENZ</span>
                  <span className="block text-orange-400">EXPERIENCE.</span>
                </h2>
              </div>

              {/* DESCRIPTION */}

              <div className="max-w-lg">
                <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Luxury Collection
                  </span>

                  <span className="font-mono text-[8px] text-orange-400">
                    MB / 10
                  </span>
                </div>

                <p className="text-sm leading-7 text-gray-500">
                  From executive sedans to high-performance AMG machines,
                  discover a curated Mercedes-Benz fleet designed for business
                  trips, celebrations, long drives and premium everyday
                  mobility.
                </p>
              </div>
            </div>
          </div>

          {/* =====================================================
       LIVE STATUS BAR
       ===================================================== */}

          <div className="mt-14 border-y border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping bg-orange-400 opacity-60" />

                  <span className="relative inline-flex h-2 w-2 bg-orange-400" />
                </span>

                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                  Fleet Ready For Booking
                </span>
              </div>

              <div className="flex gap-6 text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                <span>10 Vehicles</span>

                <span>•</span>

                <span>24/7 Support</span>

                <span>•</span>

                <span>Premium Fleet</span>
              </div>
            </div>
          </div>

          {/* =====================================================
       SCROLL HEADER
       ===================================================== */}

          <div className="mt-10 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-600">
                Explore Mercedes-Benz Fleet
              </p>

              <p className="mt-2 text-[10px] text-gray-700">
                Swipe / drag / use controls
              </p>
            </div>

            {/* LEFT / RIGHT */}

            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Scroll Mercedes cars left"
                onClick={() =>
                  document.getElementById("mercedes-fleet")?.scrollBy({
                    left: -700,
                    behavior: "smooth",
                  })
                }
                className="group flex h-12 w-14 items-center justify-center border border-white/[0.10] text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                <span className="text-xl transition-transform duration-300 group-hover:-translate-x-1">
                  ←
                </span>
              </button>

              <button
                type="button"
                aria-label="Scroll Mercedes cars right"
                onClick={() =>
                  document.getElementById("mercedes-fleet")?.scrollBy({
                    left: 700,
                    behavior: "smooth",
                  })
                }
                className="group flex h-12 w-14 items-center justify-center border border-white/[0.10] text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>

          {/* =====================================================
       10 MERCEDES CARS
       ===================================================== */}

          <div
            id="mercedes-fleet"
            className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-12 sm:px-8 lg:px-12"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {[
              {
                model: "AMG GT 63",
                type: "Performance Coupe",
                image:
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹2,100",
                day: "₹14,999",
                fuel: "Petrol",
                fuelCost: "₹12–15 / KM",
                mileage: "8.9 KM/L",
                engine: "4.0L V8 Biturbo",
                transmission: "Automatic",
                seats: "4 Seats",
                deposit: "₹40,000",
                duration: "1–10 Days",
              },

              {
                model: "C-Class",
                type: "Executive Sedan",
                image:
                  "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=90",
                hour: "₹900",
                day: "₹6,499",
                fuel: "Petrol",
                fuelCost: "₹8–10 / KM",
                mileage: "15.2 KM/L",
                engine: "2.0L Turbo",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹18,000",
                duration: "1–30 Days",
              },

              {
                model: "E-Class",
                type: "Business Sedan",
                image:
                  "https://images.unsplash.com/photo-1618843479619-f3d0c7e0d9e8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,150",
                day: "₹7,999",
                fuel: "Petrol",
                fuelCost: "₹9–11 / KM",
                mileage: "14.5 KM/L",
                engine: "2.0L Turbo",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹22,000",
                duration: "1–30 Days",
              },

              {
                model: "S-Class",
                type: "Executive Luxury",
                image:
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹2,200",
                day: "₹16,999",
                fuel: "Petrol",
                fuelCost: "₹14–17 / KM",
                mileage: "9.8 KM/L",
                engine: "3.0L Turbo",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹45,000",
                duration: "1–15 Days",
              },

              {
                model: "GLC",
                type: "Luxury SUV",
                image:
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,200",
                day: "₹8,499",
                fuel: "Petrol",
                fuelCost: "₹10–12 / KM",
                mileage: "13.6 KM/L",
                engine: "2.0L Turbo",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹25,000",
                duration: "1–30 Days",
              },

              {
                model: "GLE",
                type: "Premium SUV",
                image:
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,450",
                day: "₹10,499",
                fuel: "Diesel",
                fuelCost: "₹9–12 / KM",
                mileage: "13.2 KM/L",
                engine: "3.0L Turbo",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹30,000",
                duration: "1–30 Days",
              },

              {
                model: "GLS",
                type: "Luxury 7-Seater",
                image:
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,650",
                day: "₹11,999",
                fuel: "Petrol",
                fuelCost: "₹11–14 / KM",
                mileage: "10.8 KM/L",
                engine: "3.0L Turbo",
                transmission: "Automatic",
                seats: "7 Seats",
                deposit: "₹35,000",
                duration: "1–30 Days",
              },

              {
                model: "AMG G 63",
                type: "Performance SUV",
                image:
                  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=90",
                hour: "₹2,500",
                day: "₹18,999",
                fuel: "Petrol",
                fuelCost: "₹18–22 / KM",
                mileage: "7.2 KM/L",
                engine: "4.0L V8",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹50,000",
                duration: "1–7 Days",
              },

              {
                model: "CLA Coupe",
                type: "Sport Sedan",
                image:
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹950",
                day: "₹6,999",
                fuel: "Petrol",
                fuelCost: "₹8–10 / KM",
                mileage: "15.8 KM/L",
                engine: "1.3L Turbo",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹18,000",
                duration: "1–30 Days",
              },

              {
                model: "EQS",
                type: "Electric Luxury",
                image:
                  "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,900",
                day: "₹13,999",
                fuel: "Electric",
                fuelCost: "₹2–3 / KM",
                mileage: "580 KM Range",
                engine: "Dual Electric",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹35,000",
                duration: "1–20 Days",
              },
            ].map((car, index) => (
              <article
                key={`${car.model}-${index}`}
                className="group min-w-[340px] snap-start overflow-hidden border border-white/[0.08] bg-[#0a0a0a] transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/40 sm:min-w-[390px] lg:min-w-[420px]"
              >
                {/* =================================================
             IMAGE
             ================================================= */}

                <div className="relative h-[290px] overflow-hidden">
                  <img
                    src={car.image}
                    alt={`Mercedes-Benz ${car.model}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* DARK GRADIENT */}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/10" />

                  {/* NUMBER */}

                  <div className="absolute right-5 top-5 text-7xl font-black leading-none text-white/[0.09]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* BRAND TAG */}

                  <div className="absolute left-5 top-5 border border-white/20 bg-black/60 px-4 py-2 backdrop-blur-md">
                    <span className="text-[7px] font-black uppercase tracking-[0.3em] text-white">
                      Mercedes-Benz
                    </span>
                  </div>

                  {/* CAR NAME */}

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[7px] font-black uppercase tracking-[0.35em] text-orange-400">
                      {car.type}
                    </p>

                    <h3 className="mt-2 text-4xl font-black tracking-[-0.08em]">
                      {car.model}
                    </h3>
                  </div>
                </div>

                {/* =================================================
             RENTAL DETAILS
             ================================================= */}

                <div className="p-6 sm:p-7">
                  {/* PRICE */}

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        Rental / Hour
                      </p>

                      <p className="mt-2 text-3xl font-black text-orange-400">
                        {car.hour}

                        <span className="ml-1 text-[8px] font-normal text-gray-600">
                          /hr
                        </span>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        Full Day
                      </p>

                      <p className="mt-2 text-xl font-black">{car.day}</p>
                    </div>
                  </div>

                  {/* =================================================
               ENGINE / TRANSMISSION
               ================================================= */}

                  <div className="mt-7 grid grid-cols-2 border-y border-white/[0.07]">
                    <div className="border-r border-white/[0.07] py-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Engine
                      </p>

                      <p className="mt-2 text-xs font-black">{car.engine}</p>
                    </div>

                    <div className="py-5 pl-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Gearbox
                      </p>

                      <p className="mt-2 text-xs font-black">
                        {car.transmission}
                      </p>
                    </div>
                  </div>

                  {/* =================================================
               FUEL COST
               ================================================= */}

                  <div className="mt-6 border border-orange-400/10 bg-orange-400/[0.025] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                          Fuel Type
                        </p>

                        <p className="mt-2 text-xs font-black">{car.fuel}</p>
                      </div>

                      <div className="text-right">
                        <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                          Approx. Fuel Cost
                        </p>

                        <p className="mt-2 text-xs font-black text-orange-400">
                          {car.fuelCost}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* =================================================
               MORE SPECS
               ================================================= */}

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="border border-white/[0.07] p-3">
                      <p className="text-[6px] uppercase tracking-[0.15em] text-gray-600">
                        Mileage
                      </p>

                      <p className="mt-2 text-[10px] font-black">
                        {car.mileage}
                      </p>
                    </div>

                    <div className="border border-white/[0.07] p-3">
                      <p className="text-[6px] uppercase tracking-[0.15em] text-gray-600">
                        Seats
                      </p>

                      <p className="mt-2 text-[10px] font-black">{car.seats}</p>
                    </div>

                    <div className="border border-white/[0.07] p-3">
                      <p className="text-[6px] uppercase tracking-[0.15em] text-gray-600">
                        Deposit
                      </p>

                      <p className="mt-2 text-[10px] font-black">
                        {car.deposit}
                      </p>
                    </div>
                  </div>

                  {/* =================================================
               RENTAL PERIOD
               ================================================= */}

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Rental Period
                      </p>

                      <p className="mt-2 text-xs font-black">{car.duration}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-orange-400" />

                      <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-500">
                        Available
                      </span>
                    </div>
                  </div>

                  {/* =================================================
               CTA
               ================================================= */}

                  <button
                    type="button"
                    className="group/cta mt-6 flex w-full items-center justify-between bg-white px-5 py-4 text-[8px] font-black uppercase tracking-[0.25em] text-gray-950 transition-all duration-300 hover:bg-orange-400"
                  >
                    Explore {car.model}
                    <span className="text-lg transition-transform duration-300 group-hover/cta:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* =====================================================
       BOTTOM SUMMARY
       ===================================================== */}

          <div className="mt-2 px-5 sm:px-8 lg:px-12">
            <div className="border border-white/[0.08] bg-[#0a0a0a]">
              <div className="grid md:grid-cols-4">
                <div className="border-b border-white/[0.08] p-6 md:border-b-0 md:border-r">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Rental Options
                  </p>

                  <p className="mt-2 text-sm font-black">
                    Hourly / Daily / Weekly
                  </p>
                </div>

                <div className="border-b border-white/[0.08] p-6 md:border-b-0 md:border-r">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Fuel Policy
                  </p>

                  <p className="mt-2 text-sm font-black">Full → Full</p>
                </div>

                <div className="border-b border-white/[0.08] p-6 md:border-b-0 md:border-r">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Assistance
                  </p>

                  <p className="mt-2 text-sm font-black">24 / 7 Roadside</p>
                </div>

                <div className="p-6">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Fleet
                  </p>

                  <p className="mt-2 text-sm font-black text-orange-400">
                    10 Mercedes Models
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
   CAR DETAILS — SECTION 04
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#050607] py-32 text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(163,230,53,0.07),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(255,255,255,0.05),transparent_28%)]" />

        <div className="relative mx-auto max-w-[1800px]">
          {/* =====================================================
       HEADER
       ===================================================== */}

          <div className="px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-7 flex items-center gap-4">
                  <span className="h-px w-16 bg-orange-400" />

                  <span className="text-[9px] font-black uppercase tracking-[0.5em] text-orange-400">
                    Collection 04 / Audi Fleet
                  </span>
                </div>

                <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.35em] text-gray-700">
                  Vorsprung Durch Technik / 10 Models
                </p>

                <h2 className="text-6xl font-black leading-[0.78] tracking-[-0.1em] sm:text-8xl lg:text-[8rem]">
                  AUDI
                  <span className="block text-gray-700">ICONS</span>
                  <span className="block text-orange-400">IN MOTION.</span>
                </h2>
              </div>

              {/* DESCRIPTION */}

              <div className="max-w-lg">
                <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Premium Audi Garage
                  </span>

                  <span className="font-mono text-[8px] text-orange-400">
                    AUDI / 10
                  </span>
                </div>

                <p className="text-sm leading-7 text-gray-500">
                  Explore ten distinctive Audi models built for different
                  journeys — from elegant city sedans and spacious SUVs to
                  high-performance RS machines and electric luxury.
                </p>
              </div>
            </div>
          </div>

          {/* =====================================================
       STATUS STRIP
       ===================================================== */}

          <div className="mt-14 border-y border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping bg-orange-400 opacity-60" />

                  <span className="relative inline-flex h-2 w-2 bg-orange-400" />
                </span>

                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                  Audi Fleet Available
                </span>
              </div>

              <div className="flex gap-5 text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                <span>10 Cars</span>

                <span>•</span>

                <span>Hourly Rental</span>

                <span>•</span>

                <span>Daily Rental</span>
              </div>
            </div>
          </div>

          {/* =====================================================
       CONTROLS
       ===================================================== */}

          <div className="mt-10 flex items-center justify-between px-5 sm:px-8 lg:px-12">
            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-600">
                Audi Model Lineup
              </p>

              <p className="mt-2 text-[10px] text-gray-700">
                Drag / swipe horizontally to explore
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Scroll Audi fleet left"
                onClick={() =>
                  document.getElementById("audi-fleet")?.scrollBy({
                    left: -700,
                    behavior: "smooth",
                  })
                }
                className="group flex h-12 w-14 items-center justify-center border border-white/[0.10] text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                <span className="text-xl transition-transform duration-300 group-hover:-translate-x-1">
                  ←
                </span>
              </button>

              <button
                type="button"
                aria-label="Scroll Audi fleet right"
                onClick={() =>
                  document.getElementById("audi-fleet")?.scrollBy({
                    left: 700,
                    behavior: "smooth",
                  })
                }
                className="group flex h-12 w-14 items-center justify-center border border-white/[0.10] text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>

          {/* =====================================================
       10 AUDI CARS — ONE HORIZONTAL ROW
       ===================================================== */}

          <div
            id="audi-fleet"
            className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-12 sm:px-8 lg:px-12"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {[
              {
                model: "RS7 Sportback",
                type: "Performance Sportback",
                image:
                  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,900",
                day: "₹13,999",
                fuel: "Petrol",
                fuelCost: "₹13–16 / KM",
                mileage: "9.8 KM/L",
                engine: "4.0L V8 TFSI",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹35,000",
                duration: "1–15 Days",
              },

              {
                model: "RS5 Coupe",
                type: "Performance Coupe",
                image:
                  "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,550",
                day: "₹10,999",
                fuel: "Petrol",
                fuelCost: "₹11–14 / KM",
                mileage: "10.5 KM/L",
                engine: "2.9L V6 TFSI",
                transmission: "Automatic",
                seats: "4 Seats",
                deposit: "₹30,000",
                duration: "1–15 Days",
              },

              {
                model: "A6",
                type: "Executive Sedan",
                image:
                  "https://images.unsplash.com/photo-1606016159991-4b3c1f2c1f8c?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,050",
                day: "₹7,499",
                fuel: "Petrol",
                fuelCost: "₹9–11 / KM",
                mileage: "14.2 KM/L",
                engine: "2.0L TFSI",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹20,000",
                duration: "1–30 Days",
              },

              {
                model: "A8 L",
                type: "Flagship Luxury",
                image:
                  "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1600&q=90",
                hour: "₹2,000",
                day: "₹14,999",
                fuel: "Petrol",
                fuelCost: "₹13–16 / KM",
                mileage: "10.1 KM/L",
                engine: "3.0L TFSI",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹40,000",
                duration: "1–15 Days",
              },

              {
                model: "Q5",
                type: "Luxury SUV",
                image:
                  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,100",
                day: "₹7,999",
                fuel: "Petrol",
                fuelCost: "₹9–12 / KM",
                mileage: "13.7 KM/L",
                engine: "2.0L TFSI",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹22,000",
                duration: "1–30 Days",
              },

              {
                model: "Q7",
                type: "Premium 7-Seater",
                image:
                  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,350",
                day: "₹9,499",
                fuel: "Diesel",
                fuelCost: "₹8–11 / KM",
                mileage: "13.1 KM/L",
                engine: "3.0L TDI",
                transmission: "Automatic",
                seats: "7 Seats",
                deposit: "₹25,000",
                duration: "1–30 Days",
              },

              {
                model: "Q8",
                type: "Luxury Coupe SUV",
                image:
                  "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,600",
                day: "₹11,499",
                fuel: "Petrol",
                fuelCost: "₹11–14 / KM",
                mileage: "10.8 KM/L",
                engine: "3.0L TFSI",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹30,000",
                duration: "1–20 Days",
              },

              {
                model: "e-tron GT",
                type: "Electric Grand Tourer",
                image:
                  "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,800",
                day: "₹12,999",
                fuel: "Electric",
                fuelCost: "₹2–3 / KM",
                mileage: "488 KM Range",
                engine: "Dual Electric",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹35,000",
                duration: "1–20 Days",
              },

              {
                model: "Q3",
                type: "Compact Luxury SUV",
                image:
                  "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1600&q=90",
                hour: "₹850",
                day: "₹5,999",
                fuel: "Petrol",
                fuelCost: "₹8–10 / KM",
                mileage: "15.2 KM/L",
                engine: "2.0L TFSI",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹18,000",
                duration: "1–30 Days",
              },

              {
                model: "S5 Sportback",
                type: "Premium Sportback",
                image:
                  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=90",
                hour: "₹1,350",
                day: "₹9,499",
                fuel: "Petrol",
                fuelCost: "₹10–13 / KM",
                mileage: "11.4 KM/L",
                engine: "3.0L TFSI",
                transmission: "Automatic",
                seats: "5 Seats",
                deposit: "₹25,000",
                duration: "1–20 Days",
              },
            ].map((car, index) => (
              <article
                key={`${car.model}-${index}`}
                className="group min-w-[340px] snap-start overflow-hidden border border-white/[0.08] bg-[#090b0c] transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/40 hover:shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:min-w-[390px] lg:min-w-[420px]"
              >
                {/* =================================================
             IMAGE
             ================================================= */}

                <div className="relative h-[290px] overflow-hidden">
                  <img
                    src={car.image}
                    alt={`Audi ${car.model}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#090b0c] via-transparent to-black/10" />

                  {/* MODEL NUMBER */}

                  <div className="absolute right-5 top-5 text-7xl font-black leading-none text-white/[0.10]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* AUDI LABEL */}

                  <div className="absolute left-5 top-5 border border-white/20 bg-black/60 px-4 py-2 backdrop-blur-md">
                    <span className="text-[7px] font-black uppercase tracking-[0.3em]">
                      Audi
                    </span>
                  </div>

                  {/* CAR NAME */}

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[7px] font-black uppercase tracking-[0.35em] text-orange-400">
                      {car.type}
                    </p>

                    <h3 className="mt-2 text-4xl font-black tracking-[-0.08em]">
                      {car.model}
                    </h3>
                  </div>
                </div>

                {/* =================================================
             DETAILS
             ================================================= */}

                <div className="p-6 sm:p-7">
                  {/* HOURLY / DAILY */}

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        Hourly Rental
                      </p>

                      <p className="mt-2 text-3xl font-black text-orange-400">
                        {car.hour}

                        <span className="ml-1 text-[8px] font-normal text-gray-600">
                          /hr
                        </span>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                        24 Hours
                      </p>

                      <p className="mt-2 text-xl font-black">{car.day}</p>
                    </div>
                  </div>

                  {/* ENGINE */}

                  <div className="mt-7 grid grid-cols-2 border-y border-white/[0.07]">
                    <div className="border-r border-white/[0.07] py-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Engine
                      </p>

                      <p className="mt-2 text-xs font-black">{car.engine}</p>
                    </div>

                    <div className="py-5 pl-5">
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Transmission
                      </p>

                      <p className="mt-2 text-xs font-black">
                        {car.transmission}
                      </p>
                    </div>
                  </div>

                  {/* FUEL COST */}

                  <div className="mt-6 border border-orange-400/10 bg-orange-400/[0.025] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                          Fuel
                        </p>

                        <p className="mt-2 text-xs font-black">{car.fuel}</p>
                      </div>

                      <div className="text-right">
                        <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                          Approx. Cost
                        </p>

                        <p className="mt-2 text-xs font-black text-orange-400">
                          {car.fuelCost}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* MINI SPECS */}

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="border border-white/[0.07] p-3">
                      <p className="text-[6px] uppercase tracking-[0.15em] text-gray-600">
                        Mileage
                      </p>

                      <p className="mt-2 text-[10px] font-black">
                        {car.mileage}
                      </p>
                    </div>

                    <div className="border border-white/[0.07] p-3">
                      <p className="text-[6px] uppercase tracking-[0.15em] text-gray-600">
                        Seats
                      </p>

                      <p className="mt-2 text-[10px] font-black">{car.seats}</p>
                    </div>

                    <div className="border border-white/[0.07] p-3">
                      <p className="text-[6px] uppercase tracking-[0.15em] text-gray-600">
                        Deposit
                      </p>

                      <p className="mt-2 text-[10px] font-black">
                        {car.deposit}
                      </p>
                    </div>
                  </div>

                  {/* RENTAL DURATION */}

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5">
                    <div>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                        Maximum Rental
                      </p>

                      <p className="mt-2 text-xs font-black">{car.duration}</p>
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
                    className="group/cta mt-6 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-[8px] font-black uppercase tracking-[0.25em] text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.2)]"
                  >
                    View {car.model}
                    <span className="text-lg transition-transform duration-300 group-hover/cta:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* =====================================================
       BOTTOM INFORMATION
       ===================================================== */}

          <div className="mx-5 mt-2 border border-white/[0.08] bg-[#090b0c] sm:mx-8 lg:mx-12">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              <div className="border-b border-white/[0.08] p-6 sm:border-r lg:border-b-0">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Fleet Size
                </p>

                <p className="mt-2 text-sm font-black text-orange-400">10 Audi Models</p>
              </div>

              <div className="border-b border-white/[0.08] p-6 lg:border-b-0 lg:border-r">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Booking
                </p>

                <p className="mt-2 text-sm font-black">
                  Hourly / Daily / Weekly
                </p>
              </div>

              <div className="border-b border-white/[0.08] p-6 sm:border-r sm:border-b-0">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Fuel Policy
                </p>

                <p className="mt-2 text-sm font-black">Full → Full</p>
              </div>

              <div className="p-6">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Support
                </p>

                <p className="mt-2 text-sm font-black text-orange-400">
                  24 / 7 Roadside Assistance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CarDetails;
