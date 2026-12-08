import React from "react";
import { Link } from "react-router-dom";

const HouseRental = () => {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[#070907] text-white">
        {/* BACKGROUND GRID */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="pointer-events-none absolute left-[-15%] top-[10%] h-[600px] w-[600px] rounded-full bg-orange-400/[0.08] blur-[140px]" />

        <div className="pointer-events-none absolute bottom-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-orange-500/[0.07] blur-[140px]" />

        <div className="relative mx-auto max-w-[1600px] px-6 py-8 sm:px-10 lg:px-14">
          {/* TOP NAV / LABEL */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
            <div className="flex items-center gap-4">
              <span className="text-xl font-black tracking-[-0.05em]">
                RK<span className="text-orange-400">.</span>
              </span>

              <span className="hidden h-4 w-px bg-white/10 sm:block" />

              <span className="hidden text-[9px] font-bold uppercase tracking-[0.3em] text-gray-600 sm:block">
                House Rental Collection
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-[8px] font-black uppercase tracking-[0.25em] text-gray-600 sm:block">
                01 / 06
              </span>

              <span className="flex h-9 w-9 items-center justify-center border border-white/10 text-xs text-orange-400">
                ↗
              </span>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div className="grid min-h-[calc(100vh-120px)] items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
            {/* LEFT */}
            <div className="relative z-10">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  Live Better · Rent Smarter
                </span>
              </div>

              <h1 className="max-w-4xl text-[4.5rem] font-black leading-[0.78] tracking-[-0.085em] sm:text-[6.5rem] lg:text-[7.5rem] xl:text-[8.5rem]">
                A place
                <span className="block text-gray-700">that feels</span>
                <span className="block text-orange-400">like yours.</span>
              </h1>

              <p className="mt-10 max-w-xl border-l border-orange-400/40 pl-5 text-sm leading-7 text-gray-500 sm:text-base">
                Discover thoughtfully selected houses, apartments, villas and
                premium stays with rental plans built around your lifestyle —
                from a single night to long-term living.
              </p>

              {/* CTA */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/home-details"
                  className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
                >
                  Explore Homes
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>
                <button className="px-5 py-4 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-white">
                  View Rental Plans →
                </button>
              </div>

              {/* STATS */}
              <div className="mt-14 grid max-w-xl grid-cols-3 border-y border-white/[0.08]">
                {[
                  ["500+", "Homes"],
                  ["20+", "Cities"],
                  ["1–365+", "Days"],
                ].map(([number, label], index) => (
                  <div
                    key={label}
                    className={`py-6 ${
                      index !== 2 ? "border-r border-white/[0.08]" : ""
                    }`}
                  >
                    <p className="text-2xl font-black tracking-[-0.05em] sm:text-3xl">
                      {number}
                    </p>

                    <p className="mt-2 text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative min-h-[620px] lg:min-h-[700px]">
              {/* IMAGE FRAME — NO ROUNDED CORNERS */}
              <div className="absolute inset-0 overflow-hidden border border-white/10 bg-[#111411]">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"
                  alt="Luxury modern house interior"
                  className="h-full w-full object-cover transition-transform duration-[2000ms] hover:scale-105"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#070907] via-transparent to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#070907]/80 via-transparent to-[#070907]/10" />
              </div>

              {/* FLOATING PROPERTY DATA */}
              <div className="absolute left-5 top-5 border border-white/15 bg-black/50 px-5 py-4 backdrop-blur-xl sm:left-8 sm:top-8">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Featured Residence
                </p>

                <p className="mt-2 text-sm font-black">Modern Urban Villa</p>
              </div>

              {/* LOCATION */}
              <div className="absolute right-5 top-5 flex items-center gap-2 border border-white/15 bg-black/50 px-4 py-3 backdrop-blur-xl sm:right-8 sm:top-8">
                <span className="h-1.5 w-1.5 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.2em]">
                  Prime Location
                </span>
              </div>

              {/* BOTTOM PROPERTY PANEL */}
              <div className="absolute bottom-5 left-5 right-5 border border-white/15 bg-[#080908]/80 p-5 backdrop-blur-2xl sm:bottom-8 sm:left-8 sm:right-8 sm:p-7">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                      2 BHK · Fully Furnished
                    </p>

                    <h2 className="mt-2 text-2xl font-black tracking-[-0.04em] sm:text-3xl">
                      Modern Living Space
                    </h2>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {["2 Bedrooms", "2 Bathrooms", "Parking", "Wi-Fi"].map(
                        (item) => (
                          <span
                            key={item}
                            className="border border-white/10 px-3 py-2 text-[8px] font-bold text-gray-400"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                      Starting From
                    </p>

                    <p className="mt-1 text-3xl font-black text-orange-400">
                      ₹1,499
                    </p>

                    <p className="text-[8px] text-gray-600">/ night</p>
                  </div>
                </div>
              </div>

              {/* SIDE NUMBER */}
              <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 rotate-90 lg:block">
                <span className="text-[8px] font-black uppercase tracking-[0.5em] text-gray-600">
                  RK RENTAL · HOMES
                </span>
              </div>
            </div>
          </div>

          {/* BOTTOM CATEGORY BAR */}
          <div className="grid border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["01", "Apartments", "Smart city living"],
              ["02", "Independent Homes", "Privacy & space"],
              ["03", "Villas", "Premium lifestyle"],
              ["04", "Studios", "Compact & efficient"],
              ["05", "Luxury Stays", "Elevated living"],
            ].map(([number, title, description], index) => (
              <div
                key={title}
                className={`group cursor-pointer px-5 py-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                  index !== 4 ? "lg:border-r border-white/[0.08]" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                    {number}
                  </span>

                  <span className="text-gray-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gray-950">
                    ↗
                  </span>
                </div>

                <h3 className="mt-7 text-sm font-black uppercase tracking-tight">
                  {title}
                </h3>

                <p className="mt-2 text-[9px] text-gray-600 group-hover:text-gray-800/60">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#070907] px-5 py-24 text-white sm:px-8 lg:px-14">
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] bg-orange-400/[0.06] blur-[130px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* HEADER */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  02 / Explore The Collection
                </span>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.82] tracking-[-0.07em] sm:text-7xl lg:text-[7rem]">
                Find the
                <span className="block text-gray-700">right space</span>
                <span className="text-orange-400">for your life.</span>
              </h2>
            </div>

            <div className="max-w-sm lg:pb-2">
              <p className="text-sm leading-7 text-gray-500">
                Every lifestyle deserves a different kind of home. Explore our
                collection by property type, space, comfort and rental duration.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-2xl font-black">05</span>

                <span className="h-px w-12 bg-white/10" />

                <span className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Property Collections
                </span>
              </div>
            </div>
          </div>

          {/* FEATURED COLLECTION */}
          <div className="mt-10 grid min-h-[620px] lg:grid-cols-[1.2fr_0.8fr]">
            {/* LARGE FEATURE */}
            <div className="group relative min-h-[500px] overflow-hidden border border-white/10 bg-[#111411] lg:min-h-[620px]">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90"
                alt="Luxury modern house"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute left-7 top-7 border border-white/15 bg-black/40 px-5 py-4 backdrop-blur-xl">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  01 / Signature Collection
                </p>

                <p className="mt-2 text-sm font-black">Premium Homes</p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
                <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                  <div className="max-w-xl">
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Designed For Elevated Living
                    </p>

                    <h3 className="mt-3 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
                      Luxury Residences
                    </h3>

                    <p className="mt-4 max-w-lg text-xs leading-6 text-gray-300">
                      Spacious interiors, premium amenities and prime locations
                      for people who want more from their stay.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <p className="text-[8px] uppercase tracking-[0.2em] text-gray-500">
                      Starting From
                    </p>

                    <p className="mt-1 text-3xl font-black text-orange-400">
                      ₹4,999
                    </p>

                    <p className="text-[8px] text-gray-500">/ night</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT STACK */}
            <div className="grid grid-rows-2">
              {/* APARTMENTS */}
              <div className="group relative overflow-hidden border-b border-white/10 bg-[#111411]">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=90"
                  alt="Modern apartment interior"
                  className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#070907] via-black/30 to-transparent" />

                <div className="relative flex h-full flex-col justify-between p-7 sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="text-[8px] font-black text-gray-500">
                      02
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center border border-white/20 text-sm text-orange-400 transition-all duration-300 group-hover:rotate-45">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      City Living
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Apartments</h3>

                    <div className="mt-4 flex items-center gap-5">
                      <span className="text-xs font-black">₹999+</span>

                      <span className="text-[8px] uppercase tracking-wider text-gray-500">
                        / night
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* VILLAS */}
              <div className="group relative overflow-hidden bg-[#111411]">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=90"
                  alt="Modern villa"
                  className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#070907] via-black/30 to-transparent" />

                <div className="relative flex h-full flex-col justify-between p-7 sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="text-[8px] font-black text-gray-500">
                      03
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center border border-white/20 text-sm text-orange-400 transition-all duration-300 group-hover:rotate-45">
                      ↗
                    </span>
                  </div>

                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Space To Breathe
                    </p>

                    <h3 className="mt-2 text-3xl font-black">Private Villas</h3>

                    <div className="mt-4 flex items-center gap-5">
                      <span className="text-xs font-black">₹2,999+</span>

                      <span className="text-[8px] uppercase tracking-wider text-gray-500">
                        / night
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CATEGORY GRID */}
          <div className="mt-5 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                number: "01",
                title: "Apartments",
                subtitle: "Smart City Living",
                price: "₹999+",
                details: "1–365+ days",
              },
              {
                number: "02",
                title: "Independent Homes",
                subtitle: "Privacy & Freedom",
                price: "₹1,499+",
                details: "1–365+ days",
              },
              {
                number: "03",
                title: "Villas",
                subtitle: "Premium Getaways",
                price: "₹2,999+",
                details: "1–90+ days",
              },
              {
                number: "04",
                title: "Studio",
                subtitle: "Compact Living",
                price: "₹799+",
                details: "1–365+ days",
              },
              {
                number: "05",
                title: "Luxury",
                subtitle: "Exceptional Stays",
                price: "₹4,999+",
                details: "1–30+ days",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="group bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                    {item.number}
                  </span>

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                <div className="mt-10">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400 group-hover:text-gray-950/60">
                    {item.subtitle}
                  </p>

                  <h4 className="mt-2 text-xl font-black">{item.title}</h4>
                </div>

                <div className="mt-8 border-t border-white/[0.07] pt-5 group-hover:border-gray-950/10">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[8px] uppercase tracking-wider text-gray-600 group-hover:text-gray-800/60">
                        From
                      </p>

                      <p className="mt-1 text-lg font-black">{item.price}</p>
                    </div>

                    <span className="text-[8px] font-bold text-gray-600 group-hover:text-gray-800/60">
                      {item.details}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RENTAL DURATION */}
          <div className="mt-16 grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
            {/* LEFT */}
            <div className="relative overflow-hidden bg-orange-400 p-8 text-gray-950 sm:p-10 lg:p-12">
              <div className="absolute -right-24 -top-24 h-80 w-80 bg-white/25 blur-[90px]" />

              <div className="relative">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                  Flexible Stays
                </p>

                <h3 className="mt-8 text-5xl font-black leading-[0.85] tracking-[-0.06em] sm:text-6xl">
                  Stay for
                  <span className="block text-gray-800/40">as long</span>
                  as you need.
                </h3>

                <p className="mt-8 max-w-sm text-sm leading-7 text-gray-800/70">
                  Whether you need a home for one night or a place to settle for
                  months, choose a rental period that works for you.
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="border border-white/10 bg-[#101310] p-8 sm:p-10">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["01", "Short Stay", "1–3 Days", "Perfect for quick trips"],
                  ["02", "Weekend", "2–7 Days", "Great for getaways"],
                  [
                    "03",
                    "Weekly",
                    "7–30 Days",
                    "Better value for longer stays",
                  ],
                  [
                    "04",
                    "Monthly",
                    "30–365+ Days",
                    "Designed for long-term living",
                  ],
                ].map(([number, title, duration, text]) => (
                  <div
                    key={number}
                    className="group border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-400/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-gray-700">
                        {number}
                      </span>

                      <span className="text-orange-400 transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>

                    <h4 className="mt-8 text-lg font-black">{title}</h4>

                    <p className="mt-2 text-sm font-black text-orange-400">
                      {duration}
                    </p>

                    <p className="mt-3 text-[9px] leading-5 text-gray-600">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#060806] px-5 py-24 text-white sm:px-8 lg:px-14">
        {/* BACKGROUND GRID */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="pointer-events-none absolute right-[-10%] top-[15%] h-[550px] w-[550px] bg-orange-400/[0.06] blur-[140px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* SECTION HEADER */}
          <div className="grid gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-[1fr_0.45fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  03 / Find Your Perfect Home
                </span>
              </div>

              <h2 className="max-w-6xl text-5xl font-black leading-[0.8] tracking-[-0.075em] sm:text-7xl lg:text-[7.5rem]">
                More than
                <span className="block text-gray-700">four walls.</span>
                <span className="text-orange-400">Your lifestyle.</span>
              </h2>
            </div>

            <div>
              <p className="max-w-md text-sm leading-7 text-gray-500">
                A carefully designed rental collection for every kind of
                lifestyle — from compact studios and city apartments to spacious
                family homes and premium villas.
              </p>

              <div className="mt-7 flex items-center gap-4">
                <span className="text-3xl font-black">100%</span>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                    Lifestyle First
                  </p>

                  <p className="mt-1 text-[9px] text-gray-600">
                    Space · Comfort · Location · Value
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* MAIN PROPERTY EXPERIENCE */}
          <div className="mt-12 grid gap-1 lg:grid-cols-[0.58fr_1.42fr]">
            {/* LEFT FILTER / INFO */}
            <div className="bg-[#101310] p-8 sm:p-10 lg:p-12">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                What Are You Looking For?
              </p>

              <h3 className="mt-7 text-4xl font-black leading-[0.9] tracking-[-0.05em]">
                Choose a space
                <span className="block text-gray-700">that matches</span>
                <span className="text-orange-400">your rhythm.</span>
              </h3>

              <div className="mt-12 space-y-2">
                {[
                  ["01", "For Individuals", "Studio · 1 BHK"],
                  ["02", "For Couples", "1–2 BHK"],
                  ["03", "For Families", "2–4 BHK"],
                  ["04", "For Groups", "Villas · Large Homes"],
                ].map(([number, title, details], index) => (
                  <div
                    key={number}
                    className={`group flex cursor-pointer items-center gap-4 border p-4 transition-all duration-500 ${
                      index === 0
                        ? "border-orange-400/30 bg-orange-400 text-gray-950"
                        : "border-white/[0.06] hover:border-orange-400/30 hover:bg-white/[0.03]"
                    }`}
                  >
                    <span className="text-[8px] font-black opacity-50">
                      {number}
                    </span>

                    <div className="flex-1">
                      <p className="text-xs font-black">{title}</p>

                      <p className="mt-1 text-[8px] opacity-50">{details}</p>
                    </div>

                    <span className="text-sm">→</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-white/[0.08] pt-7">
                <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Rental Duration
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Daily", "Weekly", "Monthly", "Long Term"].map((item) => (
                    <span
                      key={item}
                      className="border border-white/10 px-3 py-2 text-[8px] font-bold text-gray-500"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* PROPERTY SHOWCASE */}
            <div className="grid min-h-[650px] gap-1 sm:grid-cols-2">
              {/* CARD 1 */}
              <div className="group relative min-h-[320px] overflow-hidden bg-[#111411] sm:min-h-0">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=90"
                  alt="Premium apartment interior"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute left-6 right-6 top-6 flex justify-between">
                  <span className="border border-white/20 bg-black/30 px-3 py-2 text-[8px] font-black uppercase tracking-wider backdrop-blur-xl">
                    01 / Apartment
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/30 text-orange-400 backdrop-blur-xl transition-transform duration-300 group-hover:rotate-45">
                    ↗
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                    City Collection
                  </p>

                  <h3 className="mt-2 text-2xl font-black">Modern Apartment</h3>

                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-[9px] text-gray-300">
                      2 BHK · Furnished
                    </span>

                    <span className="text-sm font-black">
                      ₹1,499
                      <span className="text-[8px] text-gray-500">/day</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* CARD 2 */}
              <div className="group relative min-h-[320px] overflow-hidden bg-[#111411] sm:min-h-0">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=90"
                  alt="Luxury villa exterior"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute left-6 right-6 top-6 flex justify-between">
                  <span className="border border-white/20 bg-black/30 px-3 py-2 text-[8px] font-black uppercase tracking-wider backdrop-blur-xl">
                    02 / Villa
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/30 text-orange-400 backdrop-blur-xl transition-transform duration-300 group-hover:rotate-45">
                    ↗
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                    Escape Collection
                  </p>

                  <h3 className="mt-2 text-2xl font-black">Private Villa</h3>

                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-[9px] text-gray-300">
                      3 BHK · Pool · Parking
                    </span>

                    <span className="text-sm font-black">
                      ₹3,499
                      <span className="text-[8px] text-gray-500">/day</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* CARD 3 */}
              <div className="group relative min-h-[320px] overflow-hidden bg-[#111411] sm:min-h-0">
                <img
                  src="https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1200&q=90"
                  alt="Minimal studio apartment"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute left-6 right-6 top-6 flex justify-between">
                  <span className="border border-white/20 bg-black/30 px-3 py-2 text-[8px] font-black uppercase tracking-wider backdrop-blur-xl">
                    03 / Studio
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/30 text-orange-400 backdrop-blur-xl transition-transform duration-300 group-hover:rotate-45">
                    ↗
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                    Smart Living
                  </p>

                  <h3 className="mt-2 text-2xl font-black">Urban Studio</h3>

                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-[9px] text-gray-300">
                      Studio · Furnished
                    </span>

                    <span className="text-sm font-black">
                      ₹799<span className="text-[8px] text-gray-500">/day</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* CARD 4 */}
              <div className="group relative min-h-[320px] overflow-hidden bg-[#111411] sm:min-h-0">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=90"
                  alt="Luxury living room"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute left-6 right-6 top-6 flex justify-between">
                  <span className="border border-white/20 bg-black/30 px-3 py-2 text-[8px] font-black uppercase tracking-wider backdrop-blur-xl">
                    04 / Luxury
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/30 text-orange-400 backdrop-blur-xl transition-transform duration-300 group-hover:rotate-45">
                    ↗
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                    Signature Collection
                  </p>

                  <h3 className="mt-2 text-2xl font-black">Luxury Residence</h3>

                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-[9px] text-gray-300">
                      4 BHK · Premium
                    </span>

                    <span className="text-sm font-black">
                      ₹4,999
                      <span className="text-[8px] text-gray-500">/day</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AMENITIES */}
          <div className="mt-5 border border-white/10 bg-[#101310] p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Every Stay, Better
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                  Comfort comes standard.
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                Property features vary by listing. Always check the individual
                property details before confirming your booking.
              </p>
            </div>

            <div className="mt-10 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Fully Furnished", "Move in without the hassle."],
                ["02", "Wi-Fi Ready", "Stay connected wherever you are."],
                ["03", "Parking", "Convenient vehicle space."],
                ["04", "Prime Locations", "Close to what matters."],
                ["05", "Kitchen", "Cook and live comfortably."],
                ["06", "Housekeeping", "Selected properties offer service."],
                ["07", "Security", "Comfort with peace of mind."],
                ["08", "Flexible Plans", "Short and long stays."],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="group bg-[#101310] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      {number}
                    </span>

                    <span className="text-gray-700 group-hover:text-gray-950">
                      +
                    </span>
                  </div>

                  <h4 className="mt-8 text-sm font-black">{title}</h4>

                  <p className="mt-2 text-[9px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM INFORMATION STRIP */}
          <div className="mt-5 grid border border-white/10 bg-[#101310] sm:grid-cols-3">
            {[
              ["01", "Price Range", "₹799 – ₹4,999+ / day"],
              ["02", "Rental Duration", "1 – 365+ days"],
              ["03", "Property Options", "Studio to Luxury Villa"],
            ].map(([number, title, value], index) => (
              <div
                key={number}
                className={`p-7 sm:p-8 ${
                  index !== 2
                    ? "border-b border-white/10 sm:border-b-0 sm:border-r"
                    : ""
                }`}
              >
                <span className="text-[8px] font-black text-gray-700">
                  {number}
                </span>

                <p className="mt-6 text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                  {title}
                </p>

                <p className="mt-2 text-lg font-black text-orange-400">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#060806] px-5 py-24 text-white sm:px-8 lg:px-14">
        {/* AMBIENT LIGHT */}
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] bg-orange-400/[0.055] blur-[150px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] bg-orange-400/[0.04] blur-[150px]" />

        {/* GRID */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* HEADER */}
          <div className="grid gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-[1fr_0.45fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  04 / Why RK Rental
                </span>
              </div>

              <h2 className="max-w-6xl text-5xl font-black leading-[0.8] tracking-[-0.075em] sm:text-7xl lg:text-[7.5rem]">
                Renting made
                <span className="block text-gray-700">remarkably</span>
                <span className="text-orange-400">simple.</span>
              </h2>
            </div>

            <div>
              <p className="max-w-md text-sm leading-7 text-gray-500">
                Finding a home should feel exciting, not complicated. RK Rental
                brings discovery, transparent pricing, flexible durations and a
                smoother rental experience into one modern platform.
              </p>

              <div className="mt-7 flex items-center gap-3">
                <span className="text-3xl font-black">01</span>

                <span className="h-px w-12 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Simple From Search To Stay
                </span>
              </div>
            </div>
          </div>

          {/* MAIN EXPERIENCE */}
          <div className="mt-12 grid gap-1 lg:grid-cols-[1.15fr_0.85fr]">
            {/* LEFT — IMAGE */}
            <div className="group relative min-h-[680px] overflow-hidden bg-[#111411]">
              <img
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=90"
                alt="Premium modern rental home"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#060806] via-black/10 to-black/20" />

              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 lg:p-12">
                <div className="max-w-2xl">
                  <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                    The RK Rental Promise
                  </p>

                  <h3 className="mt-4 text-4xl font-black leading-[0.9] tracking-[-0.05em] sm:text-5xl">
                    Everything you need.
                    <span className="block text-gray-400">
                      Nothing you don't.
                    </span>
                  </h3>

                  <p className="mt-6 max-w-lg text-xs leading-6 text-gray-300">
                    From discovering the right property to understanding its
                    price, amenities and rental duration — every important
                    detail is designed to be easy to understand.
                  </p>
                </div>

                {/* TRUST NUMBERS */}
                <div className="mt-10 grid grid-cols-3 border-t border-white/20 pt-6">
                  {[
                    ["500+", "Listings"],
                    ["20+", "Cities"],
                    ["4.9/5", "Experience"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-2xl font-black sm:text-3xl">{value}</p>

                      <p className="mt-2 text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — FEATURES */}
            <div className="bg-[#101310]">
              <div className="grid h-full sm:grid-cols-2 lg:grid-cols-1">
                {/* FEATURE 01 */}
                <div className="group relative border-b border-white/[0.08] p-8 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9 lg:p-10">
                  <div className="flex items-start justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      01
                    </span>

                    <span className="text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <div className="mt-12">
                    <div className="flex h-12 w-12 items-center justify-center border border-orange-400/20 text-xl text-orange-400 group-hover:border-gray-950/20 group-hover:text-gray-950">
                      ◇
                    </div>

                    <h3 className="mt-7 text-2xl font-black tracking-[-0.04em]">
                      Transparent Pricing
                    </h3>

                    <p className="mt-3 max-w-xl text-[10px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                      See the rental price clearly before making your decision.
                      No confusing price presentation.
                    </p>
                  </div>
                </div>

                {/* FEATURE 02 */}
                <div className="group relative border-b border-white/[0.08] p-8 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9 lg:p-10">
                  <div className="flex items-start justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      02
                    </span>

                    <span className="text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <div className="mt-12">
                    <div className="flex h-12 w-12 items-center justify-center border border-orange-400/20 text-xl text-orange-400 group-hover:border-gray-950/20 group-hover:text-gray-950">
                      ◷
                    </div>

                    <h3 className="mt-7 text-2xl font-black tracking-[-0.04em]">
                      Flexible Duration
                    </h3>

                    <p className="mt-3 max-w-xl text-[10px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                      Choose a rental duration that fits your plans — from short
                      stays to long-term living.
                    </p>
                  </div>
                </div>

                {/* FEATURE 03 */}
                <div className="group relative border-b border-white/[0.08] p-8 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9 lg:p-10">
                  <div className="flex items-start justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      03
                    </span>

                    <span className="text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <div className="mt-12">
                    <div className="flex h-12 w-12 items-center justify-center border border-orange-400/20 text-xl text-orange-400 group-hover:border-gray-950/20 group-hover:text-gray-950">
                      ⌖
                    </div>

                    <h3 className="mt-7 text-2xl font-black tracking-[-0.04em]">
                      Prime Locations
                    </h3>

                    <p className="mt-3 max-w-xl text-[10px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                      Explore properties close to workplaces, transport,
                      entertainment and the places that matter to you.
                    </p>
                  </div>
                </div>

                {/* FEATURE 04 */}
                <div className="group relative p-8 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9 lg:p-10">
                  <div className="flex items-start justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      04
                    </span>

                    <span className="text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <div className="mt-12">
                    <div className="flex h-12 w-12 items-center justify-center border border-orange-400/20 text-xl text-orange-400 group-hover:border-gray-950/20 group-hover:text-gray-950">
                      ✦
                    </div>

                    <h3 className="mt-7 text-2xl font-black tracking-[-0.04em]">
                      Better Selection
                    </h3>

                    <p className="mt-3 max-w-xl text-[10px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                      Apartments, independent houses, studios, villas and
                      premium residences — all in one place.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* HOW IT WORKS */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  The Process
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                  From search to doorstep.
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                Four simple steps designed to remove the friction from finding
                your next rental home.
              </p>
            </div>

            <div className="mt-5 grid border border-white/10 lg:grid-cols-4">
              {[
                {
                  no: "01",
                  title: "Discover",
                  text: "Browse homes based on location, property type and lifestyle.",
                },
                {
                  no: "02",
                  title: "Compare",
                  text: "Check pricing, amenities, size, location and rental duration.",
                },
                {
                  no: "03",
                  title: "Choose",
                  text: "Select the property that fits your needs and budget.",
                },
                {
                  no: "04",
                  title: "Move In",
                  text: "Complete your rental process and get ready to settle in.",
                },
              ].map((item, index) => (
                <div
                  key={item.no}
                  className={`group relative overflow-hidden p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9 ${
                    index !== 3 ? "border-b lg:border-b-0 lg:border-r" : ""
                  } border-white/10`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      {item.no}
                    </span>

                    <span className="h-2 w-2 bg-orange-400 group-hover:bg-gray-950" />
                  </div>

                  <h4 className="mt-14 text-2xl font-black">{item.title}</h4>

                  <p className="mt-4 text-[10px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {item.text}
                  </p>

                  <div className="mt-10 text-[8px] font-black uppercase tracking-[0.25em] text-gray-700 group-hover:text-gray-950/50">
                    Step {item.no}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL VALUE STRIP */}
          <div className="mt-5 grid overflow-hidden border border-white/10 lg:grid-cols-[1fr_auto]">
            <div className="bg-[#101310] p-8 sm:p-10">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                Built Around You
              </p>

              <h3 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-[-0.05em] sm:text-4xl">
                Less searching.
                <span className="text-gray-600"> More living.</span>
              </h3>
            </div>

            <Link
              to="/home-details"
              className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
            >
              Explore Homes
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#050705] px-5 py-24 text-white sm:px-8 lg:px-14">
        {/* AMBIENT BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />

        <div className="pointer-events-none absolute left-[-15%] top-[20%] h-[550px] w-[550px] bg-orange-400/[0.05] blur-[150px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* HEADER */}
          <div className="grid gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-[1fr_0.5fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  05 / Living Experience
                </span>
              </div>

              <h2 className="max-w-6xl text-5xl font-black leading-[0.8] tracking-[-0.075em] sm:text-7xl lg:text-[7.5rem]">
                A rental
                <span className="block text-gray-700">should feel</span>
                <span className="text-orange-400">effortless.</span>
              </h2>
            </div>

            <div>
              <p className="max-w-md text-sm leading-7 text-gray-500">
                Your home is more than an address. It is where you work, rest,
                create memories and build your everyday life. RK Rental is
                designed around that experience.
              </p>

              <div className="mt-7 flex items-center gap-4">
                <span className="text-3xl font-black">360°</span>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                    Complete Rental Experience
                  </p>

                  <p className="mt-1 text-[9px] text-gray-600">
                    Search · Compare · Choose · Stay
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* EXPERIENCE SHOWCASE */}
          <div className="mt-12 grid gap-1 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT CONTENT */}
            <div className="flex flex-col justify-between bg-[#101310] p-8 sm:p-10 lg:p-12">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                  Built For Modern Renters
                </p>

                <h3 className="mt-8 max-w-lg text-4xl font-black leading-[0.9] tracking-[-0.06em] sm:text-5xl">
                  Everything around
                  <span className="block text-gray-700">your home,</span>
                  <span className="text-orange-400">
                    thoughtfully considered.
                  </span>
                </h3>

                <p className="mt-8 max-w-lg text-xs leading-7 text-gray-500">
                  Whether you are moving into a new city, planning a short stay,
                  looking for a family home or searching for a premium
                  residence, explore options that fit the way you actually live.
                </p>
              </div>

              {/* EXPERIENCE SCORE */}
              <div className="mt-16 border-t border-white/[0.08] pt-8">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-5xl font-black tracking-[-0.06em] text-orange-400">
                      4.9
                    </p>

                    <p className="mt-2 text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                      Rental Experience Score
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="flex gap-1 text-orange-400">★ ★ ★ ★ ★</div>

                    <p className="mt-2 text-[8px] text-gray-600">
                      Designed around trust
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="group relative min-h-[620px] overflow-hidden bg-[#111411]">
              <img
                src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1800&q=90"
                alt="Elegant modern rental home interior"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              <div className="absolute left-7 top-7 border border-white/15 bg-black/40 px-5 py-4 backdrop-blur-xl">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  The Home Standard
                </p>

                <p className="mt-2 text-sm font-black">Comfort Meets Design</p>
              </div>

              {/* IMAGE DETAILS */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["01", "Furnished", "Move-in ready"],
                    ["02", "Connected", "Wi-Fi options"],
                    ["03", "Convenient", "Prime locations"],
                    ["04", "Flexible", "Short to long stay"],
                  ].map(([number, title, text]) => (
                    <div
                      key={number}
                      className="border border-white/15 bg-black/40 p-5 backdrop-blur-xl transition-all duration-500 hover:border-orange-400/40 hover:bg-black/60"
                    >
                      <span className="text-[8px] font-black text-gray-500">
                        {number}
                      </span>

                      <h4 className="mt-7 text-sm font-black">{title}</h4>

                      <p className="mt-2 text-[8px] text-gray-500">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RENTAL JOURNEY */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Your Rental Journey
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                  One platform. Every step.
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                A cleaner journey from discovering a property to settling into a
                space that feels right for you.
              </p>
            </div>

            <div className="mt-5 grid border border-white/10 lg:grid-cols-5">
              {[
                {
                  no: "01",
                  title: "Discover",
                  text: "Explore homes by city, property type and lifestyle.",
                },
                {
                  no: "02",
                  title: "Inspect",
                  text: "Understand rooms, amenities, pricing and property details.",
                },
                {
                  no: "03",
                  title: "Compare",
                  text: "Evaluate different homes and rental durations.",
                },
                {
                  no: "04",
                  title: "Select",
                  text: "Choose the home that fits your needs and budget.",
                },
                {
                  no: "05",
                  title: "Stay",
                  text: "Enjoy your rental with a smoother experience.",
                },
              ].map((item, index) => (
                <div
                  key={item.no}
                  className={`group relative overflow-hidden bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-8 ${
                    index !== 4 ? "border-b lg:border-b-0 lg:border-r" : ""
                  } border-white/10`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      {item.no}
                    </span>

                    <span className="h-2 w-2 bg-orange-400 group-hover:bg-gray-950" />
                  </div>

                  <h4 className="mt-14 text-xl font-black">{item.title}</h4>

                  <p className="mt-4 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {item.text}
                  </p>

                  <div className="mt-10 text-[8px] font-black uppercase tracking-[0.25em] text-gray-700 group-hover:text-gray-950/50">
                    Step {item.no}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LIFESTYLE FEATURES */}
          <div className="mt-16 grid gap-1 lg:grid-cols-[1.1fr_0.9fr]">
            {/* FEATURES */}
            <div className="border border-white/10 bg-[#101310] p-8 sm:p-10 lg:p-12">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Lifestyle Details
                  </p>

                  <h3 className="mt-3 text-3xl font-black tracking-[-0.05em]">
                    What matters,
                    <span className="text-gray-600"> included.</span>
                  </h3>
                </div>

                <span className="hidden text-3xl font-black text-gray-800 sm:block">
                  08
                </span>
              </div>

              <div className="mt-10 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
                {[
                  ["01", "Space", "Studios to spacious multi-bedroom homes"],
                  ["02", "Furniture", "Furnished options for easier move-in"],
                  ["03", "Connectivity", "Wi-Fi and connected-living options"],
                  ["04", "Parking", "Selected properties with parking"],
                  ["05", "Kitchen", "Functional spaces for everyday living"],
                  ["06", "Location", "Homes near key city destinations"],
                  ["07", "Security", "Property-specific safety features"],
                  ["08", "Duration", "Daily, weekly and long-term options"],
                ].map(([number, title, text]) => (
                  <div
                    key={number}
                    className="group bg-[#101310] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                        {number}
                      </span>

                      <span className="text-orange-400 group-hover:text-gray-950">
                        +
                      </span>
                    </div>

                    <h4 className="mt-7 text-sm font-black">{title}</h4>

                    <p className="mt-2 text-[9px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* QUOTE / CTA */}
            <div className="relative overflow-hidden bg-orange-400 p-8 text-gray-950 sm:p-10 lg:p-12">
              <div className="absolute -right-20 -top-20 h-72 w-72 bg-white/30 blur-[90px]" />

              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                    The RK Philosophy
                  </p>

                  <div className="mt-10 text-6xl font-black leading-[0.8] tracking-[-0.07em] sm:text-7xl">
                    Don't just
                    <span className="block text-gray-800/35">rent a</span>
                    house.
                    <span className="block">Rent a life.</span>
                  </div>
                </div>

                <div className="mt-16">
                  <p className="max-w-md text-sm leading-7 text-gray-800/70">
                    Your next home should match your plans, your pace and your
                    personality. That's the experience we're building at RK
                    Rental.
                  </p>

                  <Link
                    to="/home-details"
                    className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
                  >
                    Explore Homes
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM TRUST BAR */}
          <div className="mt-5 grid border border-white/10 bg-[#101310] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["500+", "Homes & Stays"],
              ["20+", "Cities"],
              ["1–365+", "Rental Duration"],
              ["24/7", "Digital Access"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`p-7 sm:p-8 ${
                  index !== 3
                    ? "border-b lg:border-b-0 lg:border-r border-white/10"
                    : ""
                }`}
              >
                <p className="text-3xl font-black tracking-[-0.05em] text-orange-400">
                  {value}
                </p>

                <p className="mt-2 text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#050705] px-5 py-24 text-white sm:px-8 lg:px-14">
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-40 h-[600px] w-[600px] bg-orange-400/[0.06] blur-[160px]" />
        <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] bg-orange-400/[0.04] blur-[140px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* HEADER */}
          <div className="grid gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-[1fr_0.48fr] lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  06 / Your Next Address
                </span>
              </div>

              <h2 className="max-w-6xl text-5xl font-black leading-[0.8] tracking-[-0.075em] sm:text-7xl lg:text-[7.5rem]">
                Find a place
                <span className="block text-gray-700">that feels</span>
                <span className="text-orange-400">like yours.</span>
              </h2>
            </div>

            <div>
              <p className="max-w-md text-sm leading-7 text-gray-500">
                Your search ends where your lifestyle begins. Discover
                thoughtfully selected rental homes with the space, comfort,
                location and flexibility you actually need.
              </p>

              <div className="mt-7 flex items-center gap-4">
                <span className="text-3xl font-black">06</span>

                <span className="h-px w-12 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Final Chapter
                </span>
              </div>
            </div>
          </div>

          {/* HERO PROPERTY */}
          <div className="mt-12 grid min-h-[720px] lg:grid-cols-[1.25fr_0.75fr]">
            {/* IMAGE */}
            <div className="group relative min-h-[520px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=90"
                alt="Luxury modern rental home"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#050705] via-black/10 to-black/20" />

              {/* TOP TAG */}
              <div className="absolute left-7 top-7 flex items-center gap-3 border border-white/15 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <span className="h-2 w-2 animate-pulse bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.3em]">
                  Featured Residence
                </span>
              </div>

              {/* IMAGE CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Signature Collection
                    </p>

                    <h3 className="mt-4 text-4xl font-black leading-none tracking-[-0.05em] sm:text-6xl">
                      The Urban
                      <span className="text-gray-400"> Residence.</span>
                    </h3>

                    <p className="mt-5 max-w-lg text-xs leading-6 text-gray-300">
                      A premium modern home designed for people who want
                      exceptional interiors, convenient access and a rental
                      experience without unnecessary complexity.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-500">
                      Starting From
                    </p>

                    <p className="mt-2 text-4xl font-black text-orange-400">
                      ₹2,499
                      <span className="text-xs text-gray-500">/day</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PROPERTY DETAILS */}
            <div className="bg-[#101310]">
              <div className="flex h-full flex-col">
                {/* TITLE */}
                <div className="border-b border-white/[0.08] p-8 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Property Details
                    </span>

                    <span className="text-[8px] font-black text-gray-700">
                      RK / 026
                    </span>
                  </div>

                  <h3 className="mt-8 text-3xl font-black tracking-[-0.05em]">
                    Everything
                    <span className="text-gray-600"> you need.</span>
                  </h3>
                </div>

                {/* DETAILS */}
                <div className="grid flex-1 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    ["01", "Property Type", "Premium Apartment"],
                    ["02", "Configuration", "2 BHK · 2 Bath"],
                    ["03", "Furnishing", "Fully Furnished"],
                    ["04", "Rental Duration", "1 Day — 365+ Days"],
                    ["05", "Ideal For", "Couples · Families · Professionals"],
                    ["06", "Parking", "Available"],
                  ].map(([number, title, value]) => (
                    <div
                      key={number}
                      className="group border-b border-white/[0.07] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-7"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                          {number}
                        </span>

                        <span className="text-orange-400 group-hover:text-gray-950">
                          ↗
                        </span>
                      </div>

                      <p className="mt-6 text-[8px] font-black uppercase tracking-[0.22em] text-gray-600 group-hover:text-gray-800/60">
                        {title}
                      </p>

                      <p className="mt-2 text-sm font-black">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FINAL EXPERIENCE GRID */}
          <div className="mt-1 grid border border-white/[0.08] lg:grid-cols-[0.7fr_1.3fr]">
            {/* LEFT */}
            <div className="bg-orange-400 p-8 text-gray-950 sm:p-10 lg:p-12">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                Why This Works
              </p>

              <h3 className="mt-8 text-5xl font-black leading-[0.85] tracking-[-0.07em] sm:text-6xl">
                Your space.
                <span className="block text-gray-800/30">Your rules.</span>
                Your stay.
              </h3>

              <p className="mt-8 max-w-md text-xs leading-7 text-gray-800/70">
                Whether you need a home for one night, one month or much longer,
                choose a rental plan that works around your life instead of
                forcing your life around it.
              </p>

              <button className="group mt-10 flex w-full items-center justify-between bg-gray-950 px-6 py-5 text-[9px] font-black uppercase tracking-[0.22em] text-orange-400 transition-all duration-500 hover:bg-gray-900">
                Explore All Homes
                <span className="flex h-9 w-9 items-center justify-center bg-orange-400 text-lg text-gray-950 transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </button>
            </div>

            {/* RIGHT */}
            <div className="bg-[#101310]">
              <div className="grid sm:grid-cols-2">
                {[
                  {
                    no: "01",
                    title: "Choose Your Location",
                    text: "Find homes in the city and neighbourhood that fits your daily life.",
                  },
                  {
                    no: "02",
                    title: "Select Your Space",
                    text: "Pick from studios, apartments, independent homes and premium villas.",
                  },
                  {
                    no: "03",
                    title: "Set Your Duration",
                    text: "Stay for a day, a week, a month or build a longer rental plan.",
                  },
                  {
                    no: "04",
                    title: "Know The Cost",
                    text: "Review the rental price, configuration, amenities and key details.",
                  },
                  {
                    no: "05",
                    title: "Make It Yours",
                    text: "Choose the home that matches your lifestyle, needs and budget.",
                  },
                  {
                    no: "06",
                    title: "Start Living",
                    text: "Move into a space designed to make everyday living more comfortable.",
                  },
                ].map((item, index) => (
                  <div
                    key={item.no}
                    className={`group relative min-h-[230px] overflow-hidden border-white/[0.08] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-8 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    } ${index < 4 ? "border-b" : ""}`}
                  >
                    {/* NUMBER */}
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                        {item.no}
                      </span>

                      <span className="text-lg text-orange-400 transition-transform duration-500 group-hover:translate-x-2 group-hover:text-gray-950">
                        ↗
                      </span>
                    </div>

                    <h4 className="mt-12 max-w-xs text-xl font-black leading-tight">
                      {item.title}
                    </h4>

                    <p className="mt-4 max-w-sm text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                      {item.text}
                    </p>

                    <div className="absolute bottom-5 left-7 h-px w-0 bg-orange-400 transition-all duration-700 group-hover:w-20 group-hover:bg-gray-950 sm:left-8" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TRUST / STATS */}
          <div className="mt-16">
            <div className="mb-5 flex items-center gap-4">
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                The RK Rental Standard
              </span>

              <span className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <div className="grid border border-white/[0.08] bg-[#101310] sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "500+",
                  "Rental Options",
                  "Different spaces for different lifestyles.",
                ],
                [
                  "20+",
                  "Locations",
                  "Discover homes across growing destinations.",
                ],
                ["1–365+", "Flexible Days", "Short stays or long-term living."],
                [
                  "24/7",
                  "Digital Access",
                  "Your rental journey stays accessible.",
                ],
              ].map(([value, title, text], index) => (
                <div
                  key={title}
                  className={`group p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9 ${
                    index !== 3
                      ? "border-b lg:border-b-0 lg:border-r border-white/[0.08]"
                      : ""
                  }`}
                >
                  <p className="text-4xl font-black tracking-[-0.06em] text-orange-400 group-hover:text-gray-950">
                    {value}
                  </p>

                  <p className="mt-6 text-[9px] font-black uppercase tracking-[0.25em]">
                    {title}
                  </p>

                  <p className="mt-3 text-[9px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="relative mt-1 overflow-hidden border border-white/[0.08] bg-[#101310]">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400/[0.08] via-transparent to-transparent" />

            <div className="relative flex flex-col justify-between gap-10 p-8 sm:p-12 lg:flex-row lg:items-center lg:p-16">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  Ready When You Are
                </p>

                <h3 className="mt-5 max-w-4xl text-4xl font-black leading-[0.9] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                  Your next home
                  <span className="text-gray-700"> is waiting.</span>
                </h3>

                <p className="mt-6 max-w-xl text-xs leading-6 text-gray-600">
                  Explore properties, compare your options and discover a place
                  that fits your lifestyle — all from one rental platform.
                </p>
              </div>

              <button className="group flex shrink-0 items-center justify-between gap-8 bg-orange-400 px-7 py-6 text-gray-950 transition-all duration-500 hover:bg-orange-300 lg:min-w-[250px]">
                <span className="text-[9px] font-black uppercase tracking-[0.22em]">
                  Find My Home
                </span>

                <span className="flex h-11 w-11 items-center justify-center bg-gray-950 text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-2">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* FOOTNOTE */}
          <div className="mt-8 flex flex-col justify-between gap-4 text-[8px] font-black uppercase tracking-[0.22em] text-gray-700 sm:flex-row">
            <span>RK RENTAL / HOME RENTAL EXPERIENCE</span>

            <span>SPACE · COMFORT · FLEXIBILITY · TRUST</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default HouseRental;
