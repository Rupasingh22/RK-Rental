import React from "react";
import { Link } from "react-router-dom";

const BikeRental = () => {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[#050706] text-white">
        {/* Background Atmosphere */}
        <div className="pointer-events-none absolute -left-40 top-20 h-[600px] w-[600px] rounded-full bg-orange-400/10 blur-[150px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[650px] w-[650px] rounded-full bg-emerald-400/10 blur-[170px]" />

        {/* Subtle Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16 lg:py-28">
          {/* TOP LABEL */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-px w-14 bg-orange-400" />

              <span className="text-[10px] font-black uppercase tracking-[0.35em] text-orange-400">
                RK Rental · Bikes
              </span>
            </div>

            <div className="hidden items-center gap-3 sm:flex">
              <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_18px_rgba(255,165,0,0.9)]" />

              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-600">
                Fleet Available
              </span>
            </div>
          </div>

          {/* HERO */}
          <div className="mt-14 grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
            {/* LEFT CONTENT */}
            <div>
              <p className="mb-6 text-xs font-black uppercase tracking-[0.3em] text-gray-600">
                Two Wheels. Zero Limits.
              </p>

              <h1 className="max-w-4xl text-6xl font-black leading-[0.82] tracking-[-0.07em] sm:text-7xl lg:text-[7rem]">
                Ride
                <span className="block text-gray-600">your</span>
                <span className="block text-orange-400">way.</span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
                From everyday city rides to powerful highway machines, discover
                bikes you can rent by the day, weekend, week or month — with the
                freedom to choose what fits your journey.
              </p>

              {/* QUICK STATS */}
              <div className="mt-10 grid max-w-xl grid-cols-3 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025]">
                <div className="border-r border-white/10 p-5 sm:p-6">
                  <p className="text-2xl font-black sm:text-3xl">50+</p>

                  <p className="mt-1 text-[9px] font-black uppercase tracking-[0.18em] text-gray-600">
                    Bikes
                  </p>
                </div>

                <div className="border-r border-white/10 p-5 sm:p-6">
                  <p className="text-2xl font-black sm:text-3xl">20+</p>

                  <p className="mt-1 text-[9px] font-black uppercase tracking-[0.18em] text-gray-600">
                    Brands
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-2xl font-black sm:text-3xl">1–30+</p>

                  <p className="mt-1 text-[9px] font-black uppercase tracking-[0.18em] text-gray-600">
                    Days
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/bike-details"
                  className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
                >
                  Explore Bikes
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>
                <button className="rounded-full border border-white/10 px-7 py-4 text-sm font-black text-gray-400 transition-all duration-300 hover:border-orange-400/40 hover:text-orange-400">
                  View Rental Plans
                </button>
              </div>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative">
              {/* Main Bike Image */}
              <div className="group relative min-h-[500px] overflow-hidden rounded-[3.5rem] border border-white/10 bg-[#101310] sm:min-h-[620px]">
                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=90"
                  alt="Premium motorcycle available for rental"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

                {/* Top Floating Tag */}
                <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                  <div className="rounded-full border border-white/20 bg-black/30 px-5 py-3 backdrop-blur-xl">
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(255,165,0,0.9)]" />

                      <span className="text-[9px] font-black uppercase tracking-[0.2em]">
                        Premium Fleet
                      </span>
                    </div>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-lg backdrop-blur-xl">
                    ↗
                  </div>
                </div>

                {/* Bike Info */}
                <div className="absolute bottom-7 left-7 right-7">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
                        Featured Ride
                      </p>

                      <h2 className="mt-2 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
                        Street Performance
                      </h2>

                      <p className="mt-2 text-xs text-gray-400">
                        Premium motorcycle · Automatic / Manual options
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/20 bg-black/30 px-5 py-4 backdrop-blur-xl">
                      <p className="text-[9px] font-black uppercase tracking-[0.18em] text-gray-500">
                        Starting From
                      </p>

                      <p className="mt-1 text-2xl font-black">
                        ₹799
                        <span className="text-xs text-gray-500"> / day</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FLOATING BRAND CARD */}
              <div className="absolute -bottom-7 -left-4 hidden w-60 rounded-[2rem] border border-white/10 bg-[#101310]/95 p-5 shadow-2xl backdrop-blur-xl sm:block lg:-left-8">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
                    Popular Brands
                  </span>

                  <span className="text-orange-400">✦</span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["Royal Enfield", "Yamaha", "KTM", "Honda", "Bajaj"].map(
                    (brand) => (
                      <span
                        key={brand}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[9px] font-bold text-gray-400 transition-colors hover:border-orange-400/30 hover:text-orange-400"
                      >
                        {brand}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* FLOATING PRICE CARD */}
              <div className="absolute -right-4 top-20 hidden w-48 rounded-[2rem] bg-orange-400 p-5 text-gray-950 shadow-[0_20px_60px_rgba(255,165,0,0.12)] sm:block lg:-right-8">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-800/60">
                  Flexible Rental
                </p>

                <p className="mt-3 text-3xl font-black">1–30+</p>

                <p className="mt-1 text-xs font-bold text-gray-800/60">
                  Days available
                </p>

                <div className="mt-5 border-t border-gray-950/10 pt-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.15em] text-gray-800/50">
                    Long Stay
                  </p>

                  <p className="mt-1 text-sm font-black">Custom Plans</p>
                </div>
              </div>
            </div>
          </div>

          {/* CATEGORY RAIL */}
          <div className="mt-20">
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">
                  Choose Your Machine
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  Every ride has a purpose.
                </h3>
              </div>

              <p className="max-w-md text-sm leading-6 text-gray-600">
                Compare bike categories by riding style, budget and rental
                duration before making your choice.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  no: "01",
                  name: "Scooters",
                  price: "₹499/day",
                  text: "City & daily rides",
                },
                {
                  no: "02",
                  name: "Commuters",
                  price: "₹599/day",
                  text: "Efficient everyday travel",
                },
                {
                  no: "03",
                  name: "Cruisers",
                  price: "₹999/day",
                  text: "Comfortable long rides",
                },
                {
                  no: "04",
                  name: "Sports",
                  price: "₹1,499/day",
                  text: "Performance & thrill",
                },
                {
                  no: "05",
                  name: "Adventure",
                  price: "₹1,799/day",
                  text: "Road trips & exploration",
                },
              ].map((bike) => (
                <div
                  key={bike.no}
                  className="group rounded-[2rem] border border-white/10 bg-white/[0.025] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:bg-orange-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black text-orange-400 group-hover:text-gray-950">
                      {bike.no}
                    </span>

                    <span className="text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-10 text-xl font-black group-hover:text-gray-950">
                    {bike.name}
                  </h4>

                  <p className="mt-2 text-[10px] text-gray-600 group-hover:text-gray-800/70">
                    {bike.text}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-4 group-hover:border-gray-950/10">
                    <p className="text-xs font-black text-orange-400 group-hover:text-gray-950">
                      {bike.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM INFORMATION STRIP */}
          <div className="mt-5 grid overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#101310] sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Price", "From ₹499/day", "Clear rental rates"],
              ["Brands", "20+ Options", "Popular & trusted names"],
              ["Duration", "1–30+ Days", "Short to long-term"],
              ["Support", "Always Ready", "Help when you need it"],
            ].map(([title, value, text], index) => (
              <div
                key={title}
                className={`p-6 sm:p-7 ${
                  index !== 3
                    ? "border-b sm:border-b-0 sm:border-r border-white/10"
                    : ""
                }`}
              >
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
                  {title}
                </p>

                <p className="mt-3 text-xl font-black">{value}</p>

                <p className="mt-1 text-[10px] text-gray-700">{text}</p>
              </div>
            ))}
          </div>

          {/* FINAL MICRO CTA */}
          <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-black text-gray-500">
              RK Rental
              <span className="text-orange-400"> · Ride More. Own Less.</span>
            </p>

            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-700">
              Find your ride · Set your duration · Hit the road
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#eef1e8] px-6 py-28 text-[#10130f] sm:px-10 lg:px-16">
        {/* Ambient Shapes */}
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-orange-300/30 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-orange-200/40 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Section Intro */}
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.35em] text-orange-400">
                02 / Explore The Fleet
              </p>

              <h2 className="mt-5 text-5xl font-black leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-8xl">
                Pick your
                <span className="block text-gray-400">kind of</span>
                <span className="text-orange-400">ride.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
                Not every journey needs the same bike. Choose by riding style,
                performance, comfort, budget and duration — then find the
                machine that fits your plan.
              </p>
            </div>
          </div>

          {/* FEATURED CATEGORY */}
          <div className="mt-16 overflow-hidden rounded-[3.5rem] bg-[#11140f] text-white">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              {/* Visual */}
              <div className="group relative min-h-[520px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=90"
                  alt="Cruiser motorcycle"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                <div className="absolute left-7 top-7">
                  <span className="rounded-full bg-orange-400 px-5 py-3 text-[9px] font-black uppercase tracking-[0.22em] text-gray-950">
                    Most Popular
                  </span>
                </div>

                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Cruiser Collection
                  </p>

                  <h3 className="mt-3 text-5xl font-black tracking-[-0.06em] sm:text-6xl">
                    Long roads.
                    <span className="block text-gray-500">Easy miles.</span>
                  </h3>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                <div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">
                        Starting At
                      </p>

                      <p className="mt-2 text-4xl font-black">
                        ₹999
                        <span className="text-sm text-gray-600"> / day</span>
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/[0.05] px-4 py-3 text-right">
                      <p className="text-[9px] uppercase tracking-wider text-gray-600">
                        Rental
                      </p>
                      <p className="mt-1 text-sm font-black">1–30+ Days</p>
                    </div>
                  </div>

                  <div className="my-8 h-px bg-white/10" />

                  <p className="text-sm leading-7 text-gray-500">
                    Built for riders who want relaxed performance, longer
                    journeys and a comfortable riding position without giving up
                    character.
                  </p>

                  {/* Specs */}
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    {[
                      ["Engine", "250–650cc"],
                      ["Seats", "2 Riders"],
                      ["Fuel", "Petrol"],
                      ["Gearbox", "Manual"],
                      ["Ideal", "Road Trips"],
                      ["Brand", "Premium"],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                      >
                        <p className="text-[9px] font-black uppercase tracking-[0.15em] text-gray-700">
                          {label}
                        </p>

                        <p className="mt-2 text-sm font-black text-gray-200">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="group mt-10 flex items-center justify-between rounded-2xl bg-orange-400 px-6 py-5 text-sm font-black text-gray-950 transition-all duration-500 hover:bg-orange-300">
                  Explore Cruiser Bikes
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* CATEGORY MATRIX */}
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {/* Card 01 */}
            <article className="group relative overflow-hidden rounded-[2.75rem] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.10)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-950 text-[10px] font-black text-orange-400">
                  01
                </span>

                <span className="text-gray-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                  ↗
                </span>
              </div>

              <p className="mt-10 text-[9px] font-black uppercase tracking-[0.25em] text-orange-400">
                Everyday
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-tight">
                City Commuters
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Lightweight, economical bikes for office rides, errands and
                everyday city movement.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-[9px] uppercase tracking-wider text-gray-400">
                    From
                  </p>
                  <p className="mt-1 text-lg font-black">₹599</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-[9px] uppercase tracking-wider text-gray-400">
                    Duration
                  </p>
                  <p className="mt-1 text-lg font-black">1–30d</p>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-gray-50 p-4">
                <p className="text-[9px] uppercase tracking-wider text-gray-400">
                  Popular Brands
                </p>

                <p className="mt-2 text-xs font-bold">
                  Honda · Bajaj · TVS · Yamaha
                </p>
              </div>
            </article>

            {/* Card 02 */}
            <article className="group relative overflow-hidden rounded-[2.75rem] bg-[#171b14] p-7 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.18)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-400 text-[10px] font-black text-gray-950">
                  02
                </span>

                <span className="text-gray-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                  ↗
                </span>
              </div>

              <p className="mt-10 text-[9px] font-black uppercase tracking-[0.25em] text-orange-400">
                Performance
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-tight">
                Sports Bikes
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Sharper handling, stronger performance and machines made for
                riders who want more excitement.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/[0.05] p-4">
                  <p className="text-[9px] uppercase tracking-wider text-gray-600">
                    From
                  </p>
                  <p className="mt-1 text-lg font-black">₹1,499</p>
                </div>

                <div className="rounded-xl bg-white/[0.05] p-4">
                  <p className="text-[9px] uppercase tracking-wider text-gray-600">
                    Engine
                  </p>
                  <p className="mt-1 text-lg font-black">150–500cc</p>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-white/[0.05] p-4">
                <p className="text-[9px] uppercase tracking-wider text-gray-600">
                  Popular Brands
                </p>

                <p className="mt-2 text-xs font-bold text-gray-300">
                  KTM · Yamaha · Kawasaki · BMW
                </p>
              </div>
            </article>

            {/* Card 03 */}
            <article className="group relative overflow-hidden rounded-[2.75rem] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.10)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-950 text-[10px] font-black text-orange-400">
                  03
                </span>

                <span className="text-gray-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                  ↗
                </span>
              </div>

              <p className="mt-10 text-[9px] font-black uppercase tracking-[0.25em] text-orange-400">
                Explore
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-tight">
                Adventure Bikes
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Designed for highways, weekend escapes and riders who don't want
                their route to end at the city limits.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-[9px] uppercase tracking-wider text-gray-400">
                    From
                  </p>
                  <p className="mt-1 text-lg font-black">₹1,799</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-[9px] uppercase tracking-wider text-gray-400">
                    Engine
                  </p>
                  <p className="mt-1 text-lg font-black">250–900cc</p>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-gray-50 p-4">
                <p className="text-[9px] uppercase tracking-wider text-gray-400">
                  Popular Brands
                </p>

                <p className="mt-2 text-xs font-bold">
                  Royal Enfield · KTM · BMW · Triumph
                </p>
              </div>
            </article>
          </div>

          {/* BRAND MARQUEE STYLE */}
          <div className="mt-5 overflow-hidden rounded-[2.5rem] border border-gray-200 bg-white">
            <div className="flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center">
              <div className="shrink-0">
                <p className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-400">
                  Brands You Can Explore
                </p>

                <p className="mt-2 text-lg font-black">Your choice matters.</p>
              </div>

              <div className="h-px flex-1 bg-gray-100 lg:h-10 lg:w-px" />

              <div className="flex flex-wrap gap-2">
                {[
                  "Royal Enfield",
                  "Yamaha",
                  "KTM",
                  "Honda",
                  "Bajaj",
                  "TVS",
                  "BMW",
                  "Triumph",
                  "Kawasaki",
                ].map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full border border-gray-200 px-4 py-2.5 text-[10px] font-black text-gray-500 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* INFO FOOTER */}
          <div className="mt-12 flex flex-col gap-4 border-t border-gray-300 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-black">
              RK Rental
              <span className="text-orange-400"> · Find Your Freedom</span>
            </p>

            <p className="text-[9px] font-black uppercase tracking-[0.28em] text-gray-400">
              Compare · Choose · Ride
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080a08] px-5 py-28 text-white sm:px-8 lg:px-12">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute left-[-180px] top-[20%] h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[140px]" />
        <div className="pointer-events-none absolute right-[-180px] bottom-[5%] h-[600px] w-[600px] rounded-full bg-orange-400/10 blur-[160px]" />

        <div className="relative mx-auto max-w-[1450px]">
          {/* HEADER */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                  03 / Ride Intelligence
                </span>
              </div>

              <h2 className="max-w-4xl text-5xl font-black leading-[0.86] tracking-[-0.07em] sm:text-6xl lg:text-[7rem]">
                One bike.
                <span className="block text-gray-600">Many ways</span>
                <span className="block text-orange-400">to ride.</span>
              </h2>
            </div>

            <div className="max-w-md lg:pb-2">
              <p className="text-sm leading-7 text-gray-500 sm:text-base">
                Match your bike with your route, budget and time. From a quick
                city run to a month-long escape, choose a rental plan that works
                around your journey.
              </p>
            </div>
          </div>

          {/* JOURNEY SELECTOR */}
          <div className="mt-8 overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#111411]">
            <div className="grid lg:grid-cols-[0.7fr_1.3fr]">
              {/* LEFT */}
              <div className="relative overflow-hidden border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
                <div className="absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-orange-400/10 blur-[100px]" />

                <div className="relative">
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Tell us your plan
                  </p>

                  <h3 className="mt-5 text-4xl font-black leading-[0.92] tracking-[-0.05em] sm:text-5xl">
                    Where are
                    <span className="block text-gray-600">you going?</span>
                  </h3>

                  <p className="mt-6 text-sm leading-7 text-gray-500">
                    Pick the experience closest to your journey and discover the
                    type of bike, duration and price range that makes sense for
                    you.
                  </p>

                  <button className="group mt-9 flex items-center gap-4 rounded-full border border-white/10 px-5 py-3 text-xs font-black transition-all duration-300 hover:border-orange-400/40 hover:bg-orange-400 hover:text-gray-950">
                    Smart Match
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </button>
                </div>
              </div>

              {/* RIGHT OPTIONS */}
              <div className="grid sm:grid-cols-2">
                {[
                  {
                    number: "01",
                    title: "City Escape",
                    subtitle: "Daily movement",
                    price: "₹499+ / day",
                    duration: "1–3 Days",
                    type: "Scooter / Commuter",
                  },
                  {
                    number: "02",
                    title: "Weekend Run",
                    subtitle: "Short getaway",
                    price: "₹799+ / day",
                    duration: "2–4 Days",
                    type: "Cruiser / Sports",
                  },
                  {
                    number: "03",
                    title: "Road Trip",
                    subtitle: "Long distance",
                    price: "₹999+ / day",
                    duration: "4–10 Days",
                    type: "Cruiser / ADV",
                  },
                  {
                    number: "04",
                    title: "Long Stay",
                    subtitle: "Extended rental",
                    price: "Custom Plan",
                    duration: "15–30+ Days",
                    type: "Any Category",
                  },
                ].map((item, index) => (
                  <div
                    key={item.number}
                    className={`group relative min-h-[240px] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9 ${
                      index < 2 ? "border-b border-white/10" : ""
                    } ${
                      index % 2 === 0 ? "sm:border-r sm:border-white/10" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-[9px] font-black text-gray-700 group-hover:text-gray-950">
                        {item.number}
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-sm text-gray-600 transition-all duration-300 group-hover:border-gray-950 group-hover:text-gray-950">
                        ↗
                      </span>
                    </div>

                    <div className="mt-10">
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-orange-400 group-hover:text-gray-950/60">
                        {item.subtitle}
                      </p>

                      <h4 className="mt-2 text-2xl font-black">{item.title}</h4>
                    </div>

                    <div className="mt-8 flex items-end justify-between">
                      <div>
                        <p className="text-xs font-black">{item.price}</p>

                        <p className="mt-1 text-[9px] text-gray-600 group-hover:text-gray-800/60">
                          {item.duration}
                        </p>
                      </div>

                      <p className="text-[9px] font-bold uppercase tracking-wider text-gray-700 group-hover:text-gray-800">
                        {item.type}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FLEET EXPERIENCE */}
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
            {/* BIG FEATURE */}
            <div className="group relative min-h-[650px] overflow-hidden rounded-[3rem] border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1800&q=90"
                alt="Adventure motorcycle rental"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="absolute left-7 right-7 top-7 flex items-center justify-between sm:left-9 sm:right-9 sm:top-9">
                <span className="rounded-full bg-white/10 px-4 py-2.5 text-[9px] font-black uppercase tracking-[0.2em] backdrop-blur-xl">
                  Adventure Collection
                </span>

                <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2.5 text-[9px] font-black backdrop-blur-xl">
                  250–900 CC
                </span>
              </div>

              <div className="absolute bottom-7 left-7 right-7 sm:bottom-9 sm:left-9 sm:right-9">
                <div className="max-w-2xl">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Built For The Long Way
                  </p>

                  <h3 className="mt-4 text-5xl font-black leading-[0.86] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                    Leave the
                    <span className="block text-gray-500">ordinary</span>
                    <span className="text-white">behind.</span>
                  </h3>

                  <p className="mt-6 max-w-lg text-sm leading-7 text-gray-300">
                    Adventure bikes give you the freedom to move beyond crowded
                    streets — with comfortable seating, stronger engines and
                    luggage-friendly designs.
                  </p>
                </div>

                <div className="mt-8 grid max-w-2xl grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl">
                  <div className="border-r border-white/10 p-4 sm:p-5">
                    <p className="text-lg font-black sm:text-xl">₹1,799+</p>
                    <p className="mt-1 text-[8px] uppercase tracking-wider text-gray-500">
                      Per Day
                    </p>
                  </div>

                  <div className="border-r border-white/10 p-4 sm:p-5">
                    <p className="text-lg font-black sm:text-xl">1–30+</p>
                    <p className="mt-1 text-[8px] uppercase tracking-wider text-gray-500">
                      Days
                    </p>
                  </div>

                  <div className="p-4 sm:p-5">
                    <p className="text-lg font-black sm:text-xl">2</p>
                    <p className="mt-1 text-[8px] uppercase tracking-wider text-gray-500">
                      Riders
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SIDE STACK */}
            <div className="grid gap-5">
              {/* Performance */}
              <div className="group relative overflow-hidden rounded-[3rem] bg-orange-400 p-8 text-gray-950 sm:p-10">
                <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/20 blur-[70px]" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-800/60">
                      Performance
                    </span>

                    <span className="text-xl">↗</span>
                  </div>

                  <h4 className="mt-12 text-4xl font-black leading-none tracking-[-0.05em]">
                    Sports
                    <span className="block text-gray-800/50">Machines.</span>
                  </h4>

                  <p className="mt-5 text-xs leading-6 text-gray-800/70">
                    For riders looking for sharper acceleration, aggressive
                    styling and a more exciting ride.
                  </p>

                  <div className="mt-8 flex items-end justify-between border-t border-gray-950/10 pt-5">
                    <div>
                      <p className="text-2xl font-black">₹1,499+</p>
                      <p className="text-[8px] uppercase tracking-wider text-gray-800/50">
                        Per Day
                      </p>
                    </div>

                    <p className="text-[9px] font-black uppercase tracking-wider">
                      150–650cc
                    </p>
                  </div>
                </div>
              </div>

              {/* Commuter */}
              <div className="group relative overflow-hidden rounded-[3rem] border border-white/10 bg-[#111411] p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Everyday
                  </span>

                  <span className="text-gray-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                    ↗
                  </span>
                </div>

                <h4 className="mt-12 text-4xl font-black leading-none tracking-[-0.05em]">
                  City
                  <span className="block text-gray-600">Commuters.</span>
                </h4>

                <p className="mt-5 text-xs leading-6 text-gray-500">
                  Lightweight, efficient and easy-to-handle bikes for daily
                  travel and busy city streets.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-2">
                  <div className="rounded-2xl bg-white/[0.04] p-4">
                    <p className="text-lg font-black">₹599+</p>
                    <p className="mt-1 text-[8px] uppercase tracking-wider text-gray-700">
                      Per Day
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.04] p-4">
                    <p className="text-lg font-black">100–200cc</p>
                    <p className="mt-1 text-[8px] uppercase tracking-wider text-gray-700">
                      Engine
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* WHAT'S INCLUDED */}
          <div className="mt-8 overflow-hidden rounded-[3rem] border border-white/10 bg-[#111411]">
            <div className="border-b border-white/10 p-8 sm:p-10 lg:p-12">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Know Before You Ride
                  </p>

                  <h3 className="mt-4 text-3xl font-black sm:text-4xl">
                    Every important detail.
                  </h3>
                </div>

                <p className="max-w-md text-xs leading-6 text-gray-600">
                  Compare the things that actually matter before selecting your
                  bike and rental plan.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Rental Price",
                  value: "₹499 — ₹1,799+",
                  text: "Starting daily rates",
                },
                {
                  title: "Brands",
                  value: "20+ Options",
                  text: "Popular manufacturers",
                },
                {
                  title: "Duration",
                  value: "1 — 30+ Days",
                  text: "Flexible rental plans",
                },
                {
                  title: "Engine",
                  value: "100 — 900cc",
                  text: "Multiple performance levels",
                },
                {
                  title: "Mileage",
                  value: "Plan Based",
                  text: "Check included KM",
                },
                {
                  title: "Fuel",
                  value: "Petrol / EV",
                  text: "Depending on model",
                },
                {
                  title: "Transmission",
                  value: "Manual / Auto",
                  text: "Model dependent",
                },
                {
                  title: "Capacity",
                  value: "1 — 2 Riders",
                  text: "Bike dependent",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className={`group p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                    index < 4 ? "border-b border-white/10" : ""
                  } ${
                    index % 2 === 0 ? "sm:border-r sm:border-white/10" : ""
                  } ${index % 4 !== 3 ? "lg:border-r lg:border-white/10" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-gray-600 group-hover:text-gray-950/60">
                      {item.title}
                    </p>

                    <span className="text-gray-800 transition-transform group-hover:translate-x-1 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <p className="mt-6 text-xl font-black">{item.value}</p>

                  <p className="mt-2 text-[9px] text-gray-700 group-hover:text-gray-800/60">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM CTA */}
          <div className="mt-8 flex flex-col gap-8 rounded-[3rem] bg-orange-400 p-8 text-gray-950 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                Ready To Ride?
              </p>

              <h3 className="mt-4 max-w-3xl text-4xl font-black leading-[0.9] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Find the bike that
                <span className="block text-gray-800/50">
                  fits your journey.
                </span>
              </h3>
            </div>

            <button className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-gray-950 px-7 py-4 text-sm font-black text-white transition-all duration-500 hover:scale-105">
              Explore Full Fleet
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-400 text-gray-950 transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </button>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#070907] px-5 py-24 text-white sm:px-8 lg:px-12">
        {/* BACKGROUND */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(163,230,53,0.10),transparent_28%),radial-gradient(circle_at_85%_80%,rgba(16,185,129,0.08),transparent_30%)]" />

        <div className="relative mx-auto max-w-[1450px]">
          {/* HEADER */}
          <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-400">
                  04 / Rental Experience
                </span>
              </div>

              <h2 className="max-w-5xl text-5xl font-black leading-[0.84] tracking-[-0.07em] sm:text-7xl lg:text-[7.5rem]">
                Don't just
                <span className="block text-gray-700">rent a bike.</span>
                <span className="text-orange-400">Own the moment.</span>
              </h2>
            </div>

            <div className="lg:pb-3">
              <p className="text-sm leading-7 text-gray-500 sm:text-base">
                Pick your machine, choose your duration and start your journey.
                RK Rental keeps every important detail visible before you ride.
              </p>
            </div>
          </div>

          {/* LIVE RENTAL BOARD */}
          <div className="mt-16 overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310]">
            <div className="flex flex-col gap-5 border-b border-white/10 px-7 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">
              <div className="flex items-center gap-4">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-orange-400" />
                </span>

                <span className="text-[10px] font-black uppercase tracking-[0.25em]">
                  Live Rental Board
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All Bikes", "Sports", "Cruiser", "Adventure"].map(
                  (item, index) => (
                    <button
                      key={item}
                      className={`rounded-full px-4 py-2 text-[9px] font-black uppercase tracking-wider transition-all duration-300 ${
                        index === 0
                          ? "bg-orange-400 text-gray-950"
                          : "border border-white/10 text-gray-600 hover:border-orange-400/30 hover:text-orange-400"
                      }`}
                    >
                      {item}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* MOVING CARDS */}
            <div className="overflow-hidden py-7">
              <div className="flex gap-4 overflow-x-auto px-7 pb-3 [scrollbar-width:none] sm:px-9">
                {[
                  {
                    brand: "ROYAL ENFIELD",
                    model: "Classic 350",
                    category: "CRUISER",
                    price: "₹999",
                    duration: "1–30 Days",
                    image:
                      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=900&q=85",
                  },
                  {
                    brand: "KTM",
                    model: "Duke 390",
                    category: "SPORT",
                    price: "₹1,499",
                    duration: "1–15 Days",
                    image:
                      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=900&q=85",
                  },
                  {
                    brand: "YAMAHA",
                    model: "MT-15",
                    category: "STREET",
                    price: "₹899",
                    duration: "1–30 Days",
                    image:
                      "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=900&q=85",
                  },
                  {
                    brand: "BMW",
                    model: "G 310 GS",
                    category: "ADVENTURE",
                    price: "₹1,799",
                    duration: "2–30 Days",
                    image:
                      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=900&q=85",
                  },
                  {
                    brand: "TRIUMPH",
                    model: "Speed 400",
                    category: "ROADSTER",
                    price: "₹1,299",
                    duration: "1–30 Days",
                    image:
                      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=900&q=85",
                  },
                ].map((bike) => (
                  <article
                    key={bike.model}
                    className="group relative w-[310px] shrink-0 overflow-hidden rounded-[2.3rem] border border-white/10 bg-[#151815] transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/40 sm:w-[350px]"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={bike.image}
                        alt={bike.model}
                        className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#151815] via-transparent to-transparent" />

                      <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em] backdrop-blur-xl">
                        {bike.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                        {bike.brand}
                      </p>

                      <div className="mt-2 flex items-end justify-between gap-3">
                        <h3 className="text-2xl font-black tracking-tight">
                          {bike.model}
                        </h3>

                        <span className="text-gray-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                          ↗
                        </span>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-white/[0.04] p-3">
                          <p className="text-[8px] uppercase tracking-wider text-gray-600">
                            From
                          </p>

                          <p className="mt-1 text-sm font-black">
                            {bike.price}
                            <span className="text-[8px] text-gray-600">
                              {" "}
                              /day
                            </span>
                          </p>
                        </div>

                        <div className="rounded-xl bg-white/[0.04] p-3">
                          <p className="text-[8px] uppercase tracking-wider text-gray-600">
                            Duration
                          </p>

                          <p className="mt-1 text-sm font-black">
                            {bike.duration}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* EXPERIENCE */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
            {/* LEFT */}
            <div className="relative overflow-hidden rounded-[3rem] bg-orange-400 p-8 text-gray-950 sm:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/30 blur-[80px]" />

              <div className="relative">
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                  Your Rental
                </p>

                <h3 className="mt-10 text-5xl font-black leading-[0.85] tracking-[-0.06em] sm:text-6xl">
                  Type.
                  <span className="block text-gray-800/40">Choose.</span>
                  <span className="block">Ride.</span>
                </h3>

                <div className="mt-12 rounded-[2rem] bg-gray-950 p-6 text-white">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Search intent
                  </p>

                  <div className="mt-4 flex items-center">
                    <span className="text-lg font-black text-orange-400 sm:text-xl">
                      Find your perfect ride
                    </span>

                    <span className="ml-2 h-6 w-[2px] animate-pulse bg-orange-400" />
                  </div>

                  <p className="mt-3 text-[9px] text-gray-600">
                    city rides · weekend trips · road journeys · long stays
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="rounded-[3rem] border border-white/10 bg-[#101310] p-8 sm:p-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Simple Process
                  </p>

                  <h3 className="mt-3 text-3xl font-black">
                    From click
                    <span className="text-gray-600"> to ride.</span>
                  </h3>
                </div>

                <span className="text-2xl text-orange-400">✦</span>
              </div>

              <div className="mt-10 space-y-3">
                {[
                  {
                    no: "01",
                    title: "Choose Your Bike",
                    text: "Select by brand, category, engine and budget.",
                  },
                  {
                    no: "02",
                    title: "Select Duration",
                    text: "Choose daily, weekly or long-term rental.",
                  },
                  {
                    no: "03",
                    title: "Check Availability",
                    text: "Pick your preferred dates and rental plan.",
                  },
                  {
                    no: "04",
                    title: "Confirm & Ride",
                    text: "Complete your booking and start your journey.",
                  },
                ].map((step) => (
                  <div
                    key={step.no}
                    className="group flex gap-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-500 hover:translate-x-2 hover:border-orange-400/30 hover:bg-orange-400"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[9px] font-black text-orange-400 group-hover:bg-gray-950 group-hover:text-orange-400">
                      {step.no}
                    </div>

                    <div>
                      <h4 className="text-sm font-black group-hover:text-gray-950">
                        {step.title}
                      </h4>

                      <p className="mt-1 text-[10px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                        {step.text}
                      </p>
                    </div>

                    <span className="ml-auto self-center text-gray-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gray-950">
                      →
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DETAILS STRIP */}
          <div className="mt-5 grid overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Daily Price",
                value: "₹499+",
                text: "Budget-friendly starting rates",
              },
              {
                label: "Premium Price",
                value: "₹1,799+",
                text: "Adventure & performance bikes",
              },
              {
                label: "Brands",
                value: "20+",
                text: "Popular manufacturers",
              },
              {
                label: "Rental Period",
                value: "1–30+",
                text: "Flexible duration options",
              },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`group p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                  index !== 3
                    ? "border-b border-white/10 sm:border-b-0 sm:border-r"
                    : ""
                }`}
              >
                <p className="text-[8px] font-black uppercase tracking-[0.22em] text-gray-600 group-hover:text-gray-800/60">
                  {item.label}
                </p>

                <p className="mt-4 text-3xl font-black">{item.value}</p>

                <p className="mt-2 text-[9px] leading-5 text-gray-700 group-hover:text-gray-800/70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-5 flex flex-col gap-7 rounded-[3rem] border border-orange-400/20 bg-orange-400/[0.06] p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                Next Stop
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Your perfect bike is waiting.
              </h3>
            </div>

            <Link
              to="/bike-details"
              className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
            >
              Explore Bikes
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#050705] px-5 py-24 text-white sm:px-8 lg:px-12">
        {/* BACKGROUND */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(163,230,53,0.13),transparent_28%),radial-gradient(circle_at_85%_75%,rgba(16,185,129,0.10),transparent_30%)]" />

        <div className="relative mx-auto max-w-[1450px]">
          {/* TOP LABEL */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-16 bg-orange-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.45em] text-orange-400">
              06 / Your Next Ride
            </span>
          </div>

          {/* HERO CTA */}
          <div className="relative overflow-hidden rounded-[3.5rem] border border-white/10 bg-[#101310]">
            <div className="absolute right-[-10%] top-[-35%] h-[600px] w-[600px] rounded-full bg-orange-400/10 blur-[120px]" />

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              {/* LEFT */}
              <div className="relative p-8 sm:p-12 lg:p-16">
                <div className="max-w-3xl">
                  <p className="text-[9px] font-black uppercase tracking-[0.35em] text-gray-600">
                    RK Rental — Bike Collection
                  </p>

                  <h2 className="mt-8 text-6xl font-black leading-[0.8] tracking-[-0.075em] sm:text-8xl lg:text-[8rem]">
                    Ride
                    <span className="block text-gray-700">your</span>
                    <span className="text-orange-400">way.</span>
                  </h2>

                  <p className="mt-10 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                    City commute, weekend escape, highway adventure or a
                    long-term ride — choose the bike, brand and rental period
                    that fits your journey.
                  </p>
                </div>

                {/* SEARCH-LIKE BOX */}
                <div className="mt-12 rounded-[2rem] border border-white/10 bg-black/30 p-3 backdrop-blur-xl">
                  <div className="grid gap-2 sm:grid-cols-3">
                    <div className="rounded-[1.4rem] bg-white/[0.04] px-5 py-4">
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-600">
                        Bike
                      </p>
                      <p className="mt-2 text-sm font-black">Any Bike</p>
                    </div>

                    <div className="rounded-[1.4rem] bg-white/[0.04] px-5 py-4">
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-600">
                        Duration
                      </p>
                      <p className="mt-2 text-sm font-black">1–30+ Days</p>
                    </div>

                    <button className="group rounded-[1.4rem] bg-orange-400 px-5 py-4 text-left text-gray-950 transition-all duration-500 hover:bg-orange-300">
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-800/60">
                        Start
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <Link
                          to="/bike-details"
                          className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(255,165,0,0.2)]"
                        >
                          Explore Bikes
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                            ↗
                          </span>
                        </Link>

                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          ↗
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT BIKE VISUAL */}
              <div className="relative min-h-[500px] overflow-hidden bg-gradient-to-br from-[#161b16] to-[#080a08]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(163,230,53,0.16),transparent_45%)]" />

                <div className="absolute right-8 top-8 z-10 rounded-full border border-orange-400/30 bg-black/30 px-5 py-3 backdrop-blur-xl">
                  <p className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                    Premium Fleet
                  </p>
                </div>

                <img
                  src="https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1400&q=90"
                  alt="Premium rental motorcycle"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 grayscale-[20%]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080a08] via-transparent to-[#080a08]/20" />

                <div className="absolute bottom-8 left-8 right-8 z-10">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                        Featured Ride
                      </p>

                      <h3 className="mt-2 text-3xl font-black">
                        Performance Series
                      </h3>
                    </div>

                    <span className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[9px] font-black backdrop-blur-xl">
                      ₹899+/DAY
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="mt-5 grid overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310] sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                value: "20+",
                label: "Brands",
                text: "Popular motorcycle brands",
              },
              {
                value: "50+",
                label: "Models",
                text: "Different bikes to choose",
              },
              {
                value: "1–30+",
                label: "Days",
                text: "Flexible rental duration",
              },
              {
                value: "₹499+",
                label: "Per Day",
                text: "Starting rental price",
              },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`group p-8 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-10 ${
                  index !== 3
                    ? "border-b border-white/10 sm:border-b-0 sm:border-r"
                    : ""
                }`}
              >
                <p className="text-4xl font-black tracking-[-0.05em] sm:text-5xl">
                  {item.value}
                </p>

                <p className="mt-4 text-[9px] font-black uppercase tracking-[0.25em] text-orange-400 group-hover:text-gray-950/60">
                  {item.label}
                </p>

                <p className="mt-2 text-[10px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* WHAT YOU GET */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT */}
            <div className="rounded-[3rem] bg-orange-400 p-8 text-gray-950 sm:p-10 lg:p-12">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                Why RK Rental
              </p>

              <h3 className="mt-8 text-5xl font-black leading-[0.85] tracking-[-0.06em] sm:text-6xl">
                Everything
                <span className="block text-gray-800/40">you need.</span>
                <span className="block">Nothing extra.</span>
              </h3>

              <p className="mt-8 max-w-md text-sm leading-7 text-gray-800/70">
                We make renting simple with transparent pricing, flexible
                durations and a wide selection of bikes for every kind of
                journey.
              </p>
            </div>

            {/* RIGHT */}
            <div className="rounded-[3rem] border border-white/10 bg-[#101310] p-8 sm:p-10">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    no: "01",
                    title: "Multiple Brands",
                    text: "Royal Enfield, KTM, Yamaha, BMW, Triumph and more.",
                  },
                  {
                    no: "02",
                    title: "Flexible Duration",
                    text: "Rent for one day, a weekend, a week or 30+ days.",
                  },
                  {
                    no: "03",
                    title: "Transparent Pricing",
                    text: "Know the starting price and rental terms before booking.",
                  },
                  {
                    no: "04",
                    title: "Different Categories",
                    text: "Commuter, cruiser, sports, street and adventure bikes.",
                  },
                  {
                    no: "05",
                    title: "Easy Booking",
                    text: "Choose your bike, dates and rental plan in a few steps.",
                  },
                  {
                    no: "06",
                    title: "Adventure Ready",
                    text: "Perfect for city rides, road trips and weekend escapes.",
                  },
                ].map((item) => (
                  <div
                    key={item.no}
                    className="group rounded-[2rem] border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-orange-400/30 hover:bg-orange-400"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950">
                        {item.no}
                      </span>

                      <span className="text-gray-700 transition-transform duration-300 group-hover:rotate-45 group-hover:text-gray-950">
                        ↗
                      </span>
                    </div>

                    <h4 className="mt-8 text-lg font-black group-hover:text-gray-950">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-[9px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RENTAL JOURNEY */}
          <div className="mt-5 overflow-hidden rounded-[3rem] border border-white/10 bg-[#101310]">
            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                    One Simple Journey
                  </p>

                  <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                    Choose. Book. Ride.
                  </h3>
                </div>

                <span className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-700">
                  RK / 06
                </span>
              </div>

              <div className="mt-12 grid gap-3 md:grid-cols-4">
                {[
                  ["01", "Explore", "Find your preferred bike and brand."],
                  ["02", "Select", "Choose dates and rental duration."],
                  ["03", "Confirm", "Review price and rental details."],
                  ["04", "Ride", "Pick up and start your journey."],
                ].map(([number, title, text], index) => (
                  <div
                    key={number}
                    className="relative rounded-[2rem] border border-white/[0.06] bg-white/[0.02] p-6"
                  >
                    <span className="text-[9px] font-black text-orange-400">
                      {number}
                    </span>

                    <h4 className="mt-8 text-xl font-black">{title}</h4>

                    <p className="mt-2 text-[9px] leading-5 text-gray-600">
                      {text}
                    </p>

                    {index !== 3 && (
                      <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#101310] text-[10px] text-orange-400 md:flex">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="relative mt-5 overflow-hidden rounded-[3.5rem] bg-orange-400 p-8 text-gray-950 sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full bg-white/30 blur-[100px]" />

            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-800/60">
                  Ready When You Are
                </p>

                <h3 className="mt-6 max-w-5xl text-5xl font-black leading-[0.85] tracking-[-0.07em] sm:text-7xl lg:text-[6.5rem]">
                  Your next
                  <span className="block text-gray-800/40">adventure</span>
                  starts here.
                </h3>

                <p className="mt-8 max-w-xl text-sm leading-7 text-gray-800/70">
                  Select your bike, choose your dates and let RK Rental take
                  care of the rest.
                </p>
              </div>

              <button className="group flex shrink-0 items-center justify-between gap-8 rounded-full bg-gray-950 px-7 py-3 text-xs font-black text-white transition-all duration-500 hover:scale-105 hover:bg-black">
                Explore All Bikes
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-gray-950 transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* FOOT NOTE */}
          <div className="mt-8 flex flex-col justify-between gap-3 px-3 text-[8px] font-black uppercase tracking-[0.25em] text-gray-700 sm:flex-row">
            <span>RK Rental / Ride Beyond Ordinary</span>
            <span>Cars · Bikes · Adventures</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default BikeRental;
