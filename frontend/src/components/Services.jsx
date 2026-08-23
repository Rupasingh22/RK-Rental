import React from "react";

const Services = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-[#f6f8f3] px-6 py-24 sm:px-10 lg:px-16">
        {/* Background Elements */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-lime-300/25 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-200/25 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-orange-400" />

                <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-700">
                  Our Services
                </p>
              </div>

              <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.05em] text-gray-950 sm:text-6xl lg:text-7xl">
                How many
                <span className="block text-orange-600">services?</span>
              </h1>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-2xl text-lg leading-8 text-gray-500 sm:text-xl">
                From everyday essentials to premium experiences, RK Rental gives
                you access to the things you need — without the commitment of
                owning them.
              </p>
            </div>
          </div>

          {/* Service Count */}
          <div className="mt-16 flex flex-col gap-6 rounded-[2.5rem] bg-gray-950 p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-orange-400">
                <span className="text-4xl font-black text-gray-950">10</span>
              </div>

              <div>
                <p className="text-2xl font-black sm:text-3xl">
                  Rental categories
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Everything you need, available when you need it.
                </p>
              </div>
            </div>

            <div className="hidden h-px flex-1 bg-white/10 lg:mx-10 lg:block" />

            <p className="max-w-sm text-sm leading-6 text-gray-400">
              One platform. Multiple possibilities. Discover our complete range
              of rental services designed around modern lifestyles.
            </p>
          </div>

          {/* 10 Services */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                number: "01",
                name: "Apartments",
                subtitle: "Live comfortably",
                image:
                  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "02",
                name: "Cars",
                subtitle: "Drive your way",
                image:
                  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "03",
                name: "Bikes",
                subtitle: "Move freely",
                image:
                  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "04",
                name: "Villas",
                subtitle: "Escape beautifully",
                image:
                  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "05",
                name: "Furniture",
                subtitle: "Furnish smarter",
                image:
                  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "06",
                name: "Electronics",
                subtitle: "Tech on demand",
                image:
                  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "07",
                name: "Cameras",
                subtitle: "Capture moments",
                image:
                  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "08",
                name: "Equipment",
                subtitle: "Work without limits",
                image:
                  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "09",
                name: "Party Spaces",
                subtitle: "Celebrate bigger",
                image:
                  "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=700&q=85",
              },
              {
                number: "10",
                name: "Travel Gear",
                subtitle: "Go anywhere",
                image:
                  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
              },
            ].map((service) => (
              <div
                key={service.number}
                className="group relative h-[330px] overflow-hidden rounded-[2rem] bg-gray-900"
              >
                {/* Image */}
                <img
                  src={service.image}
                  alt={service.name}
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

                {/* Number */}
                <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/20 text-xs font-black text-white backdrop-blur-md">
                  {service.number}
                </div>

                {/* Arrow */}
                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                  ↗
                </div>

                {/* Content */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
                    {service.subtitle}
                  </p>

                  <h3 className="text-2xl font-black tracking-tight text-white">
                    {service.name}
                  </h3>

                  <div className="mt-3 h-1 w-8 rounded-full bg-orange-400 transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Note */}
          <div className="mt-10 flex flex-col gap-4 border-t border-gray-200 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-gray-500">
              More categories. More freedom. One rental ecosystem.
            </p>

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-500" />

              <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
                RK Rental
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#0a0c0a] px-6 py-28 text-white sm:px-10 lg:px-16">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[550px] w-[550px] rounded-full bg-lime-400/10 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-10 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-orange-400" />

                <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-400">
                  One Platform
                </p>
              </div>

              <h2 className="max-w-2xl text-5xl font-black leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                Whatever you need.
                <span className="block text-gray-500">Rent it.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-2xl text-lg leading-8 text-gray-400 sm:text-xl">
                RK Rental is designed to become your single destination for
                everyday needs, lifestyle upgrades, work essentials, travel,
                events and everything in between.
              </p>
            </div>
          </div>

          {/* Service Showcase */}
          <div className="mt-20 grid gap-5 lg:grid-cols-12">
            {/* Large Featured Service */}
            <div className="group relative min-h-[650px] overflow-hidden rounded-[3rem] lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=90"
                alt="Luxury property rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute right-7 top-7 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-xl">
                Most Popular
              </div>

              <div className="absolute bottom-8 left-8 right-8 sm:bottom-10 sm:left-10 sm:right-10">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                  Stay
                </p>

                <h3 className="mt-3 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
                  Homes, Villas
                  <br />& Apartments
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
                  From short stays to longer living, discover spaces that feel
                  comfortable, personal and ready for you.
                </p>

                <button className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-black text-gray-950 transition-all duration-300 hover:bg-lime-400">
                  Explore stays
                  <span>↗</span>
                </button>
              </div>
            </div>

            {/* Right Services */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
              {/* Cars */}
              <div className="group relative min-h-[315px] overflow-hidden rounded-[2.5rem] bg-[#171a16] p-7">
                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-lime-400/10 blur-3xl" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-orange-400">01</span>
                    <span className="text-2xl text-white/30 group-hover:text-orange-400">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                      Mobility
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Cars & SUVs</h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      City drives, road trips or special occasions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bikes */}
              <div className="group relative min-h-[315px] overflow-hidden rounded-[2.5rem] bg-orange-400 p-7 text-gray-950">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black">02</span>
                    <span className="text-2xl">↗</span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-800/60">
                      Move
                    </p>

                    <h3 className="mt-2 text-3xl font-black">
                      Bikes & Scooters
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-800/70">
                      Quick, flexible and perfect for everyday movement.
                    </p>
                  </div>
                </div>
              </div>

              {/* Furniture */}
              <div className="group relative min-h-[315px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-7">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-orange-400">03</span>
                    <span className="text-2xl text-white/30 group-hover:text-orange-400">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                      Living
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Furniture</h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Upgrade your space without permanent commitment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Electronics */}
              <div className="group relative min-h-[315px] overflow-hidden rounded-[2.5rem] bg-[#171a16] p-7">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-orange-400">04</span>
                    <span className="text-2xl text-white/30 group-hover:text-orange-400">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                      Technology
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Electronics</h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Cameras, laptops, speakers and modern tech on demand.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Categories */}
          <div className="mt-5 rounded-[3rem] border border-white/10 bg-white/[0.03] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                  Explore everything
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  One place. Endless possibilities.
                </h3>
              </div>

              <p className="max-w-sm text-sm leading-6 text-gray-500">
                Our categories are built around the way people actually live,
                work, travel and celebrate.
              </p>
            </div>

            {/* Category Pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "🏠 Apartments",
                "🏡 Villas",
                "🚗 Cars",
                "🏍️ Bikes",
                "🛋️ Furniture",
                "💻 Electronics",
                "📷 Cameras",
                "🎧 Audio Equipment",
                "🏕️ Camping Gear",
                "🎉 Party Equipment",
                "💼 Office Equipment",
                "🛠️ Tools",
                "🏋️ Fitness Equipment",
                "✈️ Travel Gear",
                "🎮 Gaming Equipment",
                "👗 Fashion & Accessories",
                "🎬 Production Equipment",
                "🏢 Event Spaces",
                "📦 Storage Spaces",
                "🚐 Vans & Campers",
              ].map((service) => (
                <div
                  key={service}
                  className="group cursor-pointer rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-gray-300 transition-all duration-300 hover:border-lime-400/40 hover:bg-lime-400 hover:text-gray-950"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Statement */}
          <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-xl font-bold leading-snug text-white sm:text-2xl">
              Don't buy it for a moment.
              <span className="text-orange-400">
                {" "}
                Rent it for exactly as long as you need it.
              </span>
            </p>

            <div className="flex shrink-0 items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(255,165,0,0.7)]" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
                RK Rental
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f6f8f3] px-6 py-28 sm:px-10 lg:px-16">
        {/* Background */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-300/25 blur-[130px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-emerald-200/25 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-orange-600" />

                <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-700">
                  Built Around You
                </p>
              </div>

              <h2 className="max-w-2xl text-5xl font-black leading-[0.95] tracking-[-0.05em] text-gray-950 sm:text-6xl lg:text-7xl">
                Whatever life
                <span className="block text-orange-400">looks like.</span>
              </h2>
            </div>

            <p className="max-w-2xl text-lg leading-8 text-gray-500 sm:text-xl lg:pb-2">
              A rental platform should adapt to your lifestyle — not the other
              way around. Discover flexible services for living, travelling,
              working, creating and celebrating.
            </p>
          </div>

          {/* Lifestyle Grid */}
          <div className="mt-20 grid gap-5 lg:grid-cols-12">
            {/* Stay */}
            <div className="group relative min-h-[620px] overflow-hidden rounded-[3rem] lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=90"
                alt="Luxury stay"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute left-7 top-7">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                  01 · Stay
                </span>
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-4xl font-black tracking-[-0.03em] text-white sm:text-5xl">
                  Find your
                  <span className="text-orange-400"> space.</span>
                </h3>

                <p className="mt-4 max-w-md text-sm leading-6 text-gray-300">
                  Apartments, villas, holiday homes, private spaces and more —
                  choose a place that matches your plans.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Apartments",
                    "Villas",
                    "Holiday Homes",
                    "Event Spaces",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="grid gap-5 lg:col-span-7 lg:grid-cols-2">
              {/* Travel */}
              <div className="group relative min-h-[300px] overflow-hidden rounded-[2.5rem] bg-gray-950 p-8 text-white">
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-orange-400/20 blur-[70px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">
                      02 · Travel
                    </span>

                    <span className="text-2xl text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                      ↗
                    </span>
                  </div>

                  <div>
                    <h3 className="text-3xl font-black sm:text-4xl">
                      Go further.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Cars, bikes, scooters, vans, campers and travel gear for
                      wherever you're headed next.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {["Cars", "Bikes", "Scooters", "Travel Gear"].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Work */}
              <div className="group relative min-h-[300px] overflow-hidden rounded-[2.5rem] bg-white p-8 shadow-sm">
                <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-orange-200/40 blur-[70px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-orange-700">
                      03 · Work
                    </span>

                    <span className="text-2xl text-gray-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-600">
                      ↗
                    </span>
                  </div>

                  <div>
                    <h3 className="text-3xl font-black text-gray-950 sm:text-4xl">
                      Work smarter.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Office furniture, laptops, cameras, tools and equipment
                      when your project needs them.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {["Electronics", "Furniture", "Tools", "Office Gear"].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Create */}
              <div className="group relative min-h-[300px] overflow-hidden rounded-[2.5rem] bg-orange-400 p-8 text-gray-950">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-800/60">
                      04 · Create
                    </span>

                    <span className="text-2xl transition-all duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>

                  <div>
                    <h3 className="text-3xl font-black sm:text-4xl">
                      Bring ideas
                      <br />
                      to life.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-800/70">
                      Professional cameras, audio equipment, lighting and
                      production gear without buying everything yourself.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {["Cameras", "Audio", "Lighting", "Production"].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-full bg-black/10 px-3 py-1.5 text-xs font-bold"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Celebrate */}
              <div className="group relative min-h-[300px] overflow-hidden rounded-[2.5rem] border border-gray-200 bg-[#e9ede5] p-8">
                <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-orange-300/40 blur-[70px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                      05 · Celebrate
                    </span>

                    <span className="text-2xl text-gray-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-lime-600">
                      ↗
                    </span>
                  </div>

                  <div>
                    <h3 className="text-3xl font-black text-gray-950 sm:text-4xl">
                      Make it
                      <br />
                      memorable.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Party equipment, event spaces, furniture and everything
                      needed to turn a gathering into an experience.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {["Party Gear", "Event Spaces", "Furniture", "Decor"].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 shadow-sm"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* More Services */}
          <div className="mt-5 rounded-[2.5rem] bg-white p-7 shadow-sm sm:p-10">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-600">
                  And there's more
                </p>

                <h3 className="mt-2 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
                  One rental platform.
                  <span className="text-gray-400"> Every possibility.</span>
                </h3>
              </div>

              <p className="max-w-lg text-sm leading-6 text-gray-500">
                Fashion, fitness equipment, camping gear, gaming setups,
                storage, commercial equipment and more — we're constantly
                expanding what you can access without owning.
              </p>
            </div>

            {/* Service Tags */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Fashion",
                "Fitness",
                "Camping",
                "Gaming",
                "Storage",
                "Commercial Equipment",
                "Construction Tools",
                "Baby Gear",
                "Pet Supplies",
                "Musical Instruments",
                "Drone Equipment",
                "Lighting",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-gray-200 bg-[#f7f8f4] px-5 py-2.5 text-sm font-semibold text-gray-600 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Closing Line */}
          <div className="mt-16 flex flex-col gap-5 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-xl font-bold leading-snug tracking-tight text-gray-950 sm:text-2xl">
              Whatever you're planning,
              <span className="text-orange-600">
                {" "}
                RK Rental helps you get ready for it.
              </span>
            </p>

            <span className="text-xs font-black uppercase tracking-[0.25em] text-gray-400">
              Rent without limits
            </span>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0a0c0a] px-6 py-28 text-white sm:px-10 lg:px-16">
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-[-180px] top-[15%] h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-[-180px] right-[-100px] h-[550px] w-[550px] rounded-full bg-orange-400/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-4xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />
                <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-400">
                  Premium Collection
                </p>
              </div>

              <h2 className="text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
                Access more.
                <span className="block text-gray-500">Own less.</span>
              </h2>
            </div>

            <div className="max-w-md lg:pb-2">
              <p className="text-lg leading-8 text-gray-400">
                Why purchase something you'll only use occasionally? RK Rental
                gives you access to premium products, spaces and experiences
                whenever you actually need them.
              </p>
            </div>
          </div>

          {/* Premium Categories */}
          <div className="mt-20 grid gap-5 lg:grid-cols-12">
            {/* Featured Card */}
            <div className="group relative min-h-[650px] overflow-hidden rounded-[3rem] lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=90"
                alt="Premium car rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute left-8 top-8 flex items-center gap-3">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] backdrop-blur-xl">
                  Featured
                </span>

                <span className="rounded-full bg-orange-400 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-gray-950">
                  Premium
                </span>
              </div>

              <div className="absolute bottom-8 left-8 right-8 sm:bottom-10 sm:left-10 sm:right-10">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  Drive
                </p>

                <h3 className="mt-3 text-4xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl">
                  Premium cars
                  <br />
                  <span className="text-gray-300">without the ownership.</span>
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                  From executive sedans to performance cars and spacious SUVs,
                  experience the vehicle you want for exactly as long as you
                  need.
                </p>

                <button className="mt-7 inline-flex items-center gap-4 rounded-full bg-white px-6 py-3.5 text-sm font-black text-gray-950 transition-all duration-300 hover:bg-orange-400">
                  Explore cars
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-950 text-white">
                    ↗
                  </span>
                </button>
              </div>
            </div>

            {/* Right Cards */}
            <div className="grid gap-5 lg:col-span-5">
              {/* Luxury Stay */}
              <div className="group relative min-h-[310px] overflow-hidden rounded-[2.5rem]">
                <img
                  src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1000&q=90"
                  alt="Luxury villa rental"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute bottom-7 left-7 right-7">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">
                        Stay
                      </p>

                      <h3 className="mt-2 text-3xl font-black">
                        Luxury Villas
                      </h3>

                      <p className="mt-2 max-w-sm text-sm text-gray-300">
                        Private spaces for weekends, vacations and unforgettable
                        moments.
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl text-gray-950 transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech */}
              <div className="group relative min-h-[310px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#171a16] p-8">
                <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-orange-400/15 blur-[80px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-400 text-lg font-black text-gray-950">
                      03
                    </div>

                    <span className="text-3xl text-white/20 transition-all duration-300 group-hover:text-orange-400">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-400">
                      Technology
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Pro Equipment</h3>

                    <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
                      Cameras, laptops, projectors, sound systems, gaming gear
                      and professional equipment — ready when your project is.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {["Camera", "Laptop", "Audio", "Gaming"].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-gray-500"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Matrix */}
          <div className="mt-5 rounded-[3rem] border border-white/10 bg-white/[0.03] p-7 sm:p-10">
            <div className="flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  The full collection
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  Built for every kind of need.
                </h3>
              </div>

              <p className="max-w-md text-sm leading-6 text-gray-500">
                From everyday essentials to specialized equipment, discover a
                growing collection designed around real-world use.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Luxury & Lifestyle",
                  items: "Premium Cars · Villas · Fashion · Accessories",
                },
                {
                  title: "Home & Living",
                  items: "Furniture · Appliances · Decor · Storage",
                },
                {
                  title: "Travel & Mobility",
                  items: "Cars · Bikes · Scooters · Campers · Travel Gear",
                },
                {
                  title: "Business & Office",
                  items: "Laptops · Desks · Projectors · Office Equipment",
                },
                {
                  title: "Events & Celebrations",
                  items: "Venues · Party Gear · Furniture · Decor · Lighting",
                },
                {
                  title: "Creative & Production",
                  items: "Cameras · Lenses · Audio · Lighting · Studio Gear",
                },
                {
                  title: "Sports & Fitness",
                  items: "Gym Equipment · Cycles · Sports Gear · Outdoor Kits",
                },
                {
                  title: "Construction & Tools",
                  items:
                    "Power Tools · Machinery · Safety Equipment · Hardware",
                },
                {
                  title: "Entertainment",
                  items: "Gaming · Speakers · Screens · Projectors · Consoles",
                },
              ].map((category, index) => (
                <div
                  key={category.title}
                  className="group rounded-[1.75rem] border border-white/10 bg-black/20 p-6 transition-all duration-300 hover:border-orange-400/30 hover:bg-orange-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-orange-400 group-hover:text-gray-950">
                      0{index + 1}
                    </span>

                    <span className="text-xl text-white/20 transition-colors group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-7 text-xl font-black group-hover:text-gray-950">
                    {category.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-gray-500 group-hover:text-gray-800/70">
                    {category.items}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="mt-6 overflow-hidden rounded-[2.5rem] bg-orange-400 px-7 py-9 sm:px-10 sm:py-11">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-gray-950/60">
                  The RK philosophy
                </p>

                <h3 className="mt-3 max-w-3xl text-3xl font-black leading-tight tracking-[-0.03em] text-gray-950 sm:text-4xl">
                  Don't let ownership decide what you can experience.
                </h3>
              </div>

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gray-950 text-2xl text-white shadow-xl">
                ↗
              </div>
            </div>
          </div>

          {/* Footer Line */}
          <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-bold text-white">
              More access. More freedom. More life.
            </p>

            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_18px_rgba(255,165,0,0.8)]" />
              <span className="text-xs font-black uppercase tracking-[0.25em] text-gray-500">
                RK Rental
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f5f7f1] px-6 py-28 sm:px-10 lg:px-16">
        {/* Background */}
        <div className="pointer-events-none absolute -left-48 top-10 h-[550px] w-[550px] rounded-full bg-orange-300/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-48 bottom-0 h-[550px] w-[550px] rounded-full bg-orange-200/30 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-600" />

                <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-700">
                  One Platform · Every Need
                </p>
              </div>

              <h2 className="max-w-3xl text-5xl font-black leading-[0.92] tracking-[-0.055em] text-gray-950 sm:text-6xl lg:text-8xl">
                Your life.
                <span className="block text-gray-400">Your rental.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-2xl text-lg leading-8 text-gray-500 sm:text-xl">
                From the things you use every day to the things you need only
                once, RK Rental brings an entire world of useful products,
                spaces and experiences together in one beautifully simple
                ecosystem.
              </p>
            </div>
          </div>

          {/* Main Lifestyle Showcase */}
          <div className="mt-20 grid gap-5 lg:grid-cols-12">
            {/* Left Feature */}
            <div className="relative min-h-[680px] overflow-hidden rounded-[3rem] bg-gray-950 lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90"
                alt="Premium rental lifestyle"
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/5" />

              {/* Floating Badge */}
              <div className="absolute left-7 top-7 flex items-center gap-3 rounded-full border border-white/20 bg-black/20 px-4 py-2.5 backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(255,165,0,0.8)]" />

                <span className="text-xs font-black uppercase tracking-[0.2em] text-white">
                  Designed for modern life
                </span>
              </div>

              {/* Main Copy */}
              <div className="absolute bottom-9 left-8 right-8 sm:bottom-11 sm:left-11 sm:right-11">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  More than a rental service
                </p>

                <h3 className="mt-4 max-w-3xl text-4xl font-black leading-[0.95] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                  Access the things
                  <br />
                  that make life
                  <span className="text-orange-400"> happen.</span>
                </h3>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                  Need a car for the weekend? A camera for your next project?
                  Furniture for a new space? Equipment for an event? RK Rental
                  makes access simple, flexible and purposeful.
                </p>
              </div>
            </div>

            {/* Right Feature Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
              {/* Everyday */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] bg-gray-950 p-7 text-white">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-400/15 blur-[70px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-400 text-sm font-black text-gray-950">
                      01
                    </span>

                    <span className="text-2xl text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-lime-400">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-400">
                      Everyday
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Live easier.</h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Furniture, appliances, electronics, vehicles and everyday
                      essentials whenever you need them.
                    </p>
                  </div>
                </div>
              </div>

              {/* Work */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] bg-white p-7">
                <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-orange-200/50 blur-[70px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-950 text-sm font-black text-white">
                      02
                    </span>

                    <span className="text-2xl text-gray-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-lime-600">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-700">
                      Work
                    </p>

                    <h3 className="mt-2 text-3xl font-black text-gray-950">
                      Build faster.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Professional equipment, office setups, tools and
                      technology without unnecessary investment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Travel */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] bg-orange-400 p-7 text-gray-950">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-950 text-sm font-black text-white">
                      03
                    </span>

                    <span className="text-2xl transition-all duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-gray-800/60">
                      Travel
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Go anywhere.</h3>

                    <p className="mt-3 text-sm leading-6 text-gray-800/70">
                      Cars, bikes, scooters, campers and travel accessories for
                      spontaneous plans and long journeys.
                    </p>
                  </div>
                </div>
              </div>

              {/* Create */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] border border-gray-200 bg-[#e9ede5] p-7">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200 bg-white text-sm font-black text-gray-950">
                      04
                    </span>

                    <span className="text-2xl text-gray-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-600">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-700">
                      Create
                    </p>

                    <h3 className="mt-2 text-3xl font-black text-gray-950">
                      Make something.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Cameras, lenses, lighting, audio and creative equipment
                      for ideas that deserve to be brought to life.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Universe */}
          <div className="mt-5 overflow-hidden rounded-[3rem] bg-gray-950 p-7 text-white sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              {/* Intro */}
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  The Rental Universe
                </p>

                <h3 className="mt-4 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
                  Whatever the
                  <span className="text-orange-400"> occasion.</span>
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
                  Our services are not limited to one type of customer or one
                  type of lifestyle. RK Rental is built to serve individuals,
                  families, creators, professionals and businesses.
                </p>
              </div>

              {/* Service List */}
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Homes & Stays", "Apartments · Villas · Holiday Homes"],
                  ["Mobility", "Cars · Bikes · Scooters · Vans"],
                  ["Home & Living", "Furniture · Appliances · Decor"],
                  ["Technology", "Laptops · Phones · Gaming · Electronics"],
                  ["Creative", "Cameras · Lenses · Audio · Lighting"],
                  ["Events", "Venues · Party Gear · Decor · Furniture"],
                  ["Sports & Fitness", "Gym · Cycles · Outdoor · Sports Gear"],
                  ["Tools & Equipment", "Power Tools · Machinery · Hardware"],
                  ["Travel", "Camping · Luggage · Outdoor Equipment"],
                  ["Business", "Office · Commercial · Professional Equipment"],
                  ["Fashion", "Clothing · Accessories · Premium Wear"],
                  ["Entertainment", "Projectors · Speakers · Consoles"],
                ].map(([title, items], index) => (
                  <div
                    key={title}
                    className="group rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-orange-400/40 hover:bg-orange-400"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-xs font-black text-orange-400 group-hover:text-gray-950">
                        {(index + 1).toString().padStart(2, "0")}
                      </span>

                      <span className="text-lg text-white/20 group-hover:text-gray-950">
                        ↗
                      </span>
                    </div>

                    <h4 className="mt-5 font-black text-white group-hover:text-gray-950">
                      {title}
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-gray-500 group-hover:text-gray-800/70">
                      {items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Highlight */}
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <div className="rounded-[2.5rem] bg-orange-400 p-8 text-gray-950 lg:col-span-2">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-gray-800/60">
                Our promise
              </p>

              <h3 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl">
                You shouldn't have to own everything to experience anything.
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-6 text-gray-800/70">
                Rent what you need. Use it. Return it. Move on to what's next.
                That's the freedom we're building with RK Rental.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-[2.5rem] border border-gray-200 bg-white p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-xl text-orange-400">
                ∞
              </div>

              <div className="mt-10">
                <p className="text-4xl font-black text-gray-950">Endless</p>

                <p className="mt-1 text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
                  possibilities
                </p>
              </div>
            </div>
          </div>

          {/* Closing */}
          <div className="mt-16 flex flex-col gap-5 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-xl font-bold leading-snug text-gray-950 sm:text-2xl">
              One account.
              <span className="text-orange-600"> Hundreds of possibilities.</span>
              <span className="text-gray-400"> One smarter way to rent.</span>
            </p>

            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_18px_rgba(132,204,22,0.7)]" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-gray-400">
                RK Rental
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f5f7f1] px-6 py-28 sm:px-10 lg:px-16">
        {/* Background */}
        <div className="pointer-events-none absolute -left-48 top-10 h-[550px] w-[550px] rounded-full bg-orange-300/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-48 bottom-0 h-[550px] w-[550px] rounded-full bg-orange-200/30 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-600" />

                <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-700">
                  One Platform · Every Need
                </p>
              </div>

              <h2 className="max-w-3xl text-5xl font-black leading-[0.92] tracking-[-0.055em] text-gray-950 sm:text-6xl lg:text-8xl">
                Your life.
                <span className="block text-gray-400">Your rental.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-2xl text-lg leading-8 text-gray-500 sm:text-xl">
                From the things you use every day to the things you need only
                once, RK Rental brings an entire world of useful products,
                spaces and experiences together in one beautifully simple
                ecosystem.
              </p>
            </div>
          </div>

          {/* Main Lifestyle Showcase */}
          <div className="mt-20 grid gap-5 lg:grid-cols-12">
            {/* Left Feature */}
            <div className="relative min-h-[680px] overflow-hidden rounded-[3rem] bg-gray-950 lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90"
                alt="Premium rental lifestyle"
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/5" />

              {/* Floating Badge */}
              <div className="absolute left-7 top-7 flex items-center gap-3 rounded-full border border-white/20 bg-black/20 px-4 py-2.5 backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(255,165,0,0.8)]" />

                <span className="text-xs font-black uppercase tracking-[0.2em] text-white">
                  Designed for modern life
                </span>
              </div>

              {/* Main Copy */}
              <div className="absolute bottom-9 left-8 right-8 sm:bottom-11 sm:left-11 sm:right-11">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  More than a rental service
                </p>

                <h3 className="mt-4 max-w-3xl text-4xl font-black leading-[0.95] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                  Access the things
                  <br />
                  that make life
                  <span className="text-orange-400"> happen.</span>
                </h3>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                  Need a car for the weekend? A camera for your next project?
                  Furniture for a new space? Equipment for an event? RK Rental
                  makes access simple, flexible and purposeful.
                </p>
              </div>
            </div>

            {/* Right Feature Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
              {/* Everyday */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] bg-gray-950 p-7 text-white">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-400/15 blur-[70px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-400 text-sm font-black text-gray-950">
                      01
                    </span>

                    <span className="text-2xl text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-400">
                      Everyday
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Live easier.</h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Furniture, appliances, electronics, vehicles and everyday
                      essentials whenever you need them.
                    </p>
                  </div>
                </div>
              </div>

              {/* Work */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] bg-white p-7">
                <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-orange-200/50 blur-[70px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-950 text-sm font-black text-white">
                      02
                    </span>

                    <span className="text-2xl text-gray-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-600">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-700">
                      Work
                    </p>

                    <h3 className="mt-2 text-3xl font-black text-gray-950">
                      Build faster.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Professional equipment, office setups, tools and
                      technology without unnecessary investment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Travel */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] bg-orange-400 p-7 text-gray-950">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-950 text-sm font-black text-white">
                      03
                    </span>

                    <span className="text-2xl transition-all duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-gray-800/60">
                      Travel
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Go anywhere.</h3>

                    <p className="mt-3 text-sm leading-6 text-gray-800/70">
                      Cars, bikes, scooters, campers and travel accessories for
                      spontaneous plans and long journeys.
                    </p>
                  </div>
                </div>
              </div>

              {/* Create */}
              <div className="group relative min-h-[325px] overflow-hidden rounded-[2.5rem] border border-gray-200 bg-[#e9ede5] p-7">
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200 bg-white text-sm font-black text-gray-950">
                      04
                    </span>

                    <span className="text-2xl text-gray-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-600">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-700">
                      Create
                    </p>

                    <h3 className="mt-2 text-3xl font-black text-gray-950">
                      Make something.
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                      Cameras, lenses, lighting, audio and creative equipment
                      for ideas that deserve to be brought to life.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Universe */}
          <div className="mt-5 overflow-hidden rounded-[3rem] bg-gray-950 p-7 text-white sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              {/* Intro */}
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  The Rental Universe
                </p>

                <h3 className="mt-4 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
                  Whatever the
                  <span className="text-orange-400"> occasion.</span>
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
                  Our services are not limited to one type of customer or one
                  type of lifestyle. RK Rental is built to serve individuals,
                  families, creators, professionals and businesses.
                </p>
              </div>

              {/* Service List */}
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Homes & Stays", "Apartments · Villas · Holiday Homes"],
                  ["Mobility", "Cars · Bikes · Scooters · Vans"],
                  ["Home & Living", "Furniture · Appliances · Decor"],
                  ["Technology", "Laptops · Phones · Gaming · Electronics"],
                  ["Creative", "Cameras · Lenses · Audio · Lighting"],
                  ["Events", "Venues · Party Gear · Decor · Furniture"],
                  ["Sports & Fitness", "Gym · Cycles · Outdoor · Sports Gear"],
                  ["Tools & Equipment", "Power Tools · Machinery · Hardware"],
                  ["Travel", "Camping · Luggage · Outdoor Equipment"],
                  ["Business", "Office · Commercial · Professional Equipment"],
                  ["Fashion", "Clothing · Accessories · Premium Wear"],
                  ["Entertainment", "Projectors · Speakers · Consoles"],
                ].map(([title, items], index) => (
                  <div
                    key={title}
                    className="group rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-lime-400/40 hover:bg-lime-400"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-xs font-black text-orange-400 group-hover:text-gray-950">
                        {(index + 1).toString().padStart(2, "0")}
                      </span>

                      <span className="text-lg text-white/20 group-hover:text-gray-950">
                        ↗
                      </span>
                    </div>

                    <h4 className="mt-5 font-black text-white group-hover:text-gray-950">
                      {title}
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-gray-500 group-hover:text-gray-800/70">
                      {items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Highlight */}
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <div className="rounded-[2.5rem] bg-orange-400 p-8 text-gray-950 lg:col-span-2">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-gray-800/60">
                Our promise
              </p>

              <h3 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-[-0.03em] sm:text-4xl">
                You shouldn't have to own everything to experience anything.
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-6 text-gray-800/70">
                Rent what you need. Use it. Return it. Move on to what's next.
                That's the freedom we're building with RK Rental.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-[2.5rem] border border-gray-200 bg-white p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-xl text-orange-400">
                ∞
              </div>

              <div className="mt-10">
                <p className="text-4xl font-black text-gray-950">Endless</p>

                <p className="mt-1 text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
                  possibilities
                </p>
              </div>
            </div>
          </div>

          {/* Closing */}
          <div className="mt-16 flex flex-col gap-5 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-xl font-bold leading-snug text-gray-950 sm:text-2xl">
              One account.
              <span className="text-orange-600"> Hundreds of possibilities.</span>
              <span className="text-gray-400"> One smarter way to rent.</span>
            </p>

            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_18px_rgba(132,204,22,0.7)]" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-gray-400">
                RK Rental
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#050705] px-6 py-28 text-white sm:px-10 lg:px-16">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -left-48 top-20 h-[600px] w-[600px] rounded-full bg-orange-400/10 blur-[150px]" />
        <div className="pointer-events-none absolute -right-48 bottom-0 h-[600px] w-[600px] rounded-full bg-emerald-400/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Top Header */}
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />

                <p className="text-xs font-black uppercase tracking-[0.35em] text-orange-400">
                  The RK Rental Ecosystem
                </p>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
                One place.
                <span className="block text-gray-500">Everything</span>
                <span className="block text-orange-400">you need.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="text-lg leading-8 text-gray-400 sm:text-xl">
                From your next home and daily commute to your biggest event,
                business project or weekend adventure — RK Rental brings
                thousands of possibilities into one seamless rental experience.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold text-gray-400">
                  Flexible
                </span>

                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold text-gray-400">
                  Convenient
                </span>

                <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold text-gray-400">
                  On Demand
                </span>

                <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-xs font-bold text-orange-400">
                  Built for You
                </span>
              </div>
            </div>
          </div>

          {/* Main CTA Card */}
          <div className="relative mt-20 overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310] p-7 sm:p-10 lg:p-14">
            {/* Grid Background */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                  backgroundSize: "55px 55px",
                }}
              />
            </div>

            {/* Glow */}
            <div className="pointer-events-none absolute right-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-orange-400/15 blur-[120px]" />

            <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              {/* Left */}
              <div>
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-400 text-2xl font-black text-gray-950 shadow-[0_0_40px_rgba(163,230,53,0.15)]">
                  RK
                </div>

                <h3 className="mt-8 max-w-3xl text-4xl font-black leading-[0.95] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  Stop buying for
                  <span className="text-gray-500"> temporary needs.</span>
                </h3>

                <p className="mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
                  Rent premium products, useful equipment, comfortable spaces
                  and unforgettable experiences whenever you need them. Use what
                  you need. Return it when you're done. Keep moving.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button className="group inline-flex items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_45px_rgba(163,230,53,0.2)]">
                    Explore All Services
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </button>

                  <button className="rounded-full border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08]">
                    List Your Product
                  </button>
                </div>
              </div>

              {/* Right Stats */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-4xl font-black text-white sm:text-5xl">
                        10+
                      </p>

                      <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                        Major Categories
                      </p>
                    </div>

                    <span className="text-3xl text-orange-400">∞</span>
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-4xl font-black text-white sm:text-5xl">
                        50+
                      </p>

                      <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                        Rental Possibilities
                      </p>
                    </div>

                    <span className="text-3xl text-orange-400">↗</span>
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-orange-400/20 bg-orange-400/10 p-6 backdrop-blur-xl sm:col-span-2 lg:col-span-1">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-4xl font-black text-orange-400 sm:text-5xl">
                        1
                      </p>

                      <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                        Complete Rental Ecosystem
                      </p>
                    </div>

                    <span className="text-3xl text-orange-400">✦</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Complete Service Directory */}
          <div className="mt-5 rounded-[3rem] border border-white/10 bg-white/[0.025] p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-5 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Complete Service Directory
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  What can you rent?
                </h3>
              </div>

              <p className="max-w-lg text-sm leading-6 text-gray-500">
                Explore our growing universe of rental categories — created for
                everyday life, ambitious work and memorable experiences.
              </p>
            </div>

            {/* Directory */}
            <div className="mt-8 grid gap-x-10 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Homes & Apartments",
                  items: "Apartments · Houses · Villas · Holiday Homes",
                },
                {
                  number: "02",
                  title: "Cars & Mobility",
                  items: "Cars · SUVs · Bikes · Scooters · Vans · Campers",
                },
                {
                  number: "03",
                  title: "Furniture & Home",
                  items: "Sofas · Beds · Tables · Appliances · Decor",
                },
                {
                  number: "04",
                  title: "Electronics & Tech",
                  items: "Laptops · Phones · Tablets · Gaming · Accessories",
                },
                {
                  number: "05",
                  title: "Camera & Production",
                  items: "Cameras · Lenses · Audio · Lighting · Studio Gear",
                },
                {
                  number: "06",
                  title: "Events & Celebrations",
                  items: "Venues · Party Equipment · Decor · Furniture",
                },
                {
                  number: "07",
                  title: "Sports & Fitness",
                  items: "Gym Equipment · Cycles · Sports Gear · Outdoor Kits",
                },
                {
                  number: "08",
                  title: "Tools & Machinery",
                  items: "Power Tools · Construction · Hardware · Equipment",
                },
                {
                  number: "09",
                  title: "Travel & Adventure",
                  items: "Camping · Luggage · Hiking · Adventure Equipment",
                },
                {
                  number: "10",
                  title: "Business & Office",
                  items: "Desks · Chairs · Projectors · Office Equipment",
                },
                {
                  number: "11",
                  title: "Fashion & Lifestyle",
                  items: "Clothing · Accessories · Premium Wear · Costumes",
                },
                {
                  number: "12",
                  title: "Entertainment",
                  items: "Speakers · Screens · Projectors · Consoles · Games",
                },
                {
                  number: "13",
                  title: "Baby & Family",
                  items: "Baby Gear · Strollers · Toys · Family Equipment",
                },
                {
                  number: "14",
                  title: "Pet Essentials",
                  items: "Pet Gear · Carriers · Accessories · Outdoor Kits",
                },
                {
                  number: "15",
                  title: "Commercial Equipment",
                  items: "Industrial Tools · Machinery · Professional Gear",
                },
              ].map((service) => (
                <div
                  key={service.number}
                  className="group flex items-start gap-4 border-b border-white/10 py-5 transition-all duration-300 hover:border-orange-400/30"
                >
                  <span className="mt-1 text-xs font-black text-orange-400">
                    {service.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-black text-white transition-colors group-hover:text-orange-400">
                        {service.title}
                      </h4>

                      <span className="text-gray-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                        ↗
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-gray-600">
                      {service.items}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Final Promise */}
          <div className="mt-5 overflow-hidden rounded-[3rem] bg-orange-400 px-7 py-12 text-gray-950 sm:px-10 lg:px-14 lg:py-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-800/60">
                  The RK Rental Promise
                </p>

                <h3 className="mt-5 max-w-5xl text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-7xl">
                  Need it for a day?
                  <br />
                  A week? A month?
                  <br />
                  <span className="text-gray-800/50">Just rent it.</span>
                </h3>

                <p className="mt-6 max-w-2xl text-base leading-7 text-gray-800/70 sm:text-lg">
                  We're building a world where access matters more than
                  ownership — giving people the freedom to choose what they
                  need, when they need it, without unnecessary commitment.
                </p>
              </div>

              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-gray-950 text-4xl text-orange-400 shadow-2xl lg:h-36 lg:w-36 lg:text-5xl">
                ↗
              </div>
            </div>
          </div>

          {/* Final Brand Line */}
          <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl font-black tracking-tight text-white">
                RK Rental
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Access more. Own less. Live more.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_20px_rgba(255,165,0,0.8)]" />

              <span className="text-xs font-black uppercase tracking-[0.28em] text-gray-500">
                The future of renting
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
