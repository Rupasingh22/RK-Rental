import React from "react";
import { Link } from "react-router-dom";

const CarRental = () => {
  return (
    <>
      <section className="relative min-h-[92vh] overflow-hidden bg-[#070907] text-white">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90"
          alt="Premium car rental"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />

        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[140px]" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
          {/* Top Label */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-14 bg-orange-400" />

            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-gray-300 backdrop-blur-md">
              RK Rental · Cars
            </span>
          </div>

          {/* Hero Heading */}
          <h1 className="max-w-5xl text-6xl font-black leading-[0.88] tracking-[-0.065em] sm:text-7xl md:text-8xl lg:text-[9rem]">
            Drive
            <span className="text-orange-400"> your way.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8 lg:text-xl">
            From everyday city drives to unforgettable road trips and premium
            experiences, find the right car for exactly as long as you need it.
            No long-term commitment. Just the freedom to move.
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/car-details"
              className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
            >
              Explore Cars
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
            <button className="rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10">
              View Premium Collection
            </button>
          </div>

          {/* Bottom Information Panel */}
          <div className="mt-16 grid max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 backdrop-blur-xl sm:grid-cols-3">
            {/* Stat 1 */}
            <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400 text-sm font-black text-gray-950">
                  01
                </span>

                <div>
                  <p className="text-2xl font-black">Economy</p>

                  <p className="text-xs uppercase tracking-[0.15em] text-gray-500">
                    Everyday drives
                  </p>
                </div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-400 text-sm font-black text-gray-950">
                  02
                </span>

                <div>
                  <p className="text-2xl font-black">Premium</p>

                  <p className="text-xs uppercase tracking-[0.15em] text-gray-500">
                    Elevated journeys
                  </p>
                </div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-sm font-black text-white">
                  03
                </span>

                <div>
                  <p className="text-2xl font-black">Luxury</p>

                  <p className="text-xs uppercase tracking-[0.15em] text-gray-500">
                    Unforgettable moments
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Floating Scroll Indicator */}
          <div className="absolute bottom-8 right-6 hidden items-center gap-4 sm:flex lg:right-16">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
              Discover the fleet
            </span>

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md">
              <span className="animate-bounce text-lg text-orange-400">↓</span>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#f4f6f0] px-6 py-28 sm:px-10 lg:px-16">
        {/* Ambient Background */}
        <div className="pointer-events-none absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-orange-300/25 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-[500px] w-[500px] rounded-full bg-orange-200/30 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-600" />

                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-700">
                  Explore The Fleet
                </p>
              </div>

              <h2 className="max-w-4xl text-5xl font-black leading-[0.9] tracking-[-0.055em] text-gray-950 sm:text-6xl lg:text-8xl">
                Find the car
                <span className="block text-gray-400">that fits</span>
                <span className="text-orange-600">your journey.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
              From efficient city cars to premium SUVs and luxury machines,
              choose your perfect ride with transparent pricing, flexible rental
              durations and all the essential details before you book.
            </p>
          </div>

          {/* Filter / Categories */}
          <div className="mt-14 flex flex-wrap gap-3">
            {[
              "All Cars",
              "Economy",
              "Sedan",
              "SUV",
              "Luxury",
              "Sports",
              "Electric",
              "7 Seater",
            ].map((category, index) => (
              <button
                key={category}
                className={`rounded-full px-5 py-3 text-xs font-black transition-all duration-300 ${
                  index === 0
                    ? "bg-gray-950 text-white shadow-lg"
                    : "border border-gray-200 bg-white text-gray-500 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Fleet Grid */}
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Featured Car */}
            <article className="group relative overflow-hidden rounded-[3rem] bg-gray-950 text-white lg:col-span-7">
              <div className="relative h-[430px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=90"
                  alt="Porsche 911"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                <div className="absolute left-7 top-7 flex flex-wrap gap-2">
                  <span className="rounded-full bg-orange-400 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-950">
                    Most Popular
                  </span>

                  <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                    Sports
                  </span>
                </div>

                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">
                    Porsche
                  </p>

                  <h3 className="mt-2 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
                    911 Carrera
                  </h3>

                  <p className="mt-2 text-sm text-gray-300">
                    Premium performance for extraordinary drives.
                  </p>
                </div>
              </div>

              {/* Featured Details */}
              <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
                {[
                  ["₹12,999", "Per Day"],
                  ["₹69,999", "Per Week"],
                  ["2", "Seats"],
                  ["Automatic", "Transmission"],
                ].map(([value, label]) => (
                  <div key={label} className="bg-gray-950 p-5">
                    <p className="text-lg font-black">{value}</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-600">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-5 p-6">
                <div>
                  <p className="text-xs font-bold text-gray-500">
                    Security deposit
                  </p>

                  <p className="mt-1 text-sm font-black">₹50,000 refundable</p>
                </div>

                <button className="group/btn flex items-center gap-3 rounded-full bg-orange-400 px-5 py-3 text-xs font-black text-gray-950 transition-all hover:bg-orange-300">
                  View Details
                  <span className="transition-transform group-hover/btn:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
            </article>

            {/* Right Cars */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
              {/* Car 2 */}
              <article className="group overflow-hidden rounded-[2.5rem] bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-[250px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1000&q=90"
                    alt="BMW 5 Series"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-gray-950 backdrop-blur">
                    Luxury
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-700">
                        BMW
                      </p>

                      <h3 className="mt-1 text-2xl font-black text-gray-950">
                        5 Series
                      </h3>
                    </div>

                    <span className="text-xl text-gray-300">↗</span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-gray-50 p-3">
                      <p className="text-sm font-black text-gray-950">₹7,499</p>
                      <p className="text-[9px] font-bold uppercase text-gray-400">
                        / day
                      </p>
                    </div>

                    <div className="rounded-xl bg-gray-50 p-3">
                      <p className="text-sm font-black text-gray-950">
                        ₹42,999
                      </p>
                      <p className="text-[9px] font-bold uppercase text-gray-400">
                        / week
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-bold text-gray-400">
                    <span>5 Seats</span>
                    <span>•</span>
                    <span>Automatic</span>
                    <span>•</span>
                    <span>Petrol</span>
                  </div>
                </div>
              </article>

              {/* Car 3 */}
              <article className="group overflow-hidden rounded-[2.5rem] bg-gray-950 text-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative h-[250px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=90"
                    alt="Range Rover"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 rounded-full bg-orange-400 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-gray-950">
                    Premium SUV
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">
                        Range Rover
                      </p>

                      <h3 className="mt-1 text-2xl font-black">Velar</h3>
                    </div>

                    <span className="text-xl text-white/30">↗</span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="text-sm font-black">₹10,999</p>
                      <p className="text-[9px] font-bold uppercase text-gray-600">
                        / day
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="text-sm font-black">₹61,999</p>
                      <p className="text-[9px] font-bold uppercase text-gray-600">
                        / week
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-bold text-gray-600">
                    <span>5 Seats</span>
                    <span>•</span>
                    <span>Automatic</span>
                    <span>•</span>
                    <span>Diesel</span>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Full Fleet Details */}
          <div className="mt-5 overflow-hidden rounded-[3rem] bg-white shadow-sm">
            <div className="border-b border-gray-100 p-7 sm:p-10">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-700">
                    Know Before You Book
                  </p>

                  <h3 className="mt-3 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
                    Everything you need to choose the right car.
                  </h3>
                </div>

                <p className="max-w-md text-sm leading-6 text-gray-500">
                  Transparent information from price and brand to duration,
                  mileage, deposit and booking requirements.
                </p>
              </div>
            </div>

            {/* Detail Rows */}
            <div className="divide-y divide-gray-100">
              {[
                {
                  title: "Rental Duration",
                  value: "1 Day → 30+ Days",
                  description:
                    "Choose a short weekend rental or keep your car for weeks. Long-term plans can unlock better rates.",
                },
                {
                  title: "Pricing",
                  value: "Daily · Weekly · Monthly",
                  description:
                    "See the exact rental price before booking. Weekly and monthly packages can offer better value.",
                },
                {
                  title: "Brands",
                  value: "Multiple Premium Brands",
                  description:
                    "Choose from economy, premium, luxury, SUV, sports and electric vehicles across leading brands.",
                },
                {
                  title: "Mileage",
                  value: "Flexible Mileage Plans",
                  description:
                    "Every listing clearly shows its included mileage and applicable additional-kilometre charges.",
                },
                {
                  title: "Security Deposit",
                  value: "Refundable Deposit",
                  description:
                    "The required refundable security deposit is displayed clearly before you confirm your booking.",
                },
                {
                  title: "Pickup & Delivery",
                  value: "Flexible Options",
                  description:
                    "Depending on the listing, choose a convenient pickup point or available delivery option.",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="group grid gap-5 p-7 transition-colors duration-300 hover:bg-[#f7f9f4] sm:grid-cols-[70px_0.7fr_1fr] sm:items-center sm:p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-950 text-xs font-black text-orange-400 transition-all duration-300 group-hover:bg-orange-400 group-hover:text-gray-950">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h4 className="text-lg font-black text-gray-950">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-sm font-bold text-orange-700">
                      {item.value}
                    </p>
                  </div>

                  <p className="max-w-xl text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Trust Strip */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Transparent Pricing", "No confusing surprises."],
              ["02", "Flexible Duration", "Rent for days or longer."],
              ["03", "Verified Listings", "Clear vehicle information."],
              ["04", "Easy Booking", "Simple from start to finish."],
            ].map(([number, title, text]) => (
              <div
                key={number}
                className="rounded-[2rem] border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400"
              >
                <span className="text-xs font-black text-orange-700">
                  {number}
                </span>

                <h4 className="mt-7 font-black text-gray-950">{title}</h4>

                <p className="mt-2 text-xs leading-5 text-gray-500">{text}</p>
              </div>
            ))}
          </div>

          {/* Closing */}
          <div className="mt-16 flex flex-col gap-5 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-xl font-bold leading-snug text-gray-950 sm:text-2xl">
              The right car isn't just a vehicle.
              <span className="text-orange-400">
                {" "}
                It's the beginning of your next journey.
              </span>
            </p>

            <span className="text-xs font-black uppercase tracking-[0.25em] text-gray-400">
              RK Rental · Drive Freely
            </span>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#080a08] px-6 py-28 text-white sm:px-10 lg:px-16">
        {/* Ambient Lights */}
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[550px] w-[550px] rounded-full bg-orange-400/10 blur-[150px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[550px] w-[550px] rounded-full bg-emerald-400/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />

                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Find Your Perfect Drive
                </p>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
                One fleet.
                <span className="block text-gray-500">Every kind</span>
                <span className="block text-orange-400">of journey.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              Whether you're looking for an affordable city companion, a
              family-friendly SUV or a machine built for pure performance,
              choose a car around your journey — not the other way around.
            </p>
          </div>

          {/* Category Navigation */}
          <div className="mt-16 flex gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[
              "All Cars",
              "Economy",
              "Sedan",
              "SUV",
              "Luxury",
              "Sports",
              "Electric",
              "7 Seater",
            ].map((item, index) => (
              <button
                key={item}
                className={`shrink-0 rounded-full px-6 py-3 text-xs font-black transition-all duration-300 ${
                  index === 0
                    ? "bg-orange-400 text-gray-950 shadow-[0_0_30px_rgba(255,165,0,0.15)]"
                    : "border border-white/10 bg-white/[0.03] text-gray-500 hover:border-orange-400/40 hover:bg-orange-400 hover:text-gray-950"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Featured Fleet */}
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {/* Main Featured Vehicle */}
            <article className="group relative min-h-[680px] overflow-hidden rounded-[3rem] border border-white/10 lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=90"
                alt="Porsche 911 Carrera"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

              {/* Top Badge */}
              <div className="absolute left-7 right-7 top-7 flex items-center justify-between">
                <span className="rounded-full bg-orange-400 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-950">
                  Featured Vehicle
                </span>

                <span className="rounded-full border border-white/15 bg-black/20 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                  Sports
                </span>
              </div>

              {/* Vehicle Info */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  Porsche
                </p>

                <h3 className="mt-2 text-4xl font-black tracking-[-0.05em] sm:text-6xl">
                  911 Carrera
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-6 text-gray-300">
                  A performance icon for drivers who want every kilometre to
                  feel extraordinary.
                </p>

                {/* Specs */}
                <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    ["₹12,999", "Per Day"],
                    ["₹69,999", "Per Week"],
                    ["2 Seats", "Capacity"],
                    ["Automatic", "Transmission"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-md"
                    >
                      <p className="text-sm font-black text-white">{value}</p>

                      <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.15em] text-gray-500">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
                      Refundable security deposit
                    </p>

                    <p className="mt-1 text-sm font-black">₹50,000</p>
                  </div>

                  <button className="group/btn inline-flex items-center justify-center gap-4 rounded-full bg-white px-6 py-3.5 text-xs font-black text-gray-950 transition-all duration-300 hover:bg-orange-400">
                    View Full Details
                    <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </div>
            </article>

            {/* Side Fleet */}
            <div className="grid gap-5 lg:col-span-5">
              {/* BMW */}
              <article className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#111411]">
                <div className="grid h-full sm:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative min-h-[280px] overflow-hidden sm:min-h-full">
                    <img
                      src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=90"
                      alt="BMW luxury car"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111411] sm:bg-gradient-to-r" />
                  </div>

                  <div className="flex flex-col justify-between p-7">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">
                        Luxury Sedan
                      </span>

                      <span className="text-xl text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                        ↗
                      </span>
                    </div>

                    <div className="mt-8 sm:mt-0">
                      <p className="text-xs font-bold text-gray-600">BMW</p>

                      <h3 className="mt-1 text-3xl font-black">5 Series</h3>

                      <div className="mt-5 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-sm font-black">₹7,499</p>

                          <p className="text-[9px] uppercase tracking-wider text-gray-600">
                            Per Day
                          </p>
                        </div>

                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-sm font-black">₹42,999</p>

                          <p className="text-[9px] uppercase tracking-wider text-gray-600">
                            Per Week
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-[10px] font-bold text-gray-600">
                        <span>5 Seats</span>
                        <span>•</span>
                        <span>Automatic</span>
                        <span>•</span>
                        <span>Petrol</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Range Rover */}
              <article className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#111411]">
                <div className="grid h-full sm:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative min-h-[280px] overflow-hidden sm:min-h-full">
                    <img
                      src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=90"
                      alt="Luxury SUV"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111411] sm:bg-gradient-to-r" />
                  </div>

                  <div className="flex flex-col justify-between p-7">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">
                        Premium SUV
                      </span>

                      <span className="text-xl text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                        ↗
                      </span>
                    </div>

                    <div className="mt-8 sm:mt-0">
                      <p className="text-xs font-bold text-gray-600">
                        Range Rover
                      </p>

                      <h3 className="mt-1 text-3xl font-black">Velar</h3>

                      <div className="mt-5 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-sm font-black">₹10,999</p>

                          <p className="text-[9px] uppercase tracking-wider text-gray-600">
                            Per Day
                          </p>
                        </div>

                        <div className="rounded-xl bg-white/5 p-3">
                          <p className="text-sm font-black">₹61,999</p>

                          <p className="text-[9px] uppercase tracking-wider text-gray-600">
                            Per Week
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-[10px] font-bold text-gray-600">
                        <span>5 Seats</span>
                        <span>•</span>
                        <span>Automatic</span>
                        <span>•</span>
                        <span>Diesel</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Rental Intelligence */}
          <div className="mt-5 overflow-hidden rounded-[3rem] border border-white/10 bg-white/[0.03]">
            <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
              {/* Intro */}
              <div className="border-b border-white/10 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Rental Details
                </p>

                <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                  Everything
                  <span className="text-gray-500"> before you book.</span>
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-500">
                  No hidden information. Every vehicle should tell you exactly
                  what you're paying for, how long you can keep it and what
                  comes with the rental.
                </p>

                <div className="mt-8 rounded-2xl border border-orange-400/10 bg-orange-400/5 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">
                    RK Rental Standard
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Clear pricing. Clear terms. Better decisions.
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="divide-y divide-white/10">
                {[
                  {
                    number: "01",
                    title: "Rental Duration",
                    value: "1 Day → 30+ Days",
                    text: "Choose a short-term trip, weekend escape, weekly rental or longer stay depending on the vehicle.",
                  },
                  {
                    number: "02",
                    title: "Pricing Plans",
                    value: "Daily · Weekly · Monthly",
                    text: "Every listing can show daily, weekly and monthly pricing so you can compare the option that works best for you.",
                  },
                  {
                    number: "03",
                    title: "Vehicle Brand",
                    value: "Economy → Luxury",
                    text: "Browse multiple manufacturers and categories, from practical everyday vehicles to premium performance cars.",
                  },
                  {
                    number: "04",
                    title: "Mileage",
                    value: "Included + Extra KM",
                    text: "The included mileage and additional-kilometre charges should always be visible before confirming your booking.",
                  },
                  {
                    number: "05",
                    title: "Security Deposit",
                    value: "Refundable",
                    text: "The required security deposit is displayed upfront and is refundable according to the rental terms.",
                  },
                  {
                    number: "06",
                    title: "Pickup & Delivery",
                    value: "Flexible Options",
                    text: "Depending on the vehicle, choose an available pickup point or convenient delivery option.",
                  },
                  {
                    number: "07",
                    title: "Fuel Policy",
                    value: "Clearly Listed",
                    text: "Know the applicable fuel or charging policy before starting your rental.",
                  },
                  {
                    number: "08",
                    title: "Booking Requirements",
                    value: "Simple & Transparent",
                    text: "See the required documents, eligibility criteria and booking conditions before payment.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="group grid gap-5 p-7 transition-all duration-300 hover:bg-orange-400 sm:grid-cols-[55px_0.7fr_1fr] sm:items-center sm:p-8"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-xs font-black text-orange-400 transition-all duration-300 group-hover:bg-gray-950 group-hover:text-orange-400">
                      {item.number}
                    </span>

                    <div>
                      <h4 className="font-black text-white group-hover:text-gray-950">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs font-bold text-orange-400 group-hover:text-gray-800">
                        {item.value}
                      </p>
                    </div>

                    <p className="text-sm leading-6 text-gray-500 group-hover:text-gray-800/70">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Car Class Explorer */}
          <div className="mt-5">
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                  Choose By Lifestyle
                </p>

                <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                  What are you driving for?
                </h3>
              </div>

              <p className="max-w-md text-sm leading-6 text-gray-500">
                Different plans need different cars. Start with your purpose,
                then find the vehicle that fits.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "City",
                  text: "Compact & efficient",
                  price: "From ₹1,499/day",
                  icon: "01",
                },
                {
                  title: "Family",
                  text: "Comfortable & spacious",
                  price: "From ₹2,499/day",
                  icon: "02",
                },
                {
                  title: "Business",
                  text: "Executive & premium",
                  price: "From ₹5,999/day",
                  icon: "03",
                },
                {
                  title: "Experience",
                  text: "Luxury & performance",
                  price: "From ₹9,999/day",
                  icon: "04",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/40 hover:bg-orange-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-xs font-black text-orange-400 group-hover:bg-gray-950">
                      {item.icon}
                    </span>

                    <span className="text-xl text-white/20 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-8 text-2xl font-black group-hover:text-gray-950">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500 group-hover:text-gray-800/70">
                    {item.text}
                  </p>

                  <p className="mt-5 text-xs font-black text-orange-400 group-hover:text-gray-950">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-6 overflow-hidden rounded-[3rem] bg-orange-400 px-7 py-10 text-gray-950 sm:px-10 lg:px-14">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-800/60">
                  Your next drive starts here
                </p>

                <h3 className="mt-3 max-w-4xl text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                  Don't just choose a car.
                  <span className="text-gray-800/50">
                    {" "}
                    Choose how you want to feel on the road.
                  </span>
                </h3>
              </div>

              <button className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-gray-950 px-7 py-4 text-sm font-black text-white transition-all duration-300 hover:scale-105 hover:bg-gray-900">
                Browse Fleet
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-400 text-gray-950 transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* Footer Line */}
          <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xl font-black">
              More choice.
              <span className="text-orange-400"> More freedom.</span>
            </p>

            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_20px_rgba(255,165,0,0.8)]" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-gray-600">
                RK Rental · Cars
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#f4f6ef] px-6 py-28 text-gray-950 sm:px-10 lg:px-16">
        {/* Ambient Background */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-300/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-[500px] w-[500px] rounded-full bg-amber-200/40 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Header */}
          <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-600" />

                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-700">
                  Beyond The Car
                </p>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.9] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
                Renting should
                <span className="block text-gray-400">feel</span>
                <span className="text-orange-600">effortless.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
              A premium rental experience is more than selecting a vehicle. From
              choosing your dates to returning the keys, every step should be
              simple, transparent and designed around you.
            </p>
          </div>

          {/* Journey Timeline */}
          <div className="relative mt-20">
            {/* Connecting Line */}
            <div className="absolute left-[27px] top-8 hidden h-[calc(100%-64px)] w-px bg-gradient-to-b from-orange-400 via-gray-200 to-orange-400 lg:block" />

            <div className="space-y-4">
              {[
                {
                  no: "01",
                  title: "Choose Your Car",
                  tag: "Discover",
                  text: "Compare cars by brand, category, price, transmission, fuel type, seating capacity and purpose.",
                  details: ["Economy", "SUV", "Luxury", "Sports", "Electric"],
                },
                {
                  no: "02",
                  title: "Pick Your Dates",
                  tag: "Flexible Duration",
                  text: "Select exactly when you want the vehicle and how long you need it — from a single day to extended rentals.",
                  details: [
                    "1 Day",
                    "Weekend",
                    "7 Days",
                    "15 Days",
                    "30+ Days",
                  ],
                },
                {
                  no: "03",
                  title: "Understand The Price",
                  tag: "Transparent Pricing",
                  text: "See rental charges, deposits, mileage rules and applicable terms before you commit to the booking.",
                  details: [
                    "Daily Rate",
                    "Weekly Rate",
                    "Monthly Rate",
                    "Deposit",
                    "Mileage",
                  ],
                },
                {
                  no: "04",
                  title: "Book With Confidence",
                  tag: "Secure Booking",
                  text: "Review the vehicle details, booking requirements and rental conditions, then confirm your reservation.",
                  details: [
                    "Verified Details",
                    "Clear Terms",
                    "Secure Payment",
                    "Booking Confirmation",
                  ],
                },
                {
                  no: "05",
                  title: "Pick Up & Drive",
                  tag: "Your Journey Begins",
                  text: "Collect your vehicle through the available pickup or delivery option and start your journey.",
                  details: [
                    "Pickup",
                    "Delivery",
                    "Vehicle Check",
                    "Ready To Drive",
                  ],
                },
                {
                  no: "06",
                  title: "Return & Complete",
                  tag: "Easy Finish",
                  text: "Return the vehicle according to the agreed terms and complete your rental experience smoothly.",
                  details: [
                    "Return Check",
                    "Mileage Check",
                    "Final Review",
                    "Deposit Process",
                  ],
                },
              ].map((step, index) => (
                <div
                  key={step.no}
                  className="group relative grid gap-6 rounded-[2.5rem] border border-gray-200 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_25px_80px_rgba(20,30,10,0.10)] sm:p-8 lg:grid-cols-[70px_0.75fr_1fr] lg:items-center lg:p-9"
                >
                  {/* Number */}
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-sm font-black text-orange-400 transition-all duration-500 group-hover:rotate-6 group-hover:bg-orange-400 group-hover:text-gray-950">
                    {step.no}
                  </div>

                  {/* Title */}
                  <div>
                    <div className="mb-3 inline-flex rounded-full bg-orange-100 px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-orange-700">
                      {step.tag}
                    </div>

                    <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
                      {step.text}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {step.details.map((detail) => (
                      <span
                        key={detail}
                        className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-gray-500 transition-all duration-300 group-hover:border-orange-200 group-hover:bg-orange-50 group-hover:text-gray-800"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Intelligence */}
          <div className="mt-5 overflow-hidden rounded-[3rem] bg-gray-950 text-white">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              {/* Left */}
              <div className="relative overflow-hidden p-8 sm:p-12">
                <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-orange-400/15 blur-[100px]" />

                <div className="relative">
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                    Smart Rental Economics
                  </p>

                  <h3 className="mt-5 max-w-lg text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                    The longer you
                    <span className="text-gray-500"> rent,</span>
                    the smarter it can get.
                  </h3>

                  <p className="mt-6 max-w-lg text-sm leading-7 text-gray-500">
                    Different rental periods can offer different value. Make the
                    duration work for your plans instead of paying for ownership
                    you don't need.
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-400 font-black text-gray-950">
                      ₹
                    </div>

                    <div>
                      <p className="text-sm font-black">
                        Transparent Before Checkout
                      </p>

                      <p className="mt-1 text-xs text-gray-600">
                        Compare your options before booking.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing Cards */}
              <div className="grid border-t border-white/10 sm:grid-cols-3 lg:border-l lg:border-t-0">
                {[
                  {
                    title: "Daily",
                    price: "₹1,499+",
                    unit: "/ day",
                    text: "Perfect for quick trips, city drives and short plans.",
                    active: false,
                  },
                  {
                    title: "Weekly",
                    price: "₹8,999+",
                    unit: "/ week",
                    text: "Ideal for holidays, business travel and extended stays.",
                    active: true,
                  },
                  {
                    title: "Monthly",
                    price: "₹29,999+",
                    unit: "/ month",
                    text: "Built for longer commitments without buying a vehicle.",
                    active: false,
                  },
                ].map((plan) => (
                  <div
                    key={plan.title}
                    className={`group relative flex flex-col justify-between p-7 transition-all duration-500 hover:bg-white/[0.05] sm:p-8 ${
                      plan.active ? "bg-orange-400 text-gray-950" : ""
                    }`}
                  >
                    {plan.active && (
                      <span className="absolute right-6 top-6 rounded-full bg-gray-950 px-3 py-1 text-[8px] font-black uppercase tracking-[0.2em] text-orange-400">
                        Popular
                      </span>
                    )}

                    <div>
                      <p
                        className={`text-xs font-black uppercase tracking-[0.2em] ${
                          plan.active ? "text-gray-800" : "text-orange-400"
                        }`}
                      >
                        {plan.title}
                      </p>

                      <div className="mt-7 flex items-end gap-1">
                        <span className="text-4xl font-black tracking-[-0.05em]">
                          {plan.price}
                        </span>

                        <span
                          className={`mb-1 text-xs ${
                            plan.active ? "text-gray-700" : "text-gray-600"
                          }`}
                        >
                          {plan.unit}
                        </span>
                      </div>

                      <p
                        className={`mt-5 text-sm leading-6 ${
                          plan.active ? "text-gray-800/70" : "text-gray-500"
                        }`}
                      >
                        {plan.text}
                      </p>
                    </div>

                    <div className="mt-10">
                      <div
                        className={`h-px w-full ${
                          plan.active ? "bg-gray-950/15" : "bg-white/10"
                        }`}
                      />

                      <div className="mt-5 flex items-center justify-between">
                        <span
                          className={`text-[9px] font-black uppercase tracking-[0.15em] ${
                            plan.active ? "text-gray-700" : "text-gray-600"
                          }`}
                        >
                          Flexible
                        </span>

                        <span
                          className={`transition-transform duration-300 group-hover:translate-x-1 ${
                            plan.active ? "text-gray-950" : "text-orange-400"
                          }`}
                        >
                          ↗
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What Is Included */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
            {/* Intro Card */}
            <div className="rounded-[3rem] bg-orange-400 p-8 sm:p-10 lg:p-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-xl font-black text-orange-400">
                ✓
              </div>

              <p className="mt-10 text-xs font-black uppercase tracking-[0.3em] text-gray-800/60">
                Know Your Rental
              </p>

              <h3 className="mt-4 text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                Nothing important
                <span className="text-gray-800/50"> should be hidden.</span>
              </h3>

              <p className="mt-6 text-sm leading-7 text-gray-800/70">
                Every vehicle listing can present the information you need to
                make a confident decision before you pay.
              </p>
            </div>

            {/* Feature Matrix */}
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: "₹",
                  title: "Price Breakdown",
                  text: "Daily, weekly and monthly rental pricing.",
                },
                {
                  icon: "↔",
                  title: "Rental Duration",
                  text: "Understand minimum and maximum rental periods.",
                },
                {
                  icon: "◈",
                  title: "Vehicle Brand",
                  text: "Know the manufacturer and exact vehicle model.",
                },
                {
                  icon: "KM",
                  title: "Mileage",
                  text: "See included kilometres and additional charges.",
                },
                {
                  icon: "5",
                  title: "Seating",
                  text: "Choose based on passenger capacity.",
                },
                {
                  icon: "A",
                  title: "Transmission",
                  text: "Automatic or manual — clearly displayed.",
                },
                {
                  icon: "⚡",
                  title: "Fuel / EV",
                  text: "Petrol, diesel, hybrid or electric options.",
                },
                {
                  icon: "↗",
                  title: "Pickup Options",
                  text: "Available pickup and delivery information.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-[2rem] border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-950 text-xs font-black text-orange-400 transition-transform duration-500 group-hover:rotate-6">
                      {feature.icon}
                    </span>

                    <span className="text-lg text-gray-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-600">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-7 font-black text-gray-950">
                    {feature.title}
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-gray-500">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Experience Banner */}
          <div className="relative mt-5 overflow-hidden rounded-[3rem] bg-[#111411] px-7 py-12 text-white sm:px-10 lg:px-14 lg:py-14">
            <div className="pointer-events-none absolute right-[-150px] top-[-180px] h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[120px]" />

            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  RK Rental Philosophy
                </p>

                <h3 className="mt-4 max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                  You don't need to own
                  <span className="text-gray-500"> the journey.</span>
                  <span className="block text-orange-400">
                    Just experience it.
                  </span>
                </h3>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                  Choose the vehicle. Choose the dates. Understand the cost.
                  Book with confidence. Then enjoy the road.
                </p>
              </div>

              <button className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-300 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_45px_rgba(245,158,11,0.2)]">
                Start Exploring
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Trust Metrics */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Transparent", "Clear pricing & rental terms"],
              ["02", "Flexible", "Short & long-term options"],
              ["03", "Detailed", "Vehicle information upfront"],
              ["04", "Simple", "Designed for easy booking"],
            ].map(([number, title, text]) => (
              <div
                key={number}
                className="group rounded-[2rem] border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-300 hover:bg-orange-400"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-orange-700 group-hover:text-gray-950">
                    {number}
                  </span>

                  <span className="text-gray-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gray-950">
                    ↗
                  </span>
                </div>

                <h4 className="mt-8 text-lg font-black">{title}</h4>

                <p className="mt-2 text-xs leading-5 text-gray-500 group-hover:text-gray-800/70">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#070907] px-6 py-28 text-white sm:px-10 lg:px-16">
        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-52 top-20 h-[600px] w-[600px] rounded-full bg-orange-400/10 blur-[150px]" />
        <div className="pointer-events-none absolute -right-52 bottom-20 h-[600px] w-[600px] rounded-full bg-emerald-400/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Heading */}
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-xs font-black uppercase tracking-[0.35em] text-orange-400">
                  Rental Planner
                </span>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.88] tracking-[-0.065em] sm:text-6xl lg:text-8xl">
                Your plans.
                <span className="block text-gray-600">Your duration.</span>
                <span className="block text-orange-400">Your perfect car.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
              Compare vehicle categories, rental duration, pricing, capacity,
              fuel type and comfort level before choosing the car that matches
              your journey.
            </p>
          </div>

          {/* Planner Bar */}
          <div className="mt-16 rounded-[2.5rem] border border-white/10 bg-white/[0.035] p-4 backdrop-blur-xl">
            <div className="grid gap-3 lg:grid-cols-4">
              <div className="rounded-[1.5rem] bg-white/[0.05] p-5">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
                  I Need It For
                </p>

                <p className="mt-3 text-lg font-black">Weekend Trip</p>

                <p className="mt-1 text-xs text-gray-600">2–3 days</p>
              </div>

              <div className="rounded-[1.5rem] bg-white/[0.05] p-5">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
                  Car Type
                </p>

                <p className="mt-3 text-lg font-black">SUV</p>

                <p className="mt-1 text-xs text-gray-600">
                  Spacious & comfortable
                </p>
              </div>

              <div className="rounded-[1.5rem] bg-white/[0.05] p-5">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
                  Passengers
                </p>

                <p className="mt-3 text-lg font-black">4–7 People</p>

                <p className="mt-1 text-xs text-gray-600">
                  Family / group travel
                </p>
              </div>

              <button className="group rounded-[1.5rem] bg-orange-400 p-5 text-left text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(245,158,11,0.18)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-800">
                      Smart Match
                    </p>

                    <p className="mt-3 text-lg font-black">Find My Car</p>
                  </div>

                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-950 text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Comparison Header */}
          <div className="mt-20 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                Compare The Fleet
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Built for every kind of journey.
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(245,158,11,0.8)]" />

              <span className="text-xs font-bold text-gray-600">
                6 categories available
              </span>
            </div>
          </div>

          {/* Comparison Cards */}
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              {
                type: "01",
                category: "Economy",
                title: "City Essential",
                image:
                  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=90",
                price: "₹1,499",
                weekly: "₹8,999",
                monthly: "₹29,999",
                seats: "4–5",
                fuel: "Petrol / CNG",
                transmission: "Manual / Auto",
                ideal: "Daily commute",
              },
              {
                type: "02",
                category: "SUV",
                title: "Adventure Ready",
                image:
                  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=90",
                price: "₹3,999",
                weekly: "₹23,999",
                monthly: "₹79,999",
                seats: "5–7",
                fuel: "Petrol / Diesel",
                transmission: "Automatic",
                ideal: "Road trips",
              },
              {
                type: "03",
                category: "Luxury",
                title: "Executive Class",
                image:
                  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=90",
                price: "₹7,499",
                weekly: "₹42,999",
                monthly: "₹1,49,999",
                seats: "4–5",
                fuel: "Petrol / Hybrid",
                transmission: "Automatic",
                ideal: "Premium travel",
              },
            ].map((car) => (
              <article
                key={car.type}
                className="group overflow-hidden rounded-[2.75rem] border border-white/10 bg-[#101310] transition-all duration-700 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
              >
                {/* Image */}
                <div className="relative h-[300px] overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.title}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101310] via-transparent to-black/20" />

                  <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                    <span className="rounded-full bg-orange-400 px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] text-gray-950">
                      {car.category}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20 text-sm backdrop-blur-md">
                      {car.type}
                    </span>
                  </div>

                  <div className="absolute bottom-6 left-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-400">
                      RK Rental Selection
                    </p>

                    <h4 className="mt-2 text-3xl font-black tracking-[-0.04em]">
                      {car.title}
                    </h4>
                  </div>
                </div>

                {/* Main Details */}
                <div className="p-6">
                  {/* Pricing */}
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
                          Starting From
                        </p>

                        <p className="mt-2 text-3xl font-black">
                          {car.price}
                          <span className="text-xs font-bold text-gray-600">
                            {" "}
                            / day
                          </span>
                        </p>
                      </div>

                      <span className="rounded-full bg-orange-400/10 px-3 py-1.5 text-[9px] font-black text-orange-400">
                        FLEXIBLE
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-sm font-black">{car.weekly}</p>

                        <p className="mt-1 text-[9px] uppercase tracking-wider text-gray-600">
                          Per Week
                        </p>
                      </div>

                      <div className="rounded-xl bg-white/[0.04] p-3">
                        <p className="text-sm font-black">{car.monthly}</p>

                        <p className="mt-1 text-[9px] uppercase tracking-wider text-gray-600">
                          Per Month
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {[
                      ["Seats", car.seats],
                      ["Fuel", car.fuel],
                      ["Gearbox", car.transmission],
                      ["Best For", car.ideal],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded-xl bg-white/[0.025] p-3 transition-colors duration-300 group-hover:bg-white/[0.05]"
                      >
                        <p className="text-[9px] font-black uppercase tracking-[0.15em] text-gray-700">
                          {label}
                        </p>

                        <p className="mt-2 text-xs font-bold text-gray-300">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Duration */}
                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 px-4 py-4">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-[0.15em] text-gray-600">
                        Rental Duration
                      </p>

                      <p className="mt-1 text-sm font-black">
                        1 Day — 30+ Days
                      </p>
                    </div>

                    <span className="text-orange-400">↔</span>
                  </div>

                  {/* Button */}
                  <button className="group/btn mt-4 flex w-full items-center justify-between rounded-2xl bg-white/[0.05] px-5 py-4 text-xs font-black transition-all duration-300 hover:bg-orange-400 hover:text-gray-950">
                    Explore {car.category}
                    <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Rental Duration Visual */}
          <div className="mt-5 overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310]">
            <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
              {/* Left */}
              <div className="relative overflow-hidden border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
                <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-orange-400/10 blur-[100px]" />

                <div className="relative">
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                    How Long Can You Rent?
                  </p>

                  <h3 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                    One day.
                    <span className="block text-gray-600">One month.</span>
                    <span className="block text-orange-400">Your choice.</span>
                  </h3>

                  <p className="mt-6 text-sm leading-7 text-gray-500">
                    Select the rental duration that matches your actual need.
                    Short-term plans keep you flexible while longer plans can
                    offer better overall value.
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div className="p-7 sm:p-10 lg:p-12">
                <div className="relative">
                  <div className="absolute left-5 top-5 h-px w-[calc(100%-40px)] bg-white/10" />

                  <div className="relative grid grid-cols-4 gap-3">
                    {[
                      ["01", "1 Day", "Quick"],
                      ["02", "3 Days", "Weekend"],
                      ["03", "7 Days", "Weekly"],
                      ["04", "30+", "Long Stay"],
                    ].map(([number, title, label], index) => (
                      <div key={number} className="group text-center">
                        <div
                          className={`relative mx-auto flex h-10 w-10 items-center justify-center rounded-full border text-[10px] font-black transition-all duration-500 ${
                            index === 1
                              ? "border-orange-400 bg-orange-400 text-gray-950 shadow-[0_0_25px_rgba(245,158,11,0.2)]"
                              : "border-white/10 bg-[#101310] text-gray-500 group-hover:border-orange-400 group-hover:text-orange-400"
                          }`}
                        >
                          {number}
                        </div>

                        <p className="mt-5 text-xs font-black sm:text-sm">
                          {title}
                        </p>

                        <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-gray-700">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Duration Info */}
                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-white/[0.035] p-5">
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-gray-600">
                      Minimum
                    </p>

                    <p className="mt-2 text-xl font-black">1 Day</p>

                    <p className="mt-1 text-xs text-gray-700">
                      Ideal for quick plans
                    </p>
                  </div>

                  <div className="rounded-2xl bg-orange-400 p-5 text-gray-950">
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-gray-800">
                      Most Popular
                    </p>

                    <p className="mt-2 text-xl font-black">3–7 Days</p>

                    <p className="mt-1 text-xs text-gray-800/60">
                      Perfect for holidays
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.035] p-5">
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-gray-600">
                      Extended
                    </p>

                    <p className="mt-2 text-xl font-black">30+ Days</p>

                    <p className="mt-1 text-xs text-gray-700">
                      Ask for long-term plans
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Included Details */}
          <div className="mt-5">
            <div className="mb-7">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                Before You Confirm
              </p>

              <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                Every important detail, upfront.
              </h3>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: "₹",
                  title: "Rental Price",
                  text: "Daily, weekly and monthly rates.",
                },
                {
                  icon: "◷",
                  title: "Duration",
                  text: "Minimum and maximum rental period.",
                },
                {
                  icon: "KM",
                  title: "Mileage",
                  text: "Included kilometres & extra KM rules.",
                },
                {
                  icon: "◆",
                  title: "Security",
                  text: "Refundable deposit information.",
                },
                {
                  icon: "5",
                  title: "Capacity",
                  text: "Seats, luggage and vehicle space.",
                },
                {
                  icon: "A",
                  title: "Transmission",
                  text: "Automatic or manual gearbox.",
                },
                {
                  icon: "⚡",
                  title: "Fuel Type",
                  text: "Petrol, diesel, hybrid or EV.",
                },
                {
                  icon: "↗",
                  title: "Pickup",
                  text: "Available pickup or delivery options.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:bg-orange-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05] text-xs font-black text-orange-400 transition-all duration-500 group-hover:bg-gray-950">
                      {item.icon}
                    </span>

                    <span className="text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-7 font-black group-hover:text-gray-950">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-gray-600 group-hover:text-gray-800/70">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="relative mt-5 overflow-hidden rounded-[3rem] bg-orange-400 px-7 py-12 text-gray-950 sm:px-10 lg:px-14 lg:py-14">
            <div className="pointer-events-none absolute -right-20 -top-40 h-[450px] w-[450px] rounded-full bg-white/20 blur-[100px]" />

            <div className="relative flex flex-col gap-9 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-800/60">
                  Your Car. Your Rules. Your Journey.
                </p>

                <h3 className="mt-4 max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                  Choose smarter.
                  <span className="block text-gray-800/50">Rent better.</span>
                </h3>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-800/70 sm:text-base">
                  Explore the fleet, compare your options and find the vehicle
                  that fits your time, budget and lifestyle.
                </p>
              </div>

              <button className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-gray-950 px-7 py-4 text-sm font-black text-white transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                Explore All Cars
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-400 text-gray-950 transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Brand Line */}
          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xl font-black">
              RK Rental
              <span className="text-orange-400"> · Cars</span>
            </p>

            <p className="text-xs font-black uppercase tracking-[0.25em] text-gray-700">
              Choose access. Skip ownership.
            </p>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#f5f7f0] px-6 py-28 text-gray-950 sm:px-10 lg:px-16">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-orange-300/30 blur-[150px]" />
        <div className="pointer-events-none absolute -right-40 bottom-10 h-[500px] w-[500px] rounded-full bg-orange-200/40 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* HEADER */}
          <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-600" />

                <p className="text-xs font-black uppercase tracking-[0.35em] text-orange-700">
                  The RK Rental Promise
                </p>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.88] tracking-[-0.065em] sm:text-6xl lg:text-8xl">
                More than
                <span className="block text-gray-400">just a</span>
                <span className="text-orange-400">rental car.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
              Your experience doesn't end after booking. From vehicle quality
              and transparent rental terms to support throughout your journey,
              every detail is designed to make renting feel effortless.
            </p>
          </div>

          {/* PREMIUM PROMISE CARD */}
          <div className="relative mt-16 overflow-hidden rounded-[3rem] bg-gray-950 text-white">
            <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[130px]" />

            <div className="relative grid lg:grid-cols-[0.85fr_1.15fr]">
              {/* LEFT */}
              <div className="border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-400 text-2xl font-black text-gray-950 shadow-[0_0_40px_rgba(163,230,53,0.15)]">
                  ✓
                </div>

                <p className="mt-10 text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Premium Standard
                </p>

                <h3 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                  Confidence
                  <span className="block text-gray-600">comes standard.</span>
                </h3>

                <p className="mt-6 max-w-md text-sm leading-7 text-gray-500">
                  Every vehicle should give you clarity before you drive away.
                  Know what you're booking, what you're paying and what to
                  expect throughout the rental.
                </p>

                <div className="mt-10 flex items-center gap-4">
                  <div className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_20px_rgba(163,230,53,0.8)]" />

                  <span className="text-xs font-bold text-gray-500">
                    Built around the renter
                  </span>
                </div>
              </div>

              {/* RIGHT FEATURE GRID */}
              <div className="grid sm:grid-cols-2">
                {[
                  {
                    no: "01",
                    title: "Verified Vehicle",
                    text: "Vehicle details, specifications and condition information are presented clearly before your rental.",
                  },
                  {
                    no: "02",
                    title: "Transparent Pricing",
                    text: "See applicable rental rates, deposits, mileage rules and important charges before confirming.",
                  },
                  {
                    no: "03",
                    title: "Flexible Duration",
                    text: "Choose a rental period that works for you — from short trips to extended stays.",
                  },
                  {
                    no: "04",
                    title: "24/7 Assistance",
                    text: "Access support whenever you need help with your rental journey.",
                  },
                  {
                    no: "05",
                    title: "Pickup Convenience",
                    text: "Choose from available pickup and delivery options based on your selected vehicle.",
                  },
                  {
                    no: "06",
                    title: "Secure Booking",
                    text: "A clear booking flow keeps your vehicle selection, dates and rental information organized.",
                  },
                ].map((item, index) => (
                  <div
                    key={item.no}
                    className={`group p-7 transition-all duration-500 hover:bg-orange-400 sm:p-8 ${
                      index < 4 ? "border-b border-white/10" : ""
                    } ${index % 2 === 0 ? "sm:border-r sm:border-white/10" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-orange-400 group-hover:text-gray-950">
                        {item.no}
                      </span>

                      <span className="text-white/10 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gray-950">
                        ↗
                      </span>
                    </div>

                    <h4 className="mt-8 text-xl font-black group-hover:text-gray-950">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-xs leading-6 text-gray-500 group-hover:text-gray-800/70">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RENTAL CHECKLIST */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Checklist */}
            <div className="rounded-[3rem] border border-gray-200 bg-white p-7 sm:p-10 lg:p-12">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-700">
                    Before You Drive
                  </p>

                  <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                    Your rental checklist.
                  </h3>
                </div>

                <span className="rounded-full bg-orange-100 px-4 py-2 text-[9px] font-black uppercase tracking-[0.18em] text-orange-700">
                  08 Essentials
                </span>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {[
                  ["Vehicle Model", "Exact make & model"],
                  ["Rental Price", "Daily / weekly / monthly"],
                  ["Rental Period", "1 day to extended stay"],
                  ["Mileage", "Included & additional KM"],
                  ["Security Deposit", "Refundable amount"],
                  ["Fuel Type", "Petrol / Diesel / EV"],
                  ["Transmission", "Automatic / Manual"],
                  ["Pickup", "Location / delivery"],
                ].map(([title, value], index) => (
                  <div
                    key={title}
                    className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 transition-all duration-300 hover:border-orange-300 hover:bg-orange-50"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-950 text-[10px] font-black text-orange-400 transition-transform duration-300 group-hover:rotate-6">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <p className="text-sm font-black">{title}</p>

                      <p className="mt-1 text-[10px] font-bold text-gray-400">
                        {value}
                      </p>
                    </div>

                    <span className="ml-auto text-gray-300 transition-colors group-hover:text-orange-400">
                      ✓
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Side Stats */}
            <div className="relative overflow-hidden rounded-[3rem] bg-orange-400 p-8 sm:p-10 lg:p-12">
              <div className="pointer-events-none absolute -bottom-32 -right-32 h-[350px] w-[350px] rounded-full bg-white/20 blur-[80px]" />

              <div className="relative">
                <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-800/60">
                  Why Rent With RK
                </p>

                <h3 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                  Built for
                  <span className="block text-gray-800/50">
                    modern renters.
                  </span>
                </h3>

                <div className="mt-10 space-y-4">
                  {[
                    ["01", "Choice", "Multiple categories & brands"],
                    ["02", "Clarity", "Important information upfront"],
                    ["03", "Flexibility", "Short & long-term rentals"],
                    ["04", "Support", "Help throughout your journey"],
                  ].map(([no, title, text]) => (
                    <div
                      key={no}
                      className="group flex items-center gap-4 rounded-2xl bg-gray-950/10 p-4 transition-all duration-300 hover:bg-gray-950"
                    >
                      <span className="text-[9px] font-black text-gray-800 group-hover:text-orange-400">
                        {no}
                      </span>

                      <div className="flex-1">
                        <p className="text-sm font-black group-hover:text-white">
                          {title}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-800/60 group-hover:text-gray-500">
                          {text}
                        </p>
                      </div>

                      <span className="text-gray-800 transition-transform group-hover:translate-x-1 group-hover:text-orange-400">
                        ↗
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SUPPORT EXPERIENCE */}
          <div className="mt-5 overflow-hidden rounded-[3rem] border border-gray-200 bg-white">
            <div className="grid lg:grid-cols-[0.7fr_1.3fr]">
              {/* Intro */}
              <div className="relative overflow-hidden border-b border-gray-200 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
                <div className="absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-orange-200/50 blur-[100px]" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-xl text-orange-400">
                    ?
                  </div>

                  <p className="mt-9 text-xs font-black uppercase tracking-[0.3em] text-orange-700">
                    Need Help?
                  </p>

                  <h3 className="mt-4 text-4xl font-black leading-[0.95] tracking-[-0.05em]">
                    We're here
                    <span className="block text-gray-400">
                      for the road ahead.
                    </span>
                  </h3>

                  <p className="mt-6 text-sm leading-7 text-gray-500">
                    Questions about your vehicle, rental duration, pricing,
                    pickup or booking? Get the information you need before,
                    during or after your rental.
                  </p>
                </div>
              </div>

              {/* Support Cards */}
              <div className="grid sm:grid-cols-2">
                {[
                  {
                    icon: "01",
                    title: "Booking Support",
                    text: "Need help selecting the right vehicle or rental duration?",
                    action: "Get Booking Help",
                  },
                  {
                    icon: "02",
                    title: "Vehicle Support",
                    text: "Questions about specifications, features or vehicle details?",
                    action: "View Vehicle Info",
                  },
                  {
                    icon: "03",
                    title: "Rental Terms",
                    text: "Understand deposits, mileage, duration and rental conditions.",
                    action: "View Rental Terms",
                  },
                  {
                    icon: "04",
                    title: "Journey Assistance",
                    text: "Get assistance during your rental when you need it.",
                    action: "Contact Support",
                  },
                ].map((item) => (
                  <div
                    key={item.icon}
                    className="group border-b border-gray-100 p-7 transition-all duration-500 hover:bg-gray-950 sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-[9px] font-black text-gray-500 transition-all duration-300 group-hover:bg-orange-400 group-hover:text-gray-950">
                        {item.icon}
                      </span>

                      <span className="text-gray-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                        ↗
                      </span>
                    </div>

                    <h4 className="mt-8 text-xl font-black group-hover:text-white">
                      {item.title}
                    </h4>

                    <p className="mt-3 text-xs leading-6 text-gray-500">
                      {item.text}
                    </p>

                    <button className="mt-7 text-[9px] font-black uppercase tracking-[0.18em] text-orange-400 transition-colors group-hover:text-orange-300">
                      {item.action} →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PREMIUM RENTAL MESSAGE */}
          <div className="relative mt-5 overflow-hidden rounded-[3rem] bg-gray-950 px-7 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
            <div className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-orange-400/10 blur-[120px]" />

            <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  RK Rental Experience
                </p>

                <h3 className="mt-4 max-w-4xl text-4xl font-black leading-[0.92] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                  The car is yours
                  <span className="text-gray-600"> for the journey.</span>
                  <span className="block text-orange-400">
                    The confidence is ours.
                  </span>
                </h3>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                  Explore a fleet built around choice, transparency, flexibility
                  and a premium rental experience from start to finish.
                </p>
              </div>

              <Link
                to="/car-details"
                className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
              >
                Explore Cars
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          {/* TRUST STRIP */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Transparent", "Know the price before you book"],
              ["Flexible", "Rent for days or extended stays"],
              ["Detailed", "Vehicle information at every step"],
              ["Supported", "Assistance throughout your journey"],
            ].map(([title, text]) => (
              <div
                key={title}
                className="group rounded-[2rem] border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-300 hover:bg-orange-400"
              >
                <div className="flex items-center justify-between">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_15px_rgba(132,204,22,0.5)] group-hover:bg-gray-950" />

                  <span className="text-gray-200 transition-all group-hover:translate-x-1 group-hover:text-gray-950">
                    ↗
                  </span>
                </div>

                <h4 className="mt-8 text-lg font-black">{title}</h4>

                <p className="mt-2 text-xs leading-5 text-gray-500 group-hover:text-gray-800/70">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative w-full overflow-hidden bg-[#050705] px-6 py-28 text-white sm:px-10 lg:px-16">
        {/* Background */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[550px] w-[550px] rounded-full bg-orange-400/10 blur-[150px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-emerald-400/10 blur-[160px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* HEADER */}
          <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <p className="text-xs font-black uppercase tracking-[0.35em] text-orange-400">
                  Your Journey Starts Here
                </p>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-8xl">
                Don't just
                <span className="text-gray-600"> rent a car.</span>
                <span className="block text-orange-400">
                  Rent the right one.
                </span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
              From affordable city cars to premium luxury machines, choose a
              vehicle based on your budget, brand, duration, comfort and the
              journey you're planning.
            </p>
          </div>

          {/* MAIN EXPERIENCE CARD */}
          <div className="mt-16 overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310]">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              {/* IMAGE */}
              <div className="group relative min-h-[560px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1800&q=90"
                  alt="Premium rental car"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Floating Badge */}
                <div className="absolute left-7 top-7 rounded-full border border-white/20 bg-black/30 px-5 py-3 backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_18px_rgba(163,230,53,0.9)]" />

                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">
                      Premium Fleet
                    </span>
                  </div>
                </div>

                {/* Image Bottom */}
                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
                    RK Rental
                  </p>

                  <h3 className="mt-3 max-w-xl text-4xl font-black leading-none tracking-[-0.05em] sm:text-5xl">
                    Your road.
                    <span className="text-gray-400"> Your rules.</span>
                  </h3>
                </div>
              </div>

              {/* BOOKING PANEL */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                    Quick Rental Guide
                  </p>

                  <h3 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
                    Everything you need
                    <span className="block text-gray-600">
                      before you book.
                    </span>
                  </h3>

                  {/* Details */}
                  <div className="mt-10 space-y-3">
                    {[
                      [
                        "01",
                        "Choose Brand",
                        "BMW · Audi · Mercedes · Toyota · Tata · Hyundai",
                      ],
                      [
                        "02",
                        "Choose Duration",
                        "1 Day · Weekend · Weekly · Monthly · 30+ Days",
                      ],
                      [
                        "03",
                        "Choose Budget",
                        "Economy · Mid-Range · Premium · Luxury",
                      ],
                      [
                        "04",
                        "Choose Capacity",
                        "2 Seats · 4 Seats · 5 Seats · 7+ Seats",
                      ],
                      [
                        "05",
                        "Choose Drive",
                        "City · Family · Business · Road Trip · Adventure",
                      ],
                    ].map(([no, title, value]) => (
                      <div
                        key={no}
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-300 hover:border-orange-400/30 hover:bg-white/[0.05]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-400 text-[9px] font-black text-gray-950">
                          {no}
                        </span>

                        <div className="min-w-0">
                          <p className="text-xs font-black">{title}</p>

                          <p className="mt-1 truncate text-[10px] text-gray-600">
                            {value}
                          </p>
                        </div>

                        <span className="ml-auto text-gray-700 transition-all group-hover:translate-x-1 group-hover:text-orange-400">
                          ↗
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="group mt-10 flex w-full items-center justify-between rounded-2xl bg-orange-400 px-6 py-5 text-sm font-black text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(163,230,53,0.18)]">
                  Explore Available Cars
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* RENTAL CATEGORIES */}
          <div className="mt-5">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Find Your Match
                </p>

                <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                  One fleet. Every lifestyle.
                </h3>
              </div>

              <p className="max-w-md text-sm leading-6 text-gray-600">
                Choose a category and discover vehicles designed around the way
                you travel.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  no: "01",
                  title: "Economy",
                  price: "From ₹1,499/day",
                  text: "Smart, practical & fuel efficient",
                },
                {
                  no: "02",
                  title: "SUV",
                  price: "From ₹3,999/day",
                  text: "Space, comfort & adventure",
                },
                {
                  no: "03",
                  title: "Luxury",
                  price: "From ₹7,499/day",
                  text: "Premium comfort & executive style",
                },
                {
                  no: "04",
                  title: "Sports",
                  price: "From ₹9,999/day",
                  text: "Performance made unforgettable",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#101310] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:bg-orange-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-orange-400 group-hover:text-gray-950">
                      {item.no}
                    </span>

                    <span className="text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-12 text-2xl font-black group-hover:text-gray-950">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-xs text-gray-600 group-hover:text-gray-800/70">
                    {item.text}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5 group-hover:border-gray-950/10">
                    <p className="text-[10px] font-black uppercase tracking-[0.15em] text-orange-400 group-hover:text-gray-950">
                      {item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RENTAL DURATION */}
          <div className="mt-5 overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310]">
            <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
              <div className="border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Flexible Duration
                </p>

                <h3 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.05em] sm:text-5xl">
                  Keep the car
                  <span className="block text-gray-600">as long as</span>
                  <span className="text-orange-400">you need it.</span>
                </h3>

                <p className="mt-6 text-sm leading-7 text-gray-500">
                  Whether you need a car for a single day or an extended stay,
                  select a rental period that fits your plans.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["01", "1 Day", "Quick Trips", "₹1,499+"],
                  ["02", "3 Days", "Weekend", "₹4,199+"],
                  ["03", "7 Days", "Weekly", "₹8,999+"],
                  ["04", "30+ Days", "Long Stay", "Custom"],
                ].map(([no, duration, label, price], index) => (
                  <div
                    key={duration}
                    className={`group p-7 transition-all duration-500 hover:bg-orange-400 ${
                      index !== 3
                        ? "border-b sm:border-b-0 sm:border-r border-white/10"
                        : ""
                    }`}
                  >
                    <span className="text-[9px] font-black text-gray-700 group-hover:text-gray-950">
                      {no}
                    </span>

                    <h4 className="mt-10 text-2xl font-black group-hover:text-gray-950">
                      {duration}
                    </h4>

                    <p className="mt-2 text-[9px] font-black uppercase tracking-[0.18em] text-orange-400 group-hover:text-gray-950">
                      {label}
                    </p>

                    <div className="mt-8 border-t border-white/10 pt-5 group-hover:border-gray-950/10">
                      <p className="text-sm font-black group-hover:text-gray-950">
                        {price}
                      </p>

                      <p className="mt-1 text-[9px] text-gray-700">
                        Starting rate
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FINAL PROMISE */}
          <div className="mt-5 rounded-[3rem] bg-orange-400 px-7 py-12 text-gray-950 sm:px-10 lg:px-14 lg:py-16">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-800/60">
                  RK Rental · Cars
                </p>

                <h3 className="mt-4 max-w-4xl text-4xl font-black leading-[0.9] tracking-[-0.06em] sm:text-5xl lg:text-7xl">
                  Your next journey
                  <span className="block text-gray-800/50">
                    deserves the right car.
                  </span>
                </h3>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-800/70 sm:text-base">
                  Compare brands, prices, rental duration, seating, fuel,
                  transmission and vehicle categories — then book the car that
                  fits your journey.
                </p>
              </div>

              <button className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-gray-950 px-7 py-4 text-sm font-black text-white transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(17,24,39,0.25)]">
                Browse All Cars
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-400 text-gray-950 transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* TRUST FOOTER */}
          <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_18px_rgba(163,230,53,0.8)]" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-gray-600">
                Ready when you are
              </span>
            </div>

            <p className="text-sm font-black text-gray-500">
              RK Rental
              <span className="text-orange-400"> · Drive More. Own Less.</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CarRental;
