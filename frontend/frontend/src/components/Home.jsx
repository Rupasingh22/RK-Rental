import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <section className="relative min-h-[calc(100vh-78px)] overflow-hidden bg-[#07090d] text-white">
        {/* BACKGROUND IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=90"
          alt="Premium rental car"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* DARK CINEMATIC OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050609] via-[#050609]/90 to-[#050609]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050609] via-transparent to-black/20" />

        {/* AMBIENT GLOW */}
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-600/20 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

        {/* CONTENT */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-78px)] max-w-7xl items-center px-6 py-20 lg:px-8">
          <div className="max-w-4xl">
            {/* PREMIUM BADGE */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 backdrop-blur-xl shadow-2xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">
                India's Premium Rental Platform
              </span>
            </div>

            {/* HEADING */}
            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[88px]">
              Rent More.
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">
                Live More.
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
              From premium cars and bikes to beautiful homes and essential
              equipment — discover everything you need to rent, all in one
              trusted place.
            </p>

            {/* CTA */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/car-rental"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-4 text-sm font-black shadow-[0_15px_50px_rgba(249,115,22,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(249,115,22,0.4)]"
              >
                <span className="relative z-10">Explore Rentals</span>

                <svg
                  className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-orange-400 to-amber-400 transition-transform duration-500 group-hover:translate-x-0" />
              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.06] px-7 py-4 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10"
              >
                <span>How It Works</span>

                <svg
                  className="h-5 w-5 text-white/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 16V8" />
                  <path d="m8 12 4-4 4 4" />
                </svg>
              </Link>
            </div>

            {/* TRUST STATS */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-black">10K+</p>
                <p className="mt-1 text-xs font-medium text-white/45">
                  Rental Listings
                </p>
              </div>

              <div className="h-10 w-px bg-white/10" />

              <div>
                <p className="text-2xl font-black">50+</p>
                <p className="mt-1 text-xs font-medium text-white/45">Cities</p>
              </div>

              <div className="h-10 w-px bg-white/10" />

              <div>
                <p className="text-2xl font-black">4.9/5</p>
                <p className="mt-1 text-xs font-medium text-white/45">
                  Customer Rating
                </p>
              </div>

              <div className="ml-2 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="h-4 w-4 fill-orange-400 text-orange-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.15 1 5.85L10 14.9l-5.25 2.8 1-5.85L1.5 7.7l5.9-.9L10 1.5z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FLOATING SEARCH CARD */}
        <div className="absolute bottom-7 right-6 z-20 hidden w-[330px] xl:block">
          <div className="rounded-3xl border border-white/15 bg-black/35 p-4 shadow-2xl backdrop-blur-2xl">
            <div className="mb-3 flex items-center justify-between px-2">
              <div>
                <p className="text-sm font-bold">Find your rental</p>
                <p className="mt-0.5 text-[11px] text-white/45">
                  Start your journey today
                </p>
              </div>

              <div className="rounded-xl bg-orange-500/15 p-2 text-orange-400">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/car-rental"
                className="group rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition-all hover:border-orange-500/40 hover:bg-orange-500/10"
              >
                <span className="text-xl">🚗</span>
                <p className="mt-2 text-xs font-bold">Cars</p>
                <p className="mt-0.5 text-[10px] text-white/40">
                  From ₹999/day
                </p>
              </Link>

              <Link
                to="/bike-rental"
                className="group rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition-all hover:border-orange-500/40 hover:bg-orange-500/10"
              >
                <span className="text-xl">🏍️</span>
                <p className="mt-2 text-xs font-bold">Bikes</p>
                <p className="mt-0.5 text-[10px] text-white/40">
                  From ₹299/day
                </p>
              </Link>

              <Link
                to="/house-rental"
                className="group rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition-all hover:border-orange-500/40 hover:bg-orange-500/10"
              >
                <span className="text-xl">🏠</span>
                <p className="mt-2 text-xs font-bold">Homes</p>
                <p className="mt-0.5 text-[10px] text-white/40">
                  From ₹1,499/day
                </p>
              </Link>

              <Link
                to="/equipment-rental"
                className="group rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition-all hover:border-orange-500/40 hover:bg-orange-500/10"
              >
                <span className="text-xl">🛠️</span>
                <p className="mt-2 text-xs font-bold">Equipment</p>
                <p className="mt-0.5 text-[10px] text-white/40">
                  Rent anything
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/35 md:flex">
          <span className="text-[9px] font-bold uppercase tracking-[0.3em]">
            Scroll to explore
          </span>

          <div className="flex h-9 w-5 justify-center rounded-full border border-white/20 pt-1.5">
            <span className="h-1.5 w-1 rounded-full bg-white/60 animate-bounce" />
          </div>
        </div>
      </section>
      {/* =========================
    SECTION 2 — RENTAL CATEGORIES
========================= */}

      <section className="relative overflow-hidden bg-[#f7f7f5] py-24 sm:py-28 lg:py-32">
        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-200/30 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-200/30 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* SECTION HEADER */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              {/* EYEBROW */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />

                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-600">
                  Endless Possibilities
                </span>
              </div>

              {/* HEADING */}
              <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.04em] text-gray-950 sm:text-5xl lg:text-6xl">
                Whatever you need.
                <br />
                <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 bg-clip-text text-transparent">
                  Rent it.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
                From your next road trip to your next big adventure, RK-RENTAL
                brings thousands of premium rental options together in one
                effortless experience.
              </p>
            </div>

            {/* VIEW ALL */}
            <Link
              to="/services"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:text-orange-600 hover:shadow-xl"
            >
              <span>Explore all categories</span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-white transition-all duration-300 group-hover:bg-orange-600 group-hover:translate-x-1">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>

          {/* CATEGORY GRID */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* ================= CAR ================= */}
            <Link
              to="/car-rental"
              className="group relative h-[430px] overflow-hidden rounded-[2rem] bg-gray-900 shadow-lg transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=90"
                alt="Car Rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              {/* TOP BADGE */}
              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xl">
                  Most Popular
                </span>
              </div>

              {/* ICON */}
              <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl backdrop-blur-xl transition-all duration-300 group-hover:rotate-6 group-hover:bg-orange-500">
                🚗
              </div>

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  Drive
                </p>

                <h3 className="text-3xl font-black tracking-tight text-white">
                  Cars
                </h3>

                <p className="mt-2 max-w-[220px] text-sm leading-5 text-white/60">
                  Premium cars for every journey and every occasion.
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-white">
                  <span>Explore cars</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-950 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>

            {/* ================= BIKE ================= */}
            <Link
              to="/bike-rental"
              className="group relative h-[430px] overflow-hidden rounded-[2rem] bg-gray-900 shadow-lg transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=90"
                alt="Bike Rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xl">
                  Adventure
                </span>
              </div>

              <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl backdrop-blur-xl transition-all duration-300 group-hover:rotate-6 group-hover:bg-orange-500">
                🏍️
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  Ride
                </p>

                <h3 className="text-3xl font-black tracking-tight text-white">
                  Bikes
                </h3>

                <p className="mt-2 max-w-[220px] text-sm leading-5 text-white/60">
                  Two wheels, endless roads and unforgettable adventures.
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-white">
                  <span>Explore bikes</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-950 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>

            {/* ================= HOUSE ================= */}
            <Link
              to="/house-rental"
              className="group relative h-[430px] overflow-hidden rounded-[2rem] bg-gray-900 shadow-lg transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=90"
                alt="House Rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xl">
                  Stay
                </span>
              </div>

              <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl backdrop-blur-xl transition-all duration-300 group-hover:rotate-6 group-hover:bg-orange-500">
                🏠
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  Escape
                </p>

                <h3 className="text-3xl font-black tracking-tight text-white">
                  Homes
                </h3>

                <p className="mt-2 max-w-[220px] text-sm leading-5 text-white/60">
                  Beautiful spaces designed to make every stay special.
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-white">
                  <span>Explore homes</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-950 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>

            {/* ================= EQUIPMENT ================= */}
            <Link
              to="/equipment-rental"
              className="group relative h-[430px] overflow-hidden rounded-[2rem] bg-gray-900 shadow-lg transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=90"
                alt="Equipment Rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xl">
                  Unlimited
                </span>
              </div>

              <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl backdrop-blur-xl transition-all duration-300 group-hover:rotate-6 group-hover:bg-orange-500">
                🛠️
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                  Get Equipped
                </p>

                <h3 className="text-3xl font-black tracking-tight text-white">
                  Equipment
                </h3>

                <p className="mt-2 max-w-[220px] text-sm leading-5 text-white/60">
                  Professional tools and equipment whenever you need them.
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-white">
                  <span>Explore equipment</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-950 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* BOTTOM TRUST STRIP */}
          <div className="mt-10 grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm sm:grid-cols-3">
            <div className="flex items-center gap-4 border-b border-gray-100 p-5 sm:border-b-0 sm:border-r">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-black text-gray-900">
                  Verified Rentals
                </p>
                <p className="text-xs text-gray-400">
                  Quality checked listings
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-gray-100 p-5 sm:border-b-0 sm:border-r">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v4l2.5 2.5" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-black text-gray-900">
                  Flexible Rentals
                </p>
                <p className="text-xs text-gray-400">Daily, weekly & monthly</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v18M3 12h18" />
                  <path d="M5 7h14M5 17h14" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-black text-gray-900">
                  Transparent Pricing
                </p>
                <p className="text-xs text-gray-400">No hidden surprises</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 3 — HOW RK-RENTAL WORKS
===================================================== */}

      <section className="relative overflow-hidden bg-[#111111] py-24 text-white sm:py-32">
        {/* LARGE BACKGROUND TYPOGRAPHY */}
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[18vw] font-black leading-none tracking-[-0.08em] text-white/[0.025]">
          RENT EASY
        </div>

        {/* AMBIENT LIGHT */}
        <div className="pointer-events-none absolute -left-32 top-1/3 h-[500px] w-[500px] rounded-full bg-orange-600/10 blur-[160px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-orange-400/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* TOP ROW */}
          <div className="flex flex-col gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-orange-400">
                <span className="h-px w-10 bg-orange-500" />
                The RK Experience
              </p>

              <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
                Renting
                <br />
                <span className="text-white/35">made ridiculously</span>
                <br />
                <span className="text-orange-500">simple.</span>
              </h2>
            </div>

            <div className="max-w-sm lg:pb-2">
              <p className="text-base leading-7 text-white/45">
                At RK Rental, renting is designed to be simple, transparent, and
                completely hassle-free. Browse through our wide range of cars,
                bikes, homes, and furniture, choose exactly what suits your
                needs, select your preferred rental duration, and confirm your
                booking with ease. Every step is built around convenience,
                flexibility, and a smooth customer experience. Whether you need
                something for a few hours, several days, or longer, we make it
                easy to find the right option at the right time.
              </p>
            </div>
          </div>

          {/* PROCESS TIMELINE */}
          <div className="relative mt-20">
            {/* DESKTOP CONNECTING LINE */}
            <div className="absolute left-[8%] right-[8%] top-[45px] hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" />

            <div className="grid gap-16 lg:grid-cols-3 lg:gap-10">
              {/* ================= STEP 01 ================= */}

              <div className="group relative">
                {/* NUMBER */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-[90px] w-[90px] items-center justify-center rounded-full border border-white/15 bg-[#111111] transition-all duration-500 group-hover:border-orange-500 group-hover:shadow-[0_0_50px_rgba(249,115,22,0.15)]">
                    <span className="text-3xl font-black tracking-[-0.05em] text-white/80 transition-colors duration-500 group-hover:text-orange-500">
                      01
                    </span>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 lg:hidden">
                    Step One
                  </span>
                </div>

                {/* CONTENT */}
                <div className="mt-9">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-500">
                    Discover
                  </p>

                  <h3 className="mt-3 text-3xl font-black tracking-tight">
                    Find your perfect rental.
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/40">
                    Browse cars, bikes, homes and equipment from verified rental
                    partners. Filter by location, price, category and
                    availability.
                  </p>
                </div>

                {/* MINI INTERACTION */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-orange-500/20">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-4-4" />
                      </svg>
                    </div>

                    <div className="flex-1">
                      <div className="h-2 w-24 rounded-full bg-white/15" />
                      <div className="mt-2 h-1.5 w-16 rounded-full bg-white/5" />
                    </div>

                    <div className="h-7 w-7 rounded-full border border-white/10" />
                  </div>
                </div>
              </div>

              {/* ================= STEP 02 ================= */}

              <div className="group relative">
                {/* NUMBER */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-[90px] w-[90px] items-center justify-center rounded-full border border-white/15 bg-[#111111] transition-all duration-500 group-hover:border-orange-500 group-hover:shadow-[0_0_50px_rgba(249,115,22,0.15)]">
                    <span className="text-3xl font-black tracking-[-0.05em] text-white/80 transition-colors duration-500 group-hover:text-orange-500">
                      02
                    </span>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 lg:hidden">
                    Step Two
                  </span>
                </div>

                {/* CONTENT */}
                <div className="mt-9">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-500">
                    Reserve
                  </p>

                  <h3 className="mt-3 text-3xl font-black tracking-tight">
                    Book in a few clicks.
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/40">
                    Select your dates, review the transparent pricing, choose
                    your preferred rental and confirm your reservation
                    instantly.
                  </p>
                </div>

                {/* MINI BOOKING UI */}
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-orange-500/20">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-white/[0.04] p-3">
                      <p className="text-[8px] uppercase tracking-widest text-white/25">
                        Pick up
                      </p>

                      <p className="mt-2 text-xs font-bold text-white/70">
                        24 Aug 2026
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/[0.04] p-3">
                      <p className="text-[8px] uppercase tracking-widest text-white/25">
                        Return
                      </p>

                      <p className="mt-2 text-xs font-bold text-white/70">
                        27 Aug 2026
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between rounded-xl bg-orange-500 px-4 py-3">
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      Confirm
                    </span>

                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* ================= STEP 03 ================= */}

              <div className="group relative">
                {/* NUMBER */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-[90px] w-[90px] items-center justify-center rounded-full border border-white/15 bg-[#111111] transition-all duration-500 group-hover:border-orange-500 group-hover:shadow-[0_0_50px_rgba(249,115,22,0.15)]">
                    <span className="text-3xl font-black tracking-[-0.05em] text-white/80 transition-colors duration-500 group-hover:text-orange-500">
                      03
                    </span>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 lg:hidden">
                    Step Three
                  </span>
                </div>

                {/* CONTENT */}
                <div className="mt-9">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-500">
                    Experience
                  </p>

                  <h3 className="mt-3 text-3xl font-black tracking-tight">
                    Pick up. Go. Enjoy.
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/40">
                    Your rental is ready when you are. Enjoy a smooth experience
                    backed by responsive support whenever you need it.
                  </p>
                </div>

                {/* SUCCESS UI */}
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-orange-500/20">
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10">
                      <div className="absolute inset-0 animate-ping rounded-full border border-emerald-500/20" />

                      <svg
                        className="relative h-5 w-5 text-emerald-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    </div>

                    <div>
                      <p className="text-sm font-bold">Booking confirmed</p>

                      <p className="mt-1 text-[10px] text-white/35">
                        Your rental is ready to go
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM STATEMENT */}
          <div className="mt-24 flex flex-col gap-8 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex -space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#111111] bg-orange-500 text-xs font-black">
                  RK
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#111111] bg-white text-xs font-black text-gray-900">
                  ★
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#111111] bg-gray-700 text-xs font-black">
                  +
                </div>
              </div>

              <div>
                <p className="text-sm font-bold">Built around your freedom.</p>

                <p className="mt-1 text-xs text-white/30">
                  Thousands of renters choose RK-RENTAL.
                </p>
              </div>
            </div>

            <Link
              to="/services"
              className="group flex w-fit items-center gap-4 text-sm font-bold text-white/70 transition-colors hover:text-white"
            >
              <span>See how RK-RENTAL works</span>

              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500">
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 4 — WHAT CAN YOU RENT?
===================================================== */}

      <section className="relative overflow-hidden bg-white py-24 sm:py-32">
        {/* BACKGROUND DECOR */}
        <div className="pointer-events-none absolute left-0 top-1/3 h-[500px] w-[500px] rounded-full bg-orange-100/50 blur-[140px]" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-amber-100/40 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* HEADER */}
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-orange-500" />

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-600">
                  One Platform. Everything You Need.
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[1] tracking-[-0.05em] text-gray-950 sm:text-5xl lg:text-7xl">
                If you need it,
                <br />
                <span className="text-orange-600">you can rent it.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-7 text-gray-500 sm:text-lg">
                RK-RENTAL is designed to bring everyday rentals, travel
                essentials, premium experiences and professional equipment
                together in one simple marketplace.
              </p>
            </div>

            <div className="hidden lg:block">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-5">
                <p className="text-3xl font-black text-gray-950">1000+</p>

                <p className="mt-1 text-xs font-semibold text-gray-400">
                  Things to rent
                </p>
              </div>
            </div>
          </div>

          {/* =====================================================
        FEATURED CATEGORY — VEHICLES
    ===================================================== */}

          <div className="mt-16 overflow-hidden rounded-[2.5rem] bg-[#101114] text-white shadow-2xl">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              {/* IMAGE */}
              <div className="group relative min-h-[430px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1600&q=90"
                  alt="Vehicle rentals"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

                <div className="absolute left-7 top-7">
                  <span className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-xl">
                    Mobility
                  </span>
                </div>

                <div className="absolute bottom-8 left-7 right-7">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                    Move your way
                  </p>

                  <h3 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                    Vehicles
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
                    Choose a vehicle for a quick city ride, weekend escape,
                    business trip or long journey.
                  </p>
                </div>
              </div>

              {/* VEHICLE DETAILS */}
              <div className="p-7 sm:p-10">
                <div className="grid gap-3 sm:grid-cols-2">
                  {/* CAR */}
                  <Link
                    to="/car-rental"
                    className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-orange-500/10"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-3xl">🚗</span>

                      <span className="text-white/20 transition-all group-hover:translate-x-1 group-hover:text-orange-400">
                        →
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-black">Cars</h4>

                    <p className="mt-2 text-xs leading-5 text-white/40">
                      Hatchbacks, sedans, SUVs, luxury cars and more.
                    </p>
                  </Link>

                  {/* BIKES */}
                  <Link
                    to="/bike-rental"
                    className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-orange-500/10"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-3xl">🏍️</span>

                      <span className="text-white/20 transition-all group-hover:translate-x-1 group-hover:text-orange-400">
                        →
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-black">Bikes</h4>

                    <p className="mt-2 text-xs leading-5 text-white/40">
                      Scooters, motorcycles, cruisers and adventure bikes.
                    </p>
                  </Link>

                  {/* SCOOTERS */}
                  <Link
                    to="/bike-rental"
                    className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-orange-500/10"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-3xl">🛵</span>

                      <span className="text-white/20 transition-all group-hover:translate-x-1 group-hover:text-orange-400">
                        →
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-black">Scooters</h4>

                    <p className="mt-2 text-xs leading-5 text-white/40">
                      Easy and affordable urban transportation.
                    </p>
                  </Link>

                  {/* PREMIUM */}
                  <Link
                    to="/car-rental"
                    className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-orange-500/10"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-3xl">🏎️</span>

                      <span className="text-white/20 transition-all group-hover:translate-x-1 group-hover:text-orange-400">
                        →
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-black">Luxury</h4>

                    <p className="mt-2 text-xs leading-5 text-white/40">
                      Premium cars for special occasions and experiences.
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
        EVERYTHING ELSE
    ===================================================== */}

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* HOME & STAYS */}
            <Link
              to="/house-rental"
              className="group relative overflow-hidden rounded-[2rem] border border-gray-200 bg-[#f5f3ef] p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  🏠
                </div>

                <span className="text-xs font-black uppercase tracking-widest text-gray-300 transition-colors group-hover:text-orange-500">
                  02
                </span>
              </div>

              <h3 className="mt-10 text-2xl font-black tracking-tight text-gray-950">
                Homes & Stays
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Apartments, villas, holiday homes, guest houses and private
                spaces for short or extended stays.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Apartments", "Villas", "Holiday Homes", "Guest Houses"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-[10px] font-bold text-gray-500"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm font-bold text-gray-900">
                Explore stays
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>

            {/* EQUIPMENT */}
            <Link
              to="/equipment-rental"
              className="group relative overflow-hidden rounded-[2rem] bg-[#171717] p-7 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl transition-all duration-700 group-hover:bg-orange-500/20" />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl backdrop-blur-xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    🛠️
                  </div>

                  <span className="text-xs font-black uppercase tracking-widest text-white/20">
                    03
                  </span>
                </div>

                <h3 className="mt-10 text-2xl font-black tracking-tight">
                  Tools & Equipment
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/40">
                  Get professional equipment without buying expensive tools you
                  only need occasionally.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-2">
                  {[
                    "Power Tools",
                    "Construction",
                    "Photography",
                    "Event Equipment",
                    "Camping",
                    "Cleaning",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-bold text-white/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-2 text-sm font-bold">
                  Explore equipment
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </Link>

            {/* EVENT & LIFESTYLE */}
            <div className="group relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  ✨
                </div>

                <span className="text-xs font-black uppercase tracking-widest text-gray-200">
                  04
                </span>
              </div>

              <h3 className="mt-10 text-2xl font-black tracking-tight text-gray-950">
                Events & Lifestyle
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Make your special moments memorable with event, party, travel
                and lifestyle rentals.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-2">
                {[
                  "Party Supplies",
                  "Furniture",
                  "Cameras",
                  "Speakers",
                  "Camping Gear",
                  "Travel Gear",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl bg-gray-50 px-3 py-2 text-[10px] font-bold text-gray-500"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm font-bold text-gray-900">
                Discover more
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </div>
          </div>

          {/* =====================================================
        RENTAL EXPLAINER STRIP
    ===================================================== */}

          <div className="mt-20 overflow-hidden rounded-[2.5rem] bg-orange-500">
            <div className="grid items-center lg:grid-cols-[1fr_auto]">
              <div className="p-8 sm:p-10 lg:p-12">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-100">
                  The simple idea behind RK-RENTAL
                </p>

                <h3 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                  Why buy something you only need for a day, a week or a month?
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-6 text-orange-100">
                  Rent what you need, use it when you need it, return it when
                  you're done. Save money, reduce ownership hassles and enjoy
                  more flexibility.
                </p>
              </div>

              {/* VISUAL */}
              <div className="relative hidden h-full min-h-[230px] w-[300px] lg:block">
                <div className="absolute right-10 top-1/2 flex -translate-y-1/2 items-center gap-3">
                  <div className="flex h-20 w-20 rotate-[-8deg] items-center justify-center rounded-3xl bg-white text-3xl shadow-2xl">
                    🚗
                  </div>

                  <div className="text-3xl font-black text-white/60">+</div>

                  <div className="flex h-20 w-20 rotate-[8deg] items-center justify-center rounded-3xl bg-white text-3xl shadow-2xl">
                    🏠
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-black text-gray-950">
                Ready to find your next rental?
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Explore verified listings from RK-RENTAL.
              </p>
            </div>

            <Link
              to="/services"
              className="group flex items-center gap-3 rounded-full bg-gray-950 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-xl"
            >
              Start Exploring
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 5 — HOW RENTING WORKS
===================================================== */}

      <section className="relative overflow-hidden bg-[#f3f1ec] py-24 sm:py-32">
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-10%] top-[20%] h-[420px] w-[420px] rounded-full bg-orange-200/30 blur-[130px]" />
          <div className="absolute bottom-[-10%] right-[-5%] h-[420px] w-[420px] rounded-full bg-yellow-200/30 blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* =================================================
        HEADER
    ================================================= */}

          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />

                <span className="text-[10px] font-black uppercase tracking-[0.28em] text-gray-500">
                  Simple. Fast. Transparent.
                </span>
              </div>

              <h2 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-gray-950 sm:text-5xl lg:text-7xl">
                From browsing to
                <br />
                <span className="text-orange-600">enjoying your rental.</span>
              </h2>
            </div>

            <div>
              <p className="text-base leading-7 text-gray-500">
                Renting with RK-RENTAL is simple, seamless, and designed around
                your convenience. Explore the right option, select your
                preferred dates, review the details, and complete your secure
                booking in just a few steps. With transparent information and
                flexible rental choices, we make every rental experience smooth,
                reliable, and completely hassle-free.
              </p>
            </div>
          </div>

          {/* =================================================
        PROCESS VISUAL
    ================================================= */}

          <div className="relative mt-20">
            {/* CONNECTING LINE */}
            <div className="absolute left-[8%] right-[8%] top-[58px] hidden h-[2px] overflow-hidden rounded-full bg-gray-200 lg:block">
              <div className="h-full w-1/2 animate-[pulse_3s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-transparent" />
            </div>

            <div className="grid gap-6 lg:grid-cols-4">
              {/* =================================================
            STEP 01
        ================================================= */}

              <div className="group relative">
                <div className="relative z-10 flex items-center justify-between lg:block">
                  <div className="flex h-[116px] w-[116px] items-center justify-center rounded-[2rem] border border-gray-200 bg-white shadow-[0_15px_50px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:-translate-y-3 group-hover:border-orange-300 group-hover:shadow-[0_25px_70px_rgba(249,115,22,0.16)]">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-950 text-white transition-all duration-500 group-hover:rotate-6 group-hover:bg-orange-600">
                      <svg
                        className="h-7 w-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        viewBox="0 0 24 24"
                      >
                        <circle cx="11" cy="11" r="6.5" />
                        <path d="m16 16 5 5" />
                        <path d="M8.5 11h5" />
                        <path d="M11 8.5v5" />
                      </svg>

                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-[9px] font-black text-white">
                        01
                      </span>
                    </div>
                  </div>

                  <span className="lg:hidden text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Step 01
                  </span>
                </div>

                <div className="mt-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-600">
                    Discover
                  </p>

                  <h3 className="mt-3 text-2xl font-black tracking-tight text-gray-950">
                    Search & Explore
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Choose your category and discover cars, bikes, homes,
                    equipment and lifestyle rentals available near your
                    location.
                  </p>
                </div>

                {/* MINI SEARCH UI */}
                <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-500 group-hover:shadow-xl">
                  <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                      🔍
                    </div>

                    <div className="flex-1">
                      <div className="h-2 w-24 rounded-full bg-gray-200" />
                      <div className="mt-2 h-1.5 w-14 rounded-full bg-gray-100" />
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
            STEP 02
        ================================================= */}

              <div className="group relative">
                <div className="relative z-10 flex items-center justify-between lg:block">
                  <div className="flex h-[116px] w-[116px] items-center justify-center rounded-[2rem] border border-gray-200 bg-white shadow-[0_15px_50px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:-translate-y-3 group-hover:border-orange-300 group-hover:shadow-[0_25px_70px_rgba(249,115,22,0.16)]">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-950 text-white transition-all duration-500 group-hover:-rotate-6 group-hover:bg-orange-600">
                      <svg
                        className="h-7 w-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        viewBox="0 0 24 24"
                      >
                        <rect x="4" y="5" width="16" height="15" rx="2" />
                        <path d="M8 3v4M16 3v4M4 10h16" />
                        <path d="M8 14h3M8 17h2" />
                      </svg>

                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-[9px] font-black text-white">
                        02
                      </span>
                    </div>
                  </div>

                  <span className="lg:hidden text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Step 02
                  </span>
                </div>

                <div className="mt-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-600">
                    Choose
                  </p>

                  <h3 className="mt-3 text-2xl font-black tracking-tight text-gray-950">
                    Pick Your Dates
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Select your pickup date, return date and rental duration.
                    See availability before you commit.
                  </p>
                </div>

                {/* DATE UI */}
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-500 group-hover:-translate-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">
                      Pickup
                    </p>

                    <p className="mt-2 text-sm font-black text-gray-900">
                      24 Aug
                    </p>

                    <p className="mt-1 text-[10px] text-gray-400">10:00 AM</p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-500 group-hover:translate-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">
                      Return
                    </p>

                    <p className="mt-2 text-sm font-black text-gray-900">
                      27 Aug
                    </p>

                    <p className="mt-1 text-[10px] text-gray-400">10:00 AM</p>
                  </div>
                </div>
              </div>

              {/* =================================================
            STEP 03
        ================================================= */}

              <div className="group relative">
                <div className="relative z-10 flex items-center justify-between lg:block">
                  <div className="flex h-[116px] w-[116px] items-center justify-center rounded-[2rem] border border-gray-200 bg-white shadow-[0_15px_50px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:-translate-y-3 group-hover:border-orange-300 group-hover:shadow-[0_25px_70px_rgba(249,115,22,0.16)]">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-950 text-white transition-all duration-500 group-hover:rotate-6 group-hover:bg-orange-600">
                      <svg
                        className="h-7 w-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        viewBox="0 0 24 24"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="M3 10h18" />
                        <path d="M7 15h3" />
                      </svg>

                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-[9px] font-black text-white">
                        03
                      </span>
                    </div>
                  </div>

                  <span className="lg:hidden text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Step 03
                  </span>
                </div>

                <div className="mt-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-600">
                    Reserve
                  </p>

                  <h3 className="mt-3 text-2xl font-black tracking-tight text-gray-950">
                    Book Securely
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Review the rental details, pricing and terms. Confirm your
                    booking through a secure checkout.
                  </p>
                </div>

                {/* PAYMENT UI */}
                <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-500 group-hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">
                        Total
                      </p>

                      <p className="mt-1 text-xl font-black text-gray-950">
                        ₹2,997
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      ✓
                    </div>
                  </div>

                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-orange-400 to-orange-600" />
                  </div>
                </div>
              </div>

              {/* =================================================
            STEP 04
        ================================================= */}

              <div className="group relative">
                <div className="relative z-10 flex items-center justify-between lg:block">
                  <div className="flex h-[116px] w-[116px] items-center justify-center rounded-[2rem] border border-gray-200 bg-white shadow-[0_15px_50px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:-translate-y-3 group-hover:border-orange-300 group-hover:shadow-[0_25px_70px_rgba(249,115,22,0.16)]">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-950 text-white transition-all duration-500 group-hover:-rotate-6 group-hover:bg-orange-600">
                      <svg
                        className="h-7 w-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 11.5 12 5l9 6.5" />
                        <path d="M5 10.5V20h14v-9.5" />
                        <path d="M9 20v-5h6v5" />
                        <path d="M16 8h4" />
                      </svg>

                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-[9px] font-black text-white">
                        04
                      </span>
                    </div>
                  </div>

                  <span className="lg:hidden text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Step 04
                  </span>
                </div>

                <div className="mt-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-orange-600">
                    Enjoy
                  </p>

                  <h3 className="mt-3 text-2xl font-black tracking-tight text-gray-950">
                    Pick Up & Go
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Collect your rental from the selected location or use the
                    available delivery option and start your journey.
                  </p>
                </div>

                {/* CONFIRMATION UI */}
                <div className="mt-6 rounded-2xl bg-gray-950 p-4 text-white shadow-xl transition-all duration-500 group-hover:shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/10">
                      <span className="absolute inset-0 animate-ping rounded-full border border-emerald-400/20" />

                      <svg
                        className="relative h-5 w-5 text-emerald-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    </div>

                    <div>
                      <p className="text-sm font-bold">You're all set!</p>

                      <p className="mt-1 text-[10px] text-white/35">
                        Your rental is ready.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
        WHAT HAPPENS AFTER BOOKING
    ================================================= */}

          <div className="mt-24 rounded-[2.5rem] bg-gray-950 p-7 text-white sm:p-10 lg:p-12">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              {/* LEFT */}
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500">
                  After your booking
                </p>

                <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                  We keep things
                  <br />
                  <span className="text-white/40">
                    simple after checkout too.
                  </span>
                </h3>

                <p className="mt-5 max-w-md text-sm leading-6 text-white/40">
                  Your booking details stay organized so you always know what
                  you've booked, where to collect it and when to return it.
                </p>
              </div>

              {/* RIGHT TIMELINE */}
              <div className="relative">
                <div className="absolute bottom-5 left-[19px] top-5 w-px bg-white/10" />

                <div className="space-y-7">
                  {/* ITEM */}
                  <div className="relative flex gap-5">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-black">
                      01
                    </div>

                    <div>
                      <h4 className="font-black">Booking confirmation</h4>

                      <p className="mt-1 text-xs leading-5 text-white/35">
                        Receive your rental details and confirmation.
                      </p>
                    </div>
                  </div>

                  <div className="relative flex gap-5">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-gray-900 text-xs font-black">
                      02
                    </div>

                    <div>
                      <h4 className="font-black">Pickup / Delivery</h4>

                      <p className="mt-1 text-xs leading-5 text-white/35">
                        Collect your rental or receive it at the selected
                        location.
                      </p>
                    </div>
                  </div>

                  <div className="relative flex gap-5">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-gray-900 text-xs font-black">
                      03
                    </div>

                    <div>
                      <h4 className="font-black">Enjoy your rental</h4>

                      <p className="mt-1 text-xs leading-5 text-white/35">
                        Use your vehicle, home or equipment during your booked
                        period.
                      </p>
                    </div>
                  </div>

                  <div className="relative flex gap-5">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-gray-900 text-xs font-black">
                      04
                    </div>

                    <div>
                      <h4 className="font-black">Return & complete</h4>

                      <p className="mt-1 text-xs leading-5 text-white/35">
                        Return the rental according to the agreed terms.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
        RENTAL TYPES STRIP
    ================================================= */}

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "🚗",
                title: "Short Term",
                text: "A few hours to a few days",
              },
              {
                icon: "📅",
                title: "Weekly",
                text: "Perfect for longer trips",
              },
              {
                icon: "🗓️",
                title: "Monthly",
                text: "Flexible long-term rentals",
              },
              {
                icon: "✨",
                title: "Special Events",
                text: "Premium rentals for occasions",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl transition-transform duration-300 group-hover:scale-125">
                    {item.icon}
                  </span>

                  <div>
                    <h4 className="text-sm font-black text-gray-900">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-[10px] text-gray-400">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-black tracking-tight text-gray-950">
                Ready to rent smarter?
              </p>

              <p className="mt-1 text-sm text-gray-400">
                Find something perfect for your next plan.
              </p>
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center gap-3 rounded-full bg-orange-600 px-7 py-4 text-sm font-black text-white shadow-lg shadow-orange-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-gray-950 hover:shadow-xl"
            >
              Browse Rentals
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 6 — FEATURED RENTALS
===================================================== */}

      <section className="relative overflow-hidden bg-[#0b0b0c] py-24 text-white sm:py-32">
        {/* BACKGROUND GLOW */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-600/10 blur-[160px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[160px]" />

        {/* GRID */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* =================================================
        HEADER
    ================================================= */}

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-60" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500" />
                </span>

                <span className="text-[10px] font-black uppercase tracking-[0.35em] text-orange-400">
                  Trending on RK-RENTAL
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.055em] sm:text-5xl lg:text-7xl">
                Rent what
                <br />
                <span className="text-white/30">everyone wants.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
                Explore highly searched rentals, popular vehicles, premium
                stays, professional equipment and lifestyle essentials available
                through RK-RENTAL.
              </p>
            </div>

            {/* VIEW ALL */}

            <Link
              to="/services"
              className="group flex w-fit items-center gap-4 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold text-white/70 backdrop-blur-xl transition-all duration-300 hover:border-orange-500/40 hover:bg-orange-500 hover:text-white"
            >
              View all rentals
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-all group-hover:bg-white/20">
                →
              </span>
            </Link>
          </div>

          {/* =================================================
        CATEGORY NAVIGATION
    ================================================= */}

          <div className="mt-12 flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {["All", "Cars", "Bikes", "Homes", "Equipment", "Events"].map(
              (category, index) => (
                <button
                  key={category}
                  className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
                    index === 0
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                      : "border border-white/10 bg-white/[0.025] text-white/40 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ),
            )}
          </div>

          {/* =================================================
        FEATURED RENTAL
    ================================================= */}

          <div className="mt-10 overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.025] backdrop-blur-xl">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              {/* =================================================
            LARGE IMAGE
        ================================================= */}

              <div className="group relative min-h-[480px] overflow-hidden lg:min-h-[620px]">
                <img
                  src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1800&q=90"
                  alt="Premium car rental"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-110"
                />

                {/* IMAGE GRADIENT */}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

                {/* BADGES */}

                <div className="absolute left-6 top-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-orange-500 px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] shadow-xl">
                    Featured
                  </span>

                  <span className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[9px] font-black uppercase tracking-[0.2em] backdrop-blur-xl">
                    Verified
                  </span>
                </div>

                {/* FLOATING HEART */}

                <button className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-xl backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-white hover:text-red-500">
                  ♡
                </button>

                {/* IMAGE BOTTOM */}

                <div className="absolute bottom-7 left-7 right-7">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
                        Premium Mobility
                      </p>

                      <h3 className="mt-3 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
                        Luxury SUV
                      </h3>

                      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/60">
                        <span className="flex items-center gap-1.5">
                          📍 New Delhi
                        </span>

                        <span className="h-1 w-1 rounded-full bg-white/30" />

                        <span>Automatic</span>

                        <span className="h-1 w-1 rounded-full bg-white/30" />

                        <span>5 Seats</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
            DETAILS PANEL
        ================================================= */}

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                <div>
                  {/* RATING */}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 rounded-full bg-orange-500/10 px-3 py-2">
                        <span className="text-orange-400">★</span>

                        <span className="text-xs font-black">4.9</span>
                      </div>

                      <span className="text-[10px] text-white/25">
                        128 reviews
                      </span>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                      ● Available
                    </span>
                  </div>

                  {/* DESCRIPTION */}

                  <div className="mt-10">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/25">
                      Why people choose it
                    </p>

                    <h4 className="mt-4 text-2xl font-black tracking-tight">
                      Built for the journey.
                    </h4>

                    <p className="mt-4 text-sm leading-7 text-white/40">
                      Spacious interiors, premium comfort and a smooth driving
                      experience make this one of our most requested rentals.
                    </p>
                  </div>

                  {/* FEATURES */}

                  <div className="mt-8 grid grid-cols-2 gap-2">
                    {[
                      ["⚡", "Powerful"],
                      ["❄️", "AC"],
                      ["📱", "Bluetooth"],
                      ["🛡️", "Insured"],
                      ["🧳", "Large Boot"],
                      ["📍", "GPS Ready"],
                    ].map(([icon, feature]) => (
                      <div
                        key={feature}
                        className="group/item flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] px-4 py-3 transition-all duration-300 hover:border-orange-500/20 hover:bg-orange-500/5"
                      >
                        <span className="text-sm transition-transform duration-300 group-hover/item:scale-125">
                          {icon}
                        </span>

                        <span className="text-[10px] font-bold text-white/50">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* RENTAL INFO */}

                  <div className="mt-8 border-y border-white/10 py-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-white/25">
                          From
                        </p>

                        <p className="mt-2 text-xl font-black">₹1,499</p>

                        <p className="text-[9px] text-white/25">/ day</p>
                      </div>

                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-white/25">
                          Deposit
                        </p>

                        <p className="mt-2 text-xl font-black">₹5K</p>

                        <p className="text-[9px] text-white/25">refundable</p>
                      </div>

                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-white/25">
                          Delivery
                        </p>

                        <p className="mt-2 text-xl font-black">Yes</p>

                        <p className="text-[9px] text-white/25">available</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BOOK BUTTON */}

                <Link
                  to="/car-rental"
                  className="group mt-10 flex items-center justify-between rounded-2xl bg-orange-500 px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-[0_20px_60px_rgba(249,115,22,0.25)]"
                >
                  <span className="text-sm font-black">
                    Explore this rental
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black/10 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================
        SECONDARY RENTAL CARDS
    ================================================= */}

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {/* BIKE */}

            <Link
              to="/bike-rental"
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/30"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=85"
                  alt="Bike rental"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1.5 text-[8px] font-black uppercase tracking-widest backdrop-blur-xl">
                  Bikes
                </span>

                <div className="absolute bottom-4 left-5">
                  <h3 className="text-xl font-black">City Cruiser</h3>

                  <p className="mt-1 text-[10px] text-white/50">
                    From ₹499 / day
                  </p>
                </div>
              </div>
            </Link>

            {/* STAY */}

            <Link
              to="/house-rental"
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/30"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"
                  alt="Luxury stay"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1.5 text-[8px] font-black uppercase tracking-widest backdrop-blur-xl">
                  Stays
                </span>

                <div className="absolute bottom-4 left-5">
                  <h3 className="text-xl font-black">Luxury Villa</h3>

                  <p className="mt-1 text-[10px] text-white/50">
                    From ₹3,999 / night
                  </p>
                </div>
              </div>
            </Link>

            {/* EQUIPMENT */}

            <Link
              to="/equipment-rental"
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/30"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1000&q=85"
                  alt="Camera equipment rental"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1.5 text-[8px] font-black uppercase tracking-widest backdrop-blur-xl">
                  Equipment
                </span>

                <div className="absolute bottom-4 left-5">
                  <h3 className="text-xl font-black">Pro Camera Kit</h3>

                  <p className="mt-1 text-[10px] text-white/50">
                    From ₹999 / day
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* =================================================
        RENTAL GUIDE
    ================================================= */}

          <div className="mt-20 grid gap-6 lg:grid-cols-2">
            {/* WHAT CAN YOU RENT */}

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Explore categories
                  </p>

                  <h3 className="mt-3 text-2xl font-black">
                    What can you rent?
                  </h3>
                </div>

                <span className="text-3xl">✦</span>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  ["🚗", "Cars", "Travel & commute"],
                  ["🏍️", "Bikes", "City & adventure"],
                  ["🏠", "Homes", "Stay & vacation"],
                  ["🛠️", "Equipment", "Work & projects"],
                  ["📷", "Cameras", "Content & events"],
                  ["🎉", "Party Gear", "Events & occasions"],
                ].map(([icon, title, text]) => (
                  <div
                    key={title}
                    className="group flex gap-3 rounded-2xl border border-white/5 bg-black/20 p-4 transition-all duration-300 hover:border-orange-500/20 hover:bg-orange-500/5"
                  >
                    <span className="text-xl transition-transform duration-300 group-hover:scale-125">
                      {icon}
                    </span>

                    <div>
                      <p className="text-xs font-black">{title}</p>

                      <p className="mt-1 text-[9px] text-white/25">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RENTAL DURATION */}

            <div className="rounded-[2rem] bg-gradient-to-br from-orange-500 to-orange-600 p-7 sm:p-9">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-100">
                Flexible rental periods
              </p>

              <h3 className="mt-4 text-3xl font-black leading-tight">
                Rent for exactly
                <br />
                as long as you need.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-6 text-orange-100">
                Whether you need something for a few hours, a weekend, several
                weeks or an entire month, RK-RENTAL gives you flexible rental
                options.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  ["Hourly", "Few hours"],
                  ["Daily", "1–7 days"],
                  ["Weekly", "1–4 weeks"],
                  ["Monthly", "30+ days"],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
                  >
                    <p className="text-xs font-black">{title}</p>

                    <p className="mt-1 text-[9px] text-orange-100">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =================================================
        BOTTOM MESSAGE
    ================================================= */}

          <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-black">
                Your next rental is closer than you think.
              </p>

              <p className="mt-1 text-xs text-white/30">
                Search thousands of rental possibilities on RK-RENTAL.
              </p>
            </div>

            <Link
              to="/services"
              className="group flex w-fit items-center gap-4 text-sm font-bold text-white/60 transition-colors hover:text-white"
            >
              Explore everything
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500">
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 7 — WHY RK-RENTAL / TRUST & SAFETY
===================================================== */}

      <section className="relative overflow-hidden bg-[#f7f6f2] py-24 sm:py-32">
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-200/30 blur-[150px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-amber-200/30 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* =================================================
        TOP HEADER
    ================================================= */}

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
                  Built around trust
                </span>
              </div>

              <h2 className="mt-6 text-4xl font-black leading-[0.95] tracking-[-0.055em] text-gray-950 sm:text-5xl lg:text-7xl">
                Renting should
                <br />
                feel
                <span className="text-orange-600">effortless.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-2xl text-base leading-7 text-gray-500">
                RK-RENTAL brings every essential detail together before you
                book, including transparent pricing, availability, rental terms,
                customer reviews, and dedicated support. With clear information
                at every step, you can make informed decisions and enjoy a
                reliable, convenient rental experience with complete
                confidence.{" "}
              </p>
            </div>
          </div>

          {/* =================================================
        TRUST DASHBOARD
    ================================================= */}

          <div className="mt-16 overflow-hidden rounded-[2.5rem] border border-gray-200 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.06)]">
            <div className="grid lg:grid-cols-[0.7fr_1.3fr]">
              {/* =================================================
            LEFT DARK PANEL
        ================================================= */}

              <div className="relative overflow-hidden bg-[#111214] p-8 text-white sm:p-10 lg:p-12">
                {/* GLOW */}

                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/10 blur-[80px]" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-xl shadow-lg shadow-orange-500/20">
                      ✓
                    </div>

                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-emerald-400">
                      Protected
                    </span>
                  </div>

                  <h3 className="mt-10 text-3xl font-black leading-tight tracking-tight">
                    Rent with
                    <br />
                    confidence.
                  </h3>

                  <p className="mt-5 text-sm leading-6 text-white/35">
                    Every rental decision should come with enough information to
                    make the right choice.
                  </p>

                  {/* TRUST SCORE */}

                  <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.035] p-5">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/25">
                          Trust experience
                        </p>

                        <p className="mt-2 text-4xl font-black">98%</p>
                      </div>

                      <span className="text-2xl text-emerald-400">↗</span>
                    </div>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-orange-500 to-emerald-400" />
                    </div>

                    <p className="mt-3 text-[9px] text-white/25">
                      Based on completed rental experiences
                    </p>
                  </div>

                  {/* MINI STATS */}

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                      <p className="text-xl font-black">4.8/5</p>

                      <p className="mt-1 text-[9px] text-white/25">
                        Average rating
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                      <p className="text-xl font-black">24/7</p>

                      <p className="mt-1 text-[9px] text-white/25">
                        Support access
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
            RIGHT TRUST FEATURES
        ================================================= */}

              <div className="p-7 sm:p-10 lg:p-12">
                <div className="grid gap-3 sm:grid-cols-2">
                  {/* CARD 01 */}

                  <div className="group rounded-[1.5rem] border border-gray-200 bg-gray-50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50/50 hover:shadow-xl">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm transition-all duration-500 group-hover:rotate-6 group-hover:bg-orange-500 group-hover:text-white">
                        🛡️
                      </div>

                      <span className="text-[9px] font-black text-gray-300">
                        01
                      </span>
                    </div>

                    <h4 className="mt-7 text-lg font-black text-gray-950">
                      Verified Listings
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Important rental details, availability and listing
                      information are presented before you book.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-[10px] font-bold text-emerald-600">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                        ✓
                      </span>
                      More confidence
                    </div>
                  </div>

                  {/* CARD 02 */}

                  <div className="group rounded-[1.5rem] border border-gray-200 bg-gray-50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50/50 hover:shadow-xl">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm transition-all duration-500 group-hover:-rotate-6 group-hover:bg-orange-500 group-hover:text-white">
                        💳
                      </div>

                      <span className="text-[9px] font-black text-gray-300">
                        02
                      </span>
                    </div>

                    <h4 className="mt-7 text-lg font-black text-gray-950">
                      Clear Pricing
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      See the rental rate, duration, deposit and applicable
                      charges before confirming your reservation.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-[10px] font-bold text-orange-600">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100">
                        ₹
                      </span>
                      Know your cost
                    </div>
                  </div>

                  {/* CARD 03 */}

                  <div className="group rounded-[1.5rem] border border-gray-200 bg-gray-50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50/50 hover:shadow-xl">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm transition-all duration-500 group-hover:rotate-6 group-hover:bg-orange-500 group-hover:text-white">
                        ⭐
                      </div>

                      <span className="text-[9px] font-black text-gray-300">
                        03
                      </span>
                    </div>

                    <h4 className="mt-7 text-lg font-black text-gray-950">
                      Real Reviews
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Ratings and customer feedback help you compare different
                      rentals before making a decision.
                    </p>

                    <div className="mt-5 flex items-center gap-2">
                      <div className="flex -space-x-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-gray-50 bg-gray-200 text-[9px]">
                          A
                        </span>

                        <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-gray-50 bg-orange-200 text-[9px]">
                          R
                        </span>

                        <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-gray-50 bg-gray-300 text-[9px]">
                          K
                        </span>
                      </div>

                      <span className="text-[10px] font-bold text-gray-400">
                        Customer feedback
                      </span>
                    </div>
                  </div>

                  {/* CARD 04 */}

                  <div className="group rounded-[1.5rem] border border-gray-200 bg-gray-50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50/50 hover:shadow-xl">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm transition-all duration-500 group-hover:-rotate-6 group-hover:bg-orange-500 group-hover:text-white">
                        💬
                      </div>

                      <span className="text-[9px] font-black text-gray-300">
                        04
                      </span>
                    </div>

                    <h4 className="mt-7 text-lg font-black text-gray-950">
                      Rental Support
                    </h4>

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Get help with booking questions, rental details, pickup,
                      return and other support requirements.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-[10px] font-bold text-blue-600">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100">
                        ?
                      </span>
                      We're here to help
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
        HOW WE MAKE RENTING SAFER
    ================================================= */}

          <div className="mt-20">
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-600">
                  Before you rent
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
                  Everything worth checking.
                </h3>
              </div>

              <p className="max-w-md text-xs leading-5 text-gray-400">
                A good rental experience starts before payment. Here's what you
                should look at before confirming.
              </p>
            </div>

            {/* CHECKLIST */}

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {/* 01 */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <span className="absolute -right-3 -top-5 text-7xl font-black text-gray-50 transition-colors group-hover:text-orange-50">
                  01
                </span>

                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    📋
                  </div>

                  <h4 className="mt-6 font-black text-gray-950">
                    Read the details
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    Check what's included, rental duration, usage rules and
                    important terms.
                  </p>
                </div>
              </div>

              {/* 02 */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <span className="absolute -right-3 -top-5 text-7xl font-black text-gray-50 transition-colors group-hover:text-orange-50">
                  02
                </span>

                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    📸
                  </div>

                  <h4 className="mt-6 font-black text-gray-950">
                    Check the condition
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    Before pickup or delivery, verify the rental condition and
                    document existing issues when required.
                  </p>
                </div>
              </div>

              {/* 03 */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <span className="absolute -right-3 -top-5 text-7xl font-black text-gray-50 transition-colors group-hover:text-orange-50">
                  03
                </span>

                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    🔐
                  </div>

                  <h4 className="mt-6 font-black text-gray-950">
                    Understand the deposit
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    Know whether a security deposit applies and understand the
                    conditions for its return.
                  </p>
                </div>
              </div>

              {/* 04 */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <span className="absolute -right-3 -top-5 text-7xl font-black text-gray-50 transition-colors group-hover:text-orange-50">
                  04
                </span>

                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                    ↩️
                  </div>

                  <h4 className="mt-6 font-black text-gray-950">
                    Know the return rules
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-gray-400">
                    Check return timing, location, late-return rules and
                    handover requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
        RENTAL PROTECTION BAR
    ================================================= */}

          <div className="mt-16 overflow-hidden rounded-[2rem] bg-orange-500">
            <div className="grid lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="p-7 sm:p-9 lg:p-10">
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl backdrop-blur-sm">
                    ✨
                  </div>

                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-100">
                      The RK-RENTAL mindset
                    </p>

                    <h3 className="mt-2 text-2xl font-black text-white">
                      More information. Better decisions.
                    </h3>

                    <p className="mt-2 max-w-xl text-xs leading-5 text-orange-100">
                      We want every renter to understand what they're booking,
                      what it costs, how long they can use it and what happens
                      when it's time to return it.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/20 p-7 lg:border-l lg:border-t-0 lg:px-10">
                <Link
                  to="/services"
                  className="group flex items-center gap-4 text-sm font-black text-white"
                >
                  Explore rentals
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:bg-white group-hover:text-orange-600">
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================
        TRUST NUMBERS
    ================================================= */}

          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["10K+", "Rental choices"],
              ["50+", "Categories"],
              ["4.8/5", "Average rating"],
              ["24/7", "Support"],
            ].map(([number, label]) => (
              <div
                key={label}
                className="group rounded-2xl border border-gray-200 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-2xl font-black tracking-tight text-gray-950 transition-colors group-hover:text-orange-600 sm:text-3xl">
                  {number}
                </p>

                <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 8 — RENTAL UNIVERSE
===================================================== */}

      <section className="relative overflow-hidden bg-[#111111] py-24 text-white sm:py-32">
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[15%] top-[-15%] h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[150px]" />

          <div className="absolute bottom-[-15%] right-[10%] h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[150px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* =================================================
        INTRO
    ================================================= */}

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-4xl">
              <p className="mb-5 text-[10px] font-black uppercase tracking-[0.35em] text-orange-400">
                The rental universe
              </p>

              <h2 className="text-4xl font-black leading-[0.92] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
                One platform.
                <br />
                <span className="text-white/25">Endless possibilities.</span>
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-sm leading-7 text-white/40">
                From your morning commute to a weekend escape, from professional
                equipment to a dream celebration — RK-RENTAL connects you with
                the things you need, exactly when you need them.
              </p>
            </div>
          </div>

          {/* =================================================
        RENTAL PURPOSE SELECTOR
    ================================================= */}

          <div className="mt-14 flex gap-2 overflow-x-auto pb-3">
            {[
              "Everything",
              "Travel",
              "Stay",
              "Work",
              "Events",
              "Lifestyle",
            ].map((item, index) => (
              <button
                key={item}
                className={`whitespace-nowrap rounded-full px-5 py-3 text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                  index === 0
                    ? "bg-white text-black"
                    : "border border-white/10 bg-white/[0.03] text-white/35 hover:border-white/30 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* =================================================
        BENTO RENTAL UNIVERSE
    ================================================= */}

          <div className="mt-8 grid auto-rows-[180px] gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[200px]">
            {/* =================================================
          CARS — LARGE
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 md:col-span-2 md:row-span-2">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=90"
                alt="Car rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* Number */}

              <span className="absolute right-6 top-6 text-6xl font-black text-white/10">
                01
              </span>

              <div className="absolute bottom-7 left-7 right-7">
                <div className="flex items-end justify-between gap-5">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Travel
                    </p>

                    <h3 className="mt-2 text-4xl font-black tracking-tight">
                      Cars
                    </h3>

                    <p className="mt-2 max-w-md text-xs leading-5 text-white/45">
                      Hatchbacks, sedans, SUVs and premium cars for city rides,
                      business trips, vacations and road journeys.
                    </p>
                  </div>

                  <Link
                    to="/car-rental"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white"
                  >
                    →
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Daily",
                    "Weekly",
                    "Monthly",
                    "Self Drive",
                    "With Driver",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[8px] font-bold text-white/50 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* =================================================
          BIKES
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=85"
                alt="Bike rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-orange-400">
                      02 / Travel
                    </p>

                    <h3 className="mt-1 text-2xl font-black">Bikes</h3>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
                    →
                  </span>
                </div>
              </div>
            </div>

            {/* =================================================
          HOMES
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
                alt="Home rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-orange-400">
                      03 / Stay
                    </p>

                    <h3 className="mt-1 text-2xl font-black">Homes</h3>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
                    →
                  </span>
                </div>
              </div>
            </div>

            {/* =================================================
          EQUIPMENT
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85"
                alt="Equipment rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-orange-400">
                      04 / Work
                    </p>

                    <h3 className="mt-1 text-2xl font-black">Equipment</h3>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
                    →
                  </span>
                </div>
              </div>
            </div>

            {/* =================================================
          EVENTS
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85"
                alt="Event rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-orange-400">
                      05 / Events
                    </p>

                    <h3 className="mt-1 text-2xl font-black">Party & Events</h3>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
                    →
                  </span>
                </div>
              </div>
            </div>

            {/* =================================================
          CAMERAS — WIDE
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 md:col-span-2">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=85"
                alt="Camera rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent" />

              <div className="absolute inset-y-0 left-6 flex max-w-sm flex-col justify-center sm:left-8">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  06 / Create
                </p>

                <h3 className="mt-2 text-3xl font-black">
                  Cameras & Creative Gear
                </h3>

                <p className="mt-3 text-xs leading-5 text-white/40">
                  Cameras, lenses, lighting and production equipment for
                  creators, photographers and events.
                </p>

                <Link
                  to="/equipment-rental"
                  className="mt-5 flex w-fit items-center gap-3 rounded-full bg-white px-4 py-2.5 text-[9px] font-black text-black transition-all duration-300 hover:bg-orange-500 hover:text-white"
                >
                  Explore gear
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================
        PURPOSE BASED RENTING
    ================================================= */}

          <div className="mt-24">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Rent by purpose
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  Tell us what you're planning.
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-white/30">
                You don't always know the exact product you need. Start with
                your purpose and discover the right rental.
              </p>
            </div>

            {/* PURPOSE CARDS */}

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {/* ROAD TRIP */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/30 hover:bg-orange-500/5">
                <div className="flex items-center justify-between">
                  <span className="text-3xl transition-transform duration-500 group-hover:scale-125">
                    🛣️
                  </span>

                  <span className="text-[9px] font-black text-white/15">
                    01
                  </span>
                </div>

                <h4 className="mt-8 text-lg font-black">
                  Planning a Road Trip?
                </h4>

                <p className="mt-2 text-xs leading-5 text-white/30">
                  Rent a car, bike or travel accessories for your journey.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {["Cars", "Bikes", "Accessories"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/5 px-2.5 py-1 text-[8px] text-white/40"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* VACATION */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/30 hover:bg-orange-500/5">
                <div className="flex items-center justify-between">
                  <span className="text-3xl transition-transform duration-500 group-hover:scale-125">
                    🌴
                  </span>

                  <span className="text-[9px] font-black text-white/15">
                    02
                  </span>
                </div>

                <h4 className="mt-8 text-lg font-black">Going on Vacation?</h4>

                <p className="mt-2 text-xs leading-5 text-white/30">
                  Find comfortable stays and vehicles for your getaway.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {["Homes", "Villas", "Cars"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/5 px-2.5 py-1 text-[8px] text-white/40"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* WORK */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/30 hover:bg-orange-500/5">
                <div className="flex items-center justify-between">
                  <span className="text-3xl transition-transform duration-500 group-hover:scale-125">
                    💼
                  </span>

                  <span className="text-[9px] font-black text-white/15">
                    03
                  </span>
                </div>

                <h4 className="mt-8 text-lg font-black">Need Equipment?</h4>

                <p className="mt-2 text-xs leading-5 text-white/30">
                  Rent professional tools, cameras and equipment without buying
                  them permanently.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {["Tools", "Cameras", "Gear"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/5 px-2.5 py-1 text-[8px] text-white/40"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* EVENT */}

              <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/30 hover:bg-orange-500/5">
                <div className="flex items-center justify-between">
                  <span className="text-3xl transition-transform duration-500 group-hover:scale-125">
                    🎉
                  </span>

                  <span className="text-[9px] font-black text-white/15">
                    04
                  </span>
                </div>

                <h4 className="mt-8 text-lg font-black">Hosting an Event?</h4>

                <p className="mt-2 text-xs leading-5 text-white/30">
                  Get event equipment, party essentials and creative gear for
                  your occasion.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {["Decor", "Audio", "Event Gear"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/5 px-2.5 py-1 text-[8px] text-white/40"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
        RENTAL PHILOSOPHY
    ================================================= */}

          <div className="mt-24 overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#181818]">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              <div className="p-8 sm:p-10 lg:p-14">
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Why rent instead of buy?
                </p>

                <h3 className="mt-5 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                  Use more.
                  <br />
                  <span className="text-white/25">Own less.</span>
                </h3>

                <p className="mt-6 max-w-xl text-sm leading-7 text-white/35">
                  Not everything needs to be purchased permanently. Renting lets
                  you access premium cars, equipment, homes and lifestyle
                  products when you actually need them.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    ["💰", "Save money"],
                    ["♻️", "Use sustainably"],
                    ["⚡", "Get instantly"],
                    ["🔄", "Stay flexible"],
                    ["✨", "Try premium"],
                    ["📦", "Avoid storage"],
                  ].map(([icon, text]) => (
                    <div
                      key={text}
                      className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-300 hover:bg-white/[0.06]"
                    >
                      <span className="text-xl">{icon}</span>

                      <p className="mt-3 text-[10px] font-bold text-white/50">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT VISUAL */}

              <div className="relative min-h-[400px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=1200&q=85"
                  alt="Rental lifestyle"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1500ms] hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#181818] via-transparent to-transparent lg:w-1/2" />

                <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-white/30">
                        The RK-RENTAL idea
                      </p>

                      <p className="mt-2 text-lg font-black">
                        Access over ownership.
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500">
                      ↗
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
        FINAL CATEGORY STRIP
    ================================================= */}

          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-y border-white/10 py-7">
            {[
              "Cars",
              "Bikes",
              "Homes",
              "Villas",
              "Equipment",
              "Cameras",
              "Tools",
              "Events",
              "Travel Gear",
              "Party Supplies",
            ].map((item) => (
              <span
                key={item}
                className="text-[9px] font-black uppercase tracking-[0.2em] text-white/20 transition-colors duration-300 hover:text-orange-400"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA */}

          <div className="mt-12 flex flex-col items-center text-center">
            <p className="text-sm text-white/30">
              Whatever you're planning, there's probably a rental for it.
            </p>

            <Link
              to="/services"
              className="group mt-5 flex items-center gap-4 rounded-full bg-white px-7 py-4 text-xs font-black text-black transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white hover:shadow-[0_20px_60px_rgba(249,115,22,0.25)]"
            >
              Explore RK-RENTAL
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
      {/* =====================================================
    SECTION 9 — RENTAL STORIES / CUSTOMER EXPERIENCES
===================================================== */}

      <section className="relative overflow-hidden bg-[#f0ede7] py-24 sm:py-32">
        {/* =================================================
      BACKGROUND
  ================================================= */}

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-10%] top-[20%] h-[450px] w-[450px] rounded-full bg-orange-200/40 blur-[130px]" />

          <div className="absolute bottom-[-15%] right-[-5%] h-[450px] w-[450px] rounded-full bg-yellow-200/40 blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* =================================================
        HEADER
    ================================================= */}

          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-sm text-white">
                  ✦
                </span>

                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
                  Real rental experiences
                </span>
              </div>

              <h2 className="max-w-4xl text-4xl font-black leading-[0.94] tracking-[-0.06em] text-gray-950 sm:text-6xl lg:text-7xl">
                People rent
                <br />
                <span className="text-orange-600">for a reason.</span>
              </h2>
            </div>

            <div>
              <p className="text-sm leading-7 text-gray-500">
                Whether it’s a weekend getaway, exploring a new city, attending
                an important event, or managing a professional project,
                RK-RENTAL offers flexible rental solutions tailored to your
                needs. Choose the right option, duration, and experience to make
                every plan simpler, smarter, and more convenient.{" "}
              </p>
            </div>
          </div>

          {/* =================================================
        EXPERIENCE STATS
    ================================================= */}

          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["4.8/5", "Average experience"],
              ["10K+", "Rental experiences"],
              ["50+", "Rental categories"],
              ["24/7", "Support access"],
            ].map(([number, label]) => (
              <div
                key={label}
                className="group rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-2xl font-black tracking-tight text-gray-950 transition-colors duration-300 group-hover:text-orange-600 sm:text-3xl">
                  {number}
                </p>

                <p className="mt-2 text-[9px] font-black uppercase tracking-[0.18em] text-gray-400">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* =================================================
        MAIN STORY WALL
    ================================================= */}

          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            {/* =================================================
          FEATURE STORY
      ================================================= */}

            <div className="group relative min-h-[620px] overflow-hidden rounded-[2.5rem] bg-gray-950 lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=90"
                alt="Friends travelling"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1800ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* STORY TAG */}

              <div className="absolute left-7 top-7">
                <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[9px] font-black uppercase tracking-[0.25em] text-white backdrop-blur-xl">
                  Weekend escape
                </span>
              </div>

              {/* STORY NUMBER */}

              <span className="absolute right-7 top-5 text-8xl font-black text-white/10">
                01
              </span>

              {/* STORY CONTENT */}

              <div className="absolute bottom-7 left-7 right-7 sm:bottom-9 sm:left-9 sm:right-9">
                <div className="flex items-end justify-between gap-6">
                  <div className="max-w-xl">
                    <div className="mb-4 flex gap-1 text-orange-400">
                      ★ ★ ★ ★ ★
                    </div>

                    <blockquote className="text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
                      "We needed a car for our weekend trip and didn't want the
                      hassle of buying or arranging transport."
                    </blockquote>

                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-black text-gray-900">
                        AK
                      </div>

                      <div>
                        <p className="text-xs font-black text-white">
                          Aakash & Friends
                        </p>

                        <p className="mt-1 text-[9px] text-white/40">
                          Weekend rental · Delhi
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-gray-950 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white sm:flex">
                    ↗
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
          STORY 02
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#191919] p-7 text-white sm:p-9 lg:col-span-5">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-xl">
                  📷
                </div>

                <span className="text-5xl font-black text-white/5">02</span>
              </div>

              <div className="mt-14">
                <div className="flex gap-1 text-orange-400">★ ★ ★ ★ ★</div>

                <blockquote className="mt-5 text-xl font-black leading-7">
                  "I needed a professional camera setup for a shoot without
                  investing in expensive equipment."
                </blockquote>
              </div>

              {/* USER */}

              <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between sm:bottom-9 sm:left-9 sm:right-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[10px] font-black">
                    RS
                  </div>

                  <div>
                    <p className="text-xs font-black">Riya Sharma</p>

                    <p className="mt-1 text-[9px] text-white/30">
                      Creator · Mumbai
                    </p>
                  </div>
                </div>

                <span className="text-[9px] font-black uppercase tracking-widest text-orange-400">
                  Equipment
                </span>
              </div>
            </div>

            {/* =================================================
          STORY 03
      ================================================= */}

            <div className="group relative overflow-hidden rounded-[2.5rem] bg-white p-7 shadow-sm sm:p-9 lg:col-span-5">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl">
                  🏠
                </div>

                <span className="text-5xl font-black text-gray-100">03</span>
              </div>

              <div className="mt-10">
                <div className="flex gap-1 text-orange-500">★ ★ ★ ★ ★</div>

                <blockquote className="mt-5 text-xl font-black leading-7 text-gray-950">
                  "Finding a temporary place for our family became much easier
                  than expected."
                </blockquote>

                <p className="mt-4 text-xs leading-5 text-gray-400">
                  Flexible stays gave us the freedom to choose a place based on
                  our actual requirements and duration.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-[10px] font-black">
                  NS
                </div>

                <div>
                  <p className="text-xs font-black text-gray-900">Neha Singh</p>

                  <p className="mt-1 text-[9px] text-gray-400">
                    Family stay · Bangalore
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
          STORY 04 — NUMERIC CARD
      ================================================= */}

            <div className="relative overflow-hidden rounded-[2.5rem] bg-orange-500 p-7 text-white sm:p-9 lg:col-span-7">
              <div className="absolute -right-10 -top-20 text-[15rem] font-black leading-none text-white/10">
                "
              </div>

              <div className="relative grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-100">
                    Why people choose renting
                  </p>

                  <p className="mt-4 text-7xl font-black tracking-[-0.08em]">
                    73%
                  </p>

                  <p className="mt-2 max-w-xs text-xs leading-5 text-orange-100">
                    of renters prefer flexible access instead of purchasing
                    something they may only need temporarily.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    ["💰", "Avoid large upfront purchases"],
                    ["🔄", "Stay flexible with duration"],
                    ["✨", "Access premium products"],
                    ["📦", "Avoid storage & maintenance"],
                  ].map(([icon, text]) => (
                    <div
                      key={text}
                      className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                    >
                      <span className="text-xl">{icon}</span>

                      <span className="text-xs font-bold">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
        RENTAL JOURNEY
    ================================================= */}

          <div className="mt-24">
            <div className="text-center">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-600">
                One platform · Many journeys
              </p>

              <h3 className="mt-4 text-3xl font-black tracking-tight text-gray-950 sm:text-5xl">
                What are you renting for?
              </h3>
            </div>

            {/* JOURNEY TIMELINE */}

            <div className="relative mt-14">
              {/* LINE */}

              <div className="absolute left-[8%] right-[8%] top-7 hidden h-px bg-gray-300 lg:block" />

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  {
                    icon: "🚗",
                    title: "Commute",
                    text: "Get around the city without owning another vehicle.",
                  },
                  {
                    icon: "🌴",
                    title: "Travel",
                    text: "Turn your weekend or vacation into a better experience.",
                  },
                  {
                    icon: "💼",
                    title: "Work",
                    text: "Access professional equipment only when you need it.",
                  },
                  {
                    icon: "🏠",
                    title: "Stay",
                    text: "Find temporary homes and comfortable spaces.",
                  },
                  {
                    icon: "🎉",
                    title: "Celebrate",
                    text: "Make events memorable with the right rental gear.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="group relative text-center">
                    {/* NUMBER */}

                    <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#f0ede7] bg-gray-950 text-xl shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:bg-orange-500">
                      {item.icon}
                    </div>

                    <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-xl">
                      <span className="text-[8px] font-black uppercase tracking-widest text-gray-300">
                        0{index + 1}
                      </span>

                      <h4 className="mt-2 font-black text-gray-950">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-[10px] leading-5 text-gray-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =================================================
        REVIEW MARQUEE
    ================================================= */}

          <div className="mt-20 overflow-hidden rounded-[2rem] bg-gray-950 py-5">
            <div className="flex w-max animate-[marquee_25s_linear_infinite] gap-10">
              {[
                "★★★★★ Great experience",
                "★★★★★ Easy booking",
                "★★★★★ Transparent pricing",
                "★★★★★ Excellent support",
                "★★★★★ Smooth pickup",
                "★★★★★ Will rent again",
                "★★★★★ Great experience",
                "★★★★★ Easy booking",
                "★★★★★ Transparent pricing",
              ].map((review, index) => (
                <div
                  key={index}
                  className="flex items-center gap-10 whitespace-nowrap"
                >
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">
                    {review}
                  </span>

                  <span className="h-1 w-1 rounded-full bg-orange-500" />
                </div>
              ))}
            </div>
          </div>

          {/* =================================================
        FINAL CTA
    ================================================= */}

          <div className="mt-16 flex flex-col items-center text-center">
            <p className="max-w-xl text-sm leading-6 text-gray-400">
              Your reason for renting may be different from everyone else's.
              That's exactly why RK-RENTAL gives you flexible choices.
            </p>

            <Link
              to="/services"
              className="group mt-6 flex items-center gap-4 rounded-full bg-gray-950 px-7 py-4 text-xs font-black text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-[0_20px_60px_rgba(249,115,22,0.25)]"
            >
              Find your rental
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
      {/* =========================================================
    FINAL SECTION — THE RK-RENTAL EXPERIENCE
========================================================= */}

      <section className="relative overflow-hidden bg-[#080808] text-white">
        {/* =======================================================
      AMBIENT BACKGROUND
  ======================================================= */}

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-300px] h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[180px]" />

          <div className="absolute bottom-[-250px] left-[-150px] h-[500px] w-[500px] rounded-full bg-purple-500/[0.06] blur-[150px]" />

          <div className="absolute right-[-150px] top-[35%] h-[500px] w-[500px] rounded-full bg-orange-400/[0.05] blur-[150px]" />
        </div>

        {/* =======================================================
      TOP CTA AREA
  ======================================================= */}

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-28 sm:pb-32 sm:pt-36 lg:px-8">
          {/* SMALL LABEL */}

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-60" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
              </span>

              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/50">
                Your next rental starts here
              </span>
            </div>
          </div>

          {/* =======================================================
        MASSIVE HEADLINE
    ======================================================= */}

          <div className="mx-auto mt-10 max-w-6xl text-center">
            <h2 className="text-5xl font-black leading-[0.88] tracking-[-0.07em] sm:text-7xl lg:text-[9rem]">
              Need it?
              <br />
              <span className="text-white/20">Rent it.</span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-white/35 sm:text-base">
              Cars. Bikes. Homes. Equipment. Cameras. Event essentials. Whatever
              you need, whenever you need it — discover a smarter way to access
              it with RK-RENTAL.
            </p>

            {/* =====================================================
          PRIMARY ACTIONS
      ===================================================== */}

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/services"
                className="group flex items-center gap-4 rounded-full bg-orange-500 px-7 py-4 text-xs font-black text-white transition-all duration-500 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-[0_20px_70px_rgba(249,115,22,0.25)]"
              >
                Explore all rentals
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                to="/contact"
                className="rounded-full border border-white/10 bg-white/[0.03] px-7 py-4 text-xs font-black text-white/60 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
              >
                Talk to us
              </Link>
            </div>
          </div>

          {/* =======================================================
        RENTAL SEARCH BAR
    ======================================================= */}

          <div className="mx-auto mt-20 max-w-5xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-2 shadow-2xl backdrop-blur-2xl">
              <div className="grid gap-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
                {/* WHAT */}

                <div className="group rounded-[1.5rem] bg-white/[0.04] p-5 transition-all duration-300 hover:bg-white/[0.07]">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/25">
                    What do you need?
                  </p>

                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-xl">🔍</span>

                    <span className="text-sm font-bold text-white/60">
                      Cars, bikes, homes...
                    </span>
                  </div>
                </div>

                {/* LOCATION */}

                <div className="group rounded-[1.5rem] bg-white/[0.04] p-5 transition-all duration-300 hover:bg-white/[0.07]">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/25">
                    Where?
                  </p>

                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-xl">📍</span>

                    <span className="text-sm font-bold text-white/60">
                      Choose location
                    </span>
                  </div>
                </div>

                {/* DURATION */}

                <div className="group rounded-[1.5rem] bg-white/[0.04] p-5 transition-all duration-300 hover:bg-white/[0.07]">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/25">
                    Rental duration
                  </p>

                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-xl">📅</span>

                    <span className="text-sm font-bold text-white/60">
                      Select dates
                    </span>
                  </div>
                </div>

                {/* SEARCH */}

                <Link
                  to="/services"
                  className="group flex min-h-[76px] items-center justify-center gap-3 rounded-[1.5rem] bg-white px-7 text-xs font-black text-gray-950 transition-all duration-300 hover:bg-orange-500 hover:text-white"
                >
                  Search
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* =======================================================
        RENTAL CATEGORIES — HORIZONTAL RIBBON
    ======================================================= */}

          <div className="mt-20">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/25">
                Explore rental universe
              </p>

              <span className="text-[9px] font-bold text-white/20">
                10+ categories
              </span>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[
                {
                  icon: "🚗",
                  title: "Cars",
                  text: "Daily · Weekly · Monthly",
                },
                {
                  icon: "🏍️",
                  title: "Bikes",
                  text: "City · Travel · Adventure",
                },
                {
                  icon: "🏠",
                  title: "Homes",
                  text: "Stay · Vacation · Long term",
                },
                {
                  icon: "📷",
                  title: "Cameras",
                  text: "Photo · Video · Creator",
                },
                {
                  icon: "🛠️",
                  title: "Equipment",
                  text: "Tools · Work · Projects",
                },
                {
                  icon: "🎉",
                  title: "Events",
                  text: "Party · Wedding · Corporate",
                },
                {
                  icon: "🧳",
                  title: "Travel Gear",
                  text: "Travel · Camping · Outdoor",
                },
                {
                  icon: "🎧",
                  title: "Lifestyle",
                  text: "Audio · Gaming · Premium",
                },
              ].map((item) => (
                <Link
                  to="/services"
                  key={item.title}
                  className="group min-w-[210px] rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-orange-500/30 hover:bg-orange-500/[0.06]"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-2xl transition-transform duration-500 group-hover:scale-125">
                      {item.icon}
                    </span>

                    <span className="text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                      →
                    </span>
                  </div>

                  <h3 className="mt-7 text-sm font-black">{item.title}</h3>

                  <p className="mt-1 text-[9px] leading-5 text-white/25">
                    {item.text}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* =======================================================
        HOW IT WORKS — FINAL PROCESS
    ======================================================= */}

          <div className="mt-24 border-t border-white/10 pt-20">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
              {/* LEFT */}

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Simple by design
                </p>

                <h3 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                  From need
                  <br />
                  to
                  <span className="text-white/20">done.</span>
                </h3>

                <p className="mt-5 max-w-sm text-s leading-6 text-white/30">
                  At RK-RENTAL, we believe renting should be straightforward,
                  transparent, and effortless. That is why we have designed
                  every part of the rental journey around simplicity,
                  convenience, and your time. From finding the right vehicle,
                  home, or furniture to selecting your preferred rental
                  duration, everything is organized to help you make confident
                  decisions without unnecessary complications. Explore options
                  that match your requirements, compare essential details, check
                  pricing and availability, and choose what works best for you.
                  Our streamlined process minimizes unnecessary steps, confusing
                  information, and time-consuming arrangements, allowing you to
                  focus on what truly matters. Whether you need a car for a
                  weekend journey, a bike for everyday travel, a house for a
                  longer stay, or furniture for a temporary requirement.
                </p>
              </div>

              {/* RIGHT — PROCESS */}

              <div className="space-y-2">
                {/* STEP 01 */}

                <div className="group flex gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:border-orange-500/30 hover:bg-white/[0.05] sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-sm font-black text-white">
                    01
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <h4 className="text-sm font-black">Discover</h4>

                      <span className="text-[8px] font-black uppercase tracking-widest text-white/20">
                        Find what you need
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-white/30">
                      Browse cars, bikes, homes, equipment, cameras, event
                      supplies and other rental categories.
                    </p>
                  </div>
                </div>

                {/* STEP 02 */}

                <div className="group flex gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:border-orange-500/30 hover:bg-white/[0.05] sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-black text-white/60 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    02
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <h4 className="text-sm font-black">Compare</h4>

                      <span className="text-[8px] font-black uppercase tracking-widest text-white/20">
                        Make the right choice
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-white/30">
                      Check pricing, availability, specifications, reviews,
                      rental duration and important terms.
                    </p>
                  </div>
                </div>

                {/* STEP 03 */}

                <div className="group flex gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:border-orange-500/30 hover:bg-white/[0.05] sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-black text-white/60 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    03
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <h4 className="text-sm font-black">Reserve</h4>

                      <span className="text-[8px] font-black uppercase tracking-widest text-white/20">
                        Confirm your rental
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-white/30">
                      Select your dates, review the rental terms and complete
                      the reservation process.
                    </p>
                  </div>
                </div>

                {/* STEP 04 */}

                <div className="group flex gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:border-orange-500/30 hover:bg-white/[0.05] sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-black text-white/60 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    04
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <h4 className="text-sm font-black">Pickup / Delivery</h4>

                      <span className="text-[8px] font-black uppercase tracking-widest text-white/20">
                        Get your rental
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-white/30">
                      Follow the agreed pickup or delivery process and verify
                      the rental before using it.
                    </p>
                  </div>
                </div>

                {/* STEP 05 */}

                <div className="group flex gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5 transition-all duration-500 hover:border-orange-500/30 hover:bg-white/[0.05] sm:p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-black text-white/60 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    05
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row">
                      <h4 className="text-sm font-black">Return & Review</h4>

                      <span className="text-[8px] font-black uppercase tracking-widest text-white/20">
                        Complete the journey
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] leading-5 text-white/30">
                      Return the rental according to the agreed terms and share
                      your experience with the next renter.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =======================================================
        RENTAL PROMISE
    ======================================================= */}

          <div className="mt-24">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-8 sm:p-12 lg:p-16">
              {/* Decorative circle */}

              <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/5" />

              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/5" />

              <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500">
                      ✓
                    </span>

                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
                      The RK-RENTAL promise
                    </span>
                  </div>

                  <h3 className="mt-7 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                    Transparent.
                    <span className="text-white/20"> Flexible.</span>
                    <br />
                    Built around
                    <span className="text-orange-500"> your need.</span>
                  </h3>

                  <p className="mt-5 max-w-2xl text-xs leading-6 text-white/30 sm:text-sm">
                    We believe renting should be easier than owning. That's why
                    RK-RENTAL is designed around discovery, transparency,
                    flexibility and a smooth rental experience.
                  </p>
                </div>

                {/* BIG CHECK */}

                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 text-4xl text-orange-500 shadow-[0_0_80px_rgba(249,115,22,0.12)] sm:h-36 sm:w-36 sm:text-5xl">
                  ✓
                </div>
              </div>
            </div>
          </div>

          {/* =======================================================
        FINAL MASSIVE CTA
    ======================================================= */}

          <div className="relative mt-24 overflow-hidden rounded-[3rem] bg-orange-500 px-7 py-16 text-center sm:px-12 sm:py-24">
            {/* Background typography */}

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
              <span className="whitespace-nowrap text-[10rem] font-black tracking-[-0.1em] text-white/[0.06] sm:text-[16rem] lg:text-[22rem]">
                RENT
              </span>
            </div>

            <div className="relative">
              <p className="text-[9px] font-black uppercase tracking-[0.35em] text-orange-100">
                Welcome to RK-RENTAL
              </p>

              <h3 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-[0.9] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
                Stop buying
                <br />
                everything you need.
              </h3>

              <p className="mx-auto mt-6 max-w-xl text-xs leading-6 text-orange-100 sm:text-sm">
                Discover a smarter way to access cars, bikes, homes, equipment,
                cameras, event essentials and more.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/services"
                  className="group flex items-center gap-4 rounded-full bg-white px-7 py-4 text-xs font-black text-gray-950 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                >
                  Start exploring
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <Link
                  to="/contact"
                  className="rounded-full border border-white/30 px-7 py-4 text-xs font-black text-white transition-all duration-300 hover:bg-white/10"
                >
                  Have a question?
                </Link>
              </div>
            </div>
          </div>

          {/* =======================================================
        BRAND FOOTER STRIP
    ======================================================= */}

          <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xl font-black tracking-[-0.04em]">
                RK<span className="text-orange-500">-</span>RENTAL
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/20">
                Access over ownership.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {[
                "About",
                "Services",
                "How it works",
                "Contact",
                "Privacy",
                "Terms",
              ].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase().replaceAll(" ", "-")}`}
                  className="text-[9px] font-bold text-white/25 transition-colors duration-300 hover:text-white"
                >
                  {item}
                </Link>
              ))}
            </div>

            <p className="text-[9px] text-white/20">
              © {new Date().getFullYear()} RK-RENTAL
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
