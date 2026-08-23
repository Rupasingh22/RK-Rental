import React, { useState } from "react";
import { Link } from "react-router-dom";
const FurnitureRental = () => {
  const [search, setSearch] = useState("");

  const furniture = [
    "Luxury Sofa",
    "King Bed",
    "Dining Table",
    "Office Chair",
    "Wardrobe",
    "Study Desk",
    "TV Unit",
    "Coffee Table",
    "Bookshelf",
    "Recliner",
  ];

  const filtered = furniture.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      {/* ========= SECTION 01 : FURNITURE SEARCH ========= */}

      <section className="relative overflow-hidden bg-[#050705] px-5 py-24 text-white sm:px-8 lg:px-14">
        {/* BG */}
        <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:70px_70px]" />
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[150px]" />
        <div className="absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-emerald-400/10 blur-[140px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* HEADER */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-orange-400">
                RK RENTAL • Furniture Collection
              </p>

              <h1 className="text-6xl font-black leading-[0.8] tracking-[-0.08em] sm:text-8xl lg:text-[8.5rem]">
                Rent
                <span className="block text-gray-700">Premium</span>
                <span className="block text-orange-400">Furniture.</span>
              </h1>
            </div>

            <div className="max-w-md">
              <p className="text-sm leading-7 text-gray-400">
                Search luxury furniture instantly and explore premium rental
                options for homes, offices and apartments.
              </p>

              <div className="mt-8 flex items-center gap-5">
                <div>
                  <h3 className="text-4xl font-black text-orange-400">10+</h3>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gray-600">
                    Furniture Types
                  </p>
                </div>

                <div className="h-10 w-px bg-white/10" />

                <div>
                  <h3 className="text-4xl font-black">₹399+</h3>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gray-600">
                    Starting Price
                  </p>
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    to="/furniture-details"
                    className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(245,158,11,0.2)]"
                  >
                    Explore Furniture
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </Link>
                  <button className="px-5 py-4 text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-white">
                    View Rental Plans →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="relative mt-14">
            <div className="flex overflow-hidden border border-orange-400/30 bg-[#101310] shadow-[0_0_60px_rgba(132,204,22,0.08)]">
              <div className="flex h-20 w-20 items-center justify-center border-r border-white/10 text-3xl text-orange-400">
                🔍
              </div>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Luxury Sofa, King Bed, Wardrobe..."
                className="h-20 flex-1 bg-transparent px-6 text-lg font-semibold text-white outline-none placeholder:text-gray-600"
              />

              <button className="bg-orange-400 px-8 font-black uppercase tracking-wider text-black transition hover:bg-orange-300">
                Search
              </button>
            </div>

            {/* LIVE SEARCH RESULT */}
            {search !== "" && (
              <div className="absolute left-0 right-0 top-24 z-20 border border-orange-400/20 bg-[#0b0d0b]/95 backdrop-blur-xl">
                {filtered.length > 0 ? (
                  filtered.map((item) => (
                    <div
                      key={item}
                      className="cursor-pointer border-b border-white/5 px-6 py-4 transition hover:bg-orange-400 hover:text-black"
                    >
                      {item}
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-5 text-gray-500">
                    No furniture found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* FEATURED FURNITURE */}
          <div className="mt-20 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            {/* IMAGE */}
            <div className="group relative overflow-hidden border border-white/10 bg-[#101310]">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=90"
                alt="Luxury Sofa"
                className="h-[620px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute left-8 top-8 border border-white/20 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-400">
                  Featured Furniture
                </p>
                <h3 className="mt-1 text-xl font-black">Luxury Italian Sofa</h3>
              </div>

              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
                    Living Room Collection
                  </p>
                  <h2 className="mt-2 text-5xl font-black tracking-tight">
                    Luxury Sofa
                  </h2>
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                    Per Month
                  </p>
                  <h2 className="text-4xl font-black text-orange-400">
                    ₹2,999
                  </h2>
                </div>
              </div>
            </div>

            {/* DETAILS */}
            <div className="border border-white/10 bg-[#101310]">
              <div className="border-b border-white/10 p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-orange-400">
                  Furniture Details
                </p>
                <h2 className="mt-3 text-3xl font-black">
                  Everything Included
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-1">
                {[
                  ["Brand", "Ashley Furniture"],
                  ["Material", "Premium Leather"],
                  ["Seats", "3 + 2 Seater"],
                  ["Color", "Beige & Walnut"],
                  ["Rental", "1–24 Months"],
                  ["Delivery", "Free Installation"],
                  ["Security", "₹1,000 Refundable"],
                  ["Condition", "Like New"],
                ].map(([title, value]) => (
                  <div
                    key={title}
                    className="border-b border-white/10 p-6 transition hover:bg-orange-400 hover:text-black"
                  >
                    <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                      {title}
                    </p>
                    <h3 className="mt-2 text-lg font-black">{value}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* QUICK COLLECTION */}
          <div className="mt-20">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-orange-400">
                  Popular Collection
                </p>
                <h2 className="mt-2 text-4xl font-black">
                  Search & Rent Instantly
                </h2>
              </div>

              <span className="hidden text-6xl font-black text-gray-800 lg:block">
                10
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ["Luxury Sofa", "₹2999"],
                ["King Bed", "₹2499"],
                ["Dining Table", "₹1899"],
                ["Wardrobe", "₹1499"],
                ["Office Chair", "₹699"],
                ["Study Desk", "₹899"],
                ["Coffee Table", "₹599"],
                ["TV Unit", "₹999"],
                ["Bookshelf", "₹799"],
                ["Recliner", "₹1499"],
              ].map(([name, price]) => (
                <div
                  key={name}
                  className="group border border-white/10 bg-[#101310] p-5 transition hover:-translate-y-2 hover:border-orange-400 hover:bg-orange-400 hover:text-black"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 group-hover:text-black/60">
                    Furniture
                  </p>

                  <h3 className="mt-5 text-lg font-black leading-tight">
                    {name}
                  </h3>

                  <p className="mt-6 text-xl font-black text-orange-400 group-hover:text-black">
                    {price}
                    <span className="text-xs">/month</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ==================== FURNITURE SECTION 02 : KING SIZE BED ==================== */}

      <section
        id="king-bed"
        className="relative overflow-hidden bg-[#050705] px-5 py-28 text-white sm:px-8 lg:px-14"
      >
        {/* BACKGROUND GRID */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[600px] w-[600px] bg-orange-400/[0.06] blur-[170px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* SECTION HEADER */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  02 / Furniture Collection
                </span>
              </div>

              <h2 className="text-6xl font-black leading-[0.78] tracking-[-0.08em] sm:text-8xl lg:text-[8rem]">
                KING
                <span className="block text-gray-700">SIZE</span>
                <span className="text-orange-400">BED.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Available For Rent
                </span>
              </div>

              <p className="text-sm leading-7 text-gray-500">
                Premium king-size beds for bedrooms, apartments, guest houses,
                hotels, serviced apartments and temporary furnished spaces.
              </p>
            </div>
          </div>

          {/* MAIN PRODUCT */}
          <div className="mt-12 grid gap-1 lg:grid-cols-[1.2fr_0.8fr]">
            {/* PRODUCT IMAGE */}
            <div className="group relative min-h-[640px] overflow-hidden bg-[#101310]">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2000&q=90"
                alt="King size bed furniture for rent"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* PRODUCT NUMBER */}
              <div className="absolute left-7 top-7 border border-white/20 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  RK Rental
                </p>

                <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-400">
                  Furniture / FUR-002
                </p>
              </div>

              {/* IMAGE BOTTOM */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Premium Bedroom Collection
                    </p>

                    <h3 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
                      King Size Bed
                    </h3>

                    <p className="mt-4 max-w-xl text-xs leading-6 text-gray-300">
                      Elegant modern bed frame with a premium finish, spacious
                      king-size sleeping area and comfortable construction for
                      long-term use.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-500">
                      Starting From
                    </p>

                    <p className="mt-2 text-4xl font-black text-orange-400">
                      ₹2,499
                      <span className="text-xs text-gray-500">/month</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="bg-[#101310]">
              <div className="border-b border-white/[0.08] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Complete Information
                  </span>

                  <span className="text-[8px] font-black text-gray-700">
                    #002
                  </span>
                </div>

                <h3 className="mt-7 text-3xl font-black tracking-[-0.05em]">
                  Every detail.
                  <span className="text-gray-600"> Clearly.</span>
                </h3>
              </div>

              {/* DETAILS */}
              <div className="grid sm:grid-cols-2">
                {[
                  ["Brand", "Wakefit / Urban Ladder"],
                  ["Furniture Type", "King Size Bed"],
                  ["Bed Size", "78 × 72 Inches"],
                  ["Material", "Solid Wood + Engineered Wood"],
                  ["Finish", "Premium Walnut"],
                  ["Mattress", "Available On Request"],
                  ["Rental Duration", "1 – 24 Months"],
                  ["Monthly Price", "₹2,499 / Month"],
                  ["Weekly Price", "₹899 / Week"],
                  ["Security Deposit", "₹2,500 Refundable"],
                  ["Delivery", "Available"],
                  ["Condition", "Premium / Like New"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`group border-b border-white/[0.07] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    }`}
                  >
                    <p className="text-[8px] font-black uppercase tracking-[0.22em] text-gray-600 group-hover:text-gray-800/60">
                      {label}
                    </p>

                    <p className="mt-3 text-sm font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SPECIFICATIONS */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Product Specifications
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                  Built for
                  <span className="text-gray-600"> better living.</span>
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                Everything from dimensions to delivery is designed to make
                furniture rental simple and transparent.
              </p>
            </div>

            <div className="mt-5 grid border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Dimensions", "78 × 72 Inches"],
                ["02", "Construction", "Solid Wood Frame"],
                ["03", "Finish", "Premium Walnut"],
                ["04", "Assembly", "Professional Setup"],
              ].map(([number, title, value]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      {number}
                    </span>

                    <span className="text-orange-400 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-12 text-lg font-black">{title}</h4>

                  <p className="mt-3 text-xs font-bold text-gray-500 group-hover:text-gray-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RENTAL DURATION */}
          <div className="mt-16 grid gap-1 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="bg-orange-400 p-8 text-gray-950 sm:p-10 lg:p-12">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                Flexible Rental
              </p>

              <h3 className="mt-7 text-5xl font-black leading-[0.85] tracking-[-0.07em]">
                Rent it
                <span className="block text-gray-800/30">your way.</span>
              </h3>

              <p className="mt-8 max-w-sm text-xs leading-6 text-gray-800/70">
                Short-term requirement or long-term living setup, choose the
                duration that works for your project.
              </p>
            </div>

            <div className="grid bg-[#101310] sm:grid-cols-3">
              {[
                ["01", "Weekly", "₹899", "Best for short stays"],
                ["02", "Monthly", "₹2,499", "Most Popular"],
                ["03", "Long Term", "Custom", "6–24 Months"],
              ].map(([number, duration, price, text]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9"
                >
                  <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                    {number}
                  </span>

                  <h4 className="mt-10 text-lg font-black">{duration}</h4>

                  <p className="mt-4 text-3xl font-black text-orange-400 group-hover:text-gray-950">
                    {price}
                  </p>

                  <p className="mt-3 text-[9px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* IDEAL FOR */}
          <div className="mt-16">
            <div className="mb-7">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                Recommended For
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-[-0.05em]">
                One bed.
                <span className="text-gray-600"> Many spaces.</span>
              </h3>
            </div>

            <div className="grid border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Apartments", "Perfect for furnished rental homes."],
                ["02", "Guest Rooms", "Upgrade temporary guest spaces."],
                ["03", "Hotels", "Flexible furniture for hospitality."],
                ["04", "New Homes", "Move in without buying everything."],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-9"
                >
                  <span className="text-2xl font-black text-orange-400 group-hover:text-gray-950">
                    +
                  </span>

                  <h4 className="mt-8 text-xl font-black">{title}</h4>

                  <p className="mt-3 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5 flex flex-col justify-between gap-8 border border-white/[0.08] bg-[#101310] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                King Size Bed Rental
              </p>

              <h3 className="mt-4 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                Sleep better.
                <span className="text-gray-600"> Rent smarter.</span>
              </h3>
            </div>

            <button
              type="button"
              className="group flex items-center justify-between gap-8 bg-orange-400 px-8 py-5 text-gray-950 transition-all duration-500 hover:bg-orange-300"
            >
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">
                Rent This Furniture
              </span>

              <span className="flex h-11 w-11 items-center justify-center bg-gray-950 text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-2">
                ↗
              </span>
            </button>
          </div>
        </div>
      </section>
      {/* ==================== FURNITURE SECTION 03 : DINING TABLE ==================== */}

      <section
        id="dining-table"
        className="relative overflow-hidden bg-[#050705] px-5 py-28 text-white sm:px-8 lg:px-14"
      >
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />

        <div className="pointer-events-none absolute -left-40 top-20 h-[600px] w-[600px] bg-orange-400/[0.06] blur-[170px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* HEADER */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  03 / Furniture Collection
                </span>
              </div>

              <h2 className="text-6xl font-black leading-[0.78] tracking-[-0.08em] sm:text-8xl lg:text-[8rem]">
                DINING
                <span className="block text-gray-700">TABLE</span>
                <span className="text-orange-400">SET.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Available For Rent
                </span>
              </div>

              <p className="text-sm leading-7 text-gray-500">
                Premium dining furniture for homes, restaurants, offices,
                events, serviced apartments and temporary spaces. Rent the
                complete setup without buying it.
              </p>
            </div>
          </div>

          {/* MAIN PRODUCT */}
          <div className="mt-12 grid gap-1 lg:grid-cols-[1.2fr_0.8fr]">
            {/* IMAGE */}
            <div className="group relative min-h-[640px] overflow-hidden bg-[#101310]">
              <img
                src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=2000&q=90"
                alt="Premium dining table set for rent"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* TOP LABEL */}
              <div className="absolute left-7 top-7 border border-white/20 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  RK Rental
                </p>

                <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-400">
                  Dining Collection / FUR-003
                </p>
              </div>

              {/* BOTTOM */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Premium Dining Collection
                    </p>

                    <h3 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
                      Dining Table Set
                    </h3>

                    <p className="mt-4 max-w-xl text-xs leading-6 text-gray-300">
                      A modern dining setup designed for everyday meals, family
                      gatherings, professional spaces and events.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-500">
                      Starting From
                    </p>

                    <p className="mt-2 text-4xl font-black text-orange-400">
                      ₹1,899
                      <span className="text-xs text-gray-500">/month</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* DETAILS */}
            <div className="bg-[#101310]">
              <div className="border-b border-white/[0.08] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Complete Product Details
                  </span>

                  <span className="text-[8px] font-black text-gray-700">
                    #003
                  </span>
                </div>

                <h3 className="mt-7 text-3xl font-black tracking-[-0.05em]">
                  Know what
                  <span className="text-gray-600"> you rent.</span>
                </h3>
              </div>

              {/* DETAILS GRID */}
              <div className="grid sm:grid-cols-2">
                {[
                  ["Brand", "IKEA / Urban Ladder"],
                  ["Furniture Type", "6 Seater Dining Set"],
                  ["Table Size", "72 × 36 Inches"],
                  ["Chairs", "6 Premium Chairs"],
                  ["Material", "Solid Wood + MDF"],
                  ["Finish", "Natural Oak"],
                  ["Rental Duration", "1 – 24 Months"],
                  ["Monthly Price", "₹1,899 / Month"],
                  ["Weekly Price", "₹699 / Week"],
                  ["Security Deposit", "₹2,000 Refundable"],
                  ["Delivery", "Available"],
                  ["Condition", "Premium / Like New"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`group border-b border-white/[0.07] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    }`}
                  >
                    <p className="text-[8px] font-black uppercase tracking-[0.22em] text-gray-600 group-hover:text-gray-800/60">
                      {label}
                    </p>

                    <p className="mt-3 text-sm font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SPECIFICATIONS */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Table Specifications
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                  Made for
                  <span className="text-gray-600"> every gathering.</span>
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                A complete dining setup with practical dimensions, durable
                materials and flexible rental periods.
              </p>
            </div>

            <div className="mt-5 grid border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Capacity", "6 People"],
                ["02", "Dimensions", "72 × 36 Inches"],
                ["03", "Material", "Solid Wood"],
                ["04", "Assembly", "Included"],
              ].map(([number, title, value]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      {number}
                    </span>

                    <span className="text-orange-400 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-12 text-lg font-black">{title}</h4>

                  <p className="mt-3 text-xs font-bold text-gray-500 group-hover:text-gray-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RENTAL PLANS */}
          <div className="mt-16 grid gap-1 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="bg-orange-400 p-8 text-gray-950 sm:p-10 lg:p-12">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                Flexible Plans
              </p>

              <h3 className="mt-7 text-5xl font-black leading-[0.85] tracking-[-0.07em]">
                Dine
                <span className="block text-gray-800/30">your way.</span>
              </h3>

              <p className="mt-8 max-w-sm text-xs leading-6 text-gray-800/70">
                Choose a short rental for an event or keep the complete dining
                setup for months.
              </p>
            </div>

            <div className="grid bg-[#101310] sm:grid-cols-3">
              {[
                ["01", "Weekly", "₹699", "Perfect for events"],
                ["02", "Monthly", "₹1,899", "Most Popular"],
                ["03", "Long Term", "Custom", "6 – 24 Months"],
              ].map(([number, duration, price, text]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9"
                >
                  <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                    {number}
                  </span>

                  <h4 className="mt-10 text-lg font-black">{duration}</h4>

                  <p className="mt-4 text-3xl font-black text-orange-400 group-hover:text-gray-950">
                    {price}
                  </p>

                  <p className="mt-3 text-[9px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* USE CASES */}
          <div className="mt-16">
            <div className="mb-7">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                Perfect For
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-[-0.05em]">
                One table.
                <span className="text-gray-600"> Every occasion.</span>
              </h3>
            </div>

            <div className="grid border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "01",
                  "Home",
                  "Upgrade your dining space without buying furniture.",
                ],
                [
                  "02",
                  "Restaurant",
                  "Flexible furniture for new or temporary setups.",
                ],
                [
                  "03",
                  "Events",
                  "Perfect for parties, weddings and gatherings.",
                ],
                ["04", "Office", "Create a premium meeting or dining area."],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-9"
                >
                  <span className="text-2xl font-black text-orange-400 group-hover:text-gray-950">
                    +
                  </span>

                  <h4 className="mt-8 text-xl font-black">{title}</h4>

                  <p className="mt-3 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5 flex flex-col justify-between gap-8 border border-white/[0.08] bg-[#101310] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                Dining Table Rental
              </p>

              <h3 className="mt-4 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                Make every gathering
                <span className="text-gray-600"> look better.</span>
              </h3>
            </div>

            <button
              type="button"
              className="group flex items-center justify-between gap-8 bg-orange-400 px-8 py-5 text-gray-950 transition-all duration-500 hover:bg-orange-300"
            >
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">
                Rent Dining Set
              </span>

              <span className="flex h-11 w-11 items-center justify-center bg-gray-950 text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-2">
                ↗
              </span>
            </button>
          </div>
        </div>
      </section>
      {/* ==================== FURNITURE SECTION 04 : OFFICE CHAIR ==================== */}

      <section
        id="office-chair"
        className="relative overflow-hidden bg-[#050705] px-5 py-28 text-white sm:px-8 lg:px-14"
      >
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:80px_80px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-[600px] w-[600px] bg-orange-400/[0.06] blur-[170px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* HEADER */}
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-400">
                  04 / Furniture Collection
                </span>
              </div>

              <h2 className="text-6xl font-black leading-[0.78] tracking-[-0.08em] sm:text-8xl lg:text-[8rem]">
                OFFICE
                <span className="block text-gray-700">CHAIR</span>
                <span className="text-orange-400">PRO.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Ready For Delivery
                </span>
              </div>

              <p className="text-sm leading-7 text-gray-500">
                Ergonomic office chairs for workspaces, startups, home offices,
                coworking spaces and corporate setups. Premium comfort without
                the heavy purchase cost.
              </p>
            </div>
          </div>

          {/* MAIN PRODUCT */}
          <div className="mt-12 grid gap-1 lg:grid-cols-[1.15fr_0.85fr]">
            {/* IMAGE */}
            <div className="group relative min-h-[650px] overflow-hidden bg-[#101310]">
              <img
                src="https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=2000&q=90"
                alt="Premium ergonomic office chair for rent"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              {/* BADGE */}
              <div className="absolute left-7 top-7 border border-white/20 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  RK Rental
                </p>

                <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-400">
                  Workspace Collection / FUR-004
                </p>
              </div>

              {/* PRODUCT INFO */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 lg:p-12">
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Ergonomic Workspace Collection
                    </p>

                    <h3 className="mt-3 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
                      Office Chair Pro
                    </h3>

                    <p className="mt-4 max-w-xl text-xs leading-6 text-gray-300">
                      Ergonomic high-back chair with adjustable height, lumbar
                      support, comfortable cushioning and smooth movement for
                      long working sessions.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-500">
                      Starting From
                    </p>

                    <p className="mt-2 text-4xl font-black text-orange-400">
                      ₹699
                      <span className="text-xs text-gray-500">/month</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* DETAILS */}
            <div className="bg-[#101310]">
              <div className="border-b border-white/[0.08] p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Complete Product Details
                  </span>

                  <span className="text-[8px] font-black text-gray-700">
                    #004
                  </span>
                </div>

                <h3 className="mt-7 text-3xl font-black tracking-[-0.05em]">
                  Work better.
                  <span className="text-gray-600"> Sit better.</span>
                </h3>
              </div>

              {/* DETAILS GRID */}
              <div className="grid sm:grid-cols-2">
                {[
                  ["Brand", "Green Soul / Featherlite"],
                  ["Type", "Ergonomic High Back"],
                  ["Material", "Mesh + Premium Cushion"],
                  ["Back Support", "Adjustable Lumbar"],
                  ["Armrest", "Adjustable 3D"],
                  ["Height", "Adjustable"],
                  ["Weight Capacity", "Up To 120 KG"],
                  ["Rental Duration", "1 – 24 Months"],
                  ["Monthly Price", "₹699 / Month"],
                  ["Weekly Price", "₹249 / Week"],
                  ["Security Deposit", "₹700 Refundable"],
                  ["Condition", "Premium / Like New"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`group border-b border-white/[0.07] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    }`}
                  >
                    <p className="text-[8px] font-black uppercase tracking-[0.22em] text-gray-600 group-hover:text-gray-800/60">
                      {label}
                    </p>

                    <p className="mt-3 text-sm font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PERFORMANCE FEATURES */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Chair Technology
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                  Built around
                  <span className="text-gray-600"> your comfort.</span>
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                Adjustable ergonomics and premium materials make this chair
                suitable for long working hours.
              </p>
            </div>

            <div className="mt-5 grid border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Lumbar", "Adjustable Back Support"],
                ["02", "Armrest", "3D Adjustable"],
                ["03", "Height", "Gas Lift System"],
                ["04", "Movement", "360° Rotation"],
              ].map(([number, title, value]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                      {number}
                    </span>

                    <span className="text-orange-400 group-hover:text-gray-950">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-12 text-lg font-black">{title}</h4>

                  <p className="mt-3 text-xs font-bold text-gray-500 group-hover:text-gray-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RENTAL PLANS */}
          <div className="mt-16 grid gap-1 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="bg-orange-400 p-8 text-gray-950 sm:p-10 lg:p-12">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-800/60">
                Flexible Workspace Plans
              </p>

              <h3 className="mt-7 text-5xl font-black leading-[0.85] tracking-[-0.07em]">
                Work
                <span className="block text-gray-800/30">smarter.</span>
              </h3>

              <p className="mt-8 max-w-sm text-xs leading-6 text-gray-800/70">
                From a temporary home office to a complete corporate workspace,
                choose the rental period that fits your needs.
              </p>
            </div>

            <div className="grid bg-[#101310] sm:grid-cols-3">
              {[
                ["01", "Weekly", "₹249", "Perfect for short projects"],
                ["02", "Monthly", "₹699", "Most Popular"],
                ["03", "Long Term", "Custom", "6 – 24 Months"],
              ].map(([number, duration, price, text]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-9"
                >
                  <span className="text-[8px] font-black text-gray-700 group-hover:text-gray-950/50">
                    {number}
                  </span>

                  <h4 className="mt-10 text-lg font-black">{duration}</h4>

                  <p className="mt-4 text-3xl font-black text-orange-400 group-hover:text-gray-950">
                    {price}
                  </p>

                  <p className="mt-3 text-[9px] leading-5 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* USE CASES */}
          <div className="mt-16">
            <div className="mb-7">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                Perfect For
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-[-0.05em]">
                One chair.
                <span className="text-gray-600"> Every workspace.</span>
              </h3>
            </div>

            <div className="grid border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "01",
                  "Home Office",
                  "Create a comfortable professional workspace.",
                ],
                [
                  "02",
                  "Startups",
                  "Scale your office without large furniture costs.",
                ],
                ["03", "Coworking", "Flexible seating for changing teams."],
                [
                  "04",
                  "Corporate",
                  "Premium chairs for temporary office setups.",
                ],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] bg-[#101310] p-7 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-9"
                >
                  <span className="text-2xl font-black text-orange-400 group-hover:text-gray-950">
                    +
                  </span>

                  <h4 className="mt-8 text-xl font-black">{title}</h4>

                  <p className="mt-3 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5 flex flex-col justify-between gap-8 border border-white/[0.08] bg-[#101310] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div>
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                Office Chair Rental
              </p>

              <h3 className="mt-4 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                Upgrade your workspace.
                <span className="text-gray-600"> Not your expenses.</span>
              </h3>
            </div>

            <button
              type="button"
              className="group flex items-center justify-between gap-8 bg-orange-400 px-8 py-5 text-gray-950 transition-all duration-500 hover:bg-orange-300"
            >
              <span className="text-[9px] font-black uppercase tracking-[0.2em]">
                Rent Office Chair
              </span>

              <span className="flex h-11 w-11 items-center justify-center bg-gray-950 text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-2">
                ↗
              </span>
            </button>
          </div>
        </div>
      </section>
      {/* ==================== FURNITURE SECTION 06 : PREMIUM LOUNGE ==================== */}

      <section
        id="premium-lounge"
        className="relative overflow-hidden bg-[#050705] px-5 py-32 text-white sm:px-8 lg:px-14"
      >
        {/* BACKGROUND GRID */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:90px_90px]" />

        {/* GLOW */}
        <div className="pointer-events-none absolute -right-52 top-10 h-[700px] w-[700px] bg-orange-400/[0.07] blur-[180px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[500px] w-[500px] bg-orange-400/[0.04] blur-[160px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* ================= HEADER ================= */}

          <div className="flex flex-col justify-between gap-10 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-16 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.45em] text-orange-400">
                  06 / Furniture Collection
                </span>

                <span className="rounded-full border border-orange-400/30 px-3 py-1 text-[7px] font-black uppercase tracking-[0.2em] text-orange-400">
                  Final Drop
                </span>
              </div>

              <h2 className="text-6xl font-black leading-[0.76] tracking-[-0.09em] sm:text-8xl lg:text-[8.5rem]">
                LOUNGE
                <span className="block text-gray-700">IN</span>
                <span className="text-orange-400">STYLE.</span>
              </h2>
            </div>

            <div className="max-w-lg">
              <div className="mb-5 flex items-center gap-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping bg-orange-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 bg-orange-400" />
                </span>

                <span className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  Premium Lounge Collection
                </span>
              </div>

              <p className="text-sm leading-7 text-gray-500">
                Transform empty spaces into premium living experiences. Our
                lounge collection brings designer sofas, lounge chairs and
                complete seating setups directly to your doorstep.
              </p>
            </div>
          </div>

          {/* ================= HERO PRODUCT ================= */}

          <div className="mt-12 grid gap-px bg-white/[0.08] lg:grid-cols-[1.3fr_0.7fr]">
            {/* IMAGE PANEL */}

            <div className="group relative min-h-[680px] overflow-hidden bg-[#101310]">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=2200&q=90"
                alt="Premium sofa furniture available for rent"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              {/* TOP PRODUCT CODE */}

              <div className="absolute left-7 top-7 flex items-center gap-3 border border-white/20 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <span className="h-1.5 w-1.5 bg-orange-400" />

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    RK Rental
                  </p>

                  <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-400">
                    Lounge Collection / FUR-006
                  </p>
                </div>
              </div>

              {/* FLOATING TAGS */}

              <div className="absolute right-7 top-7 hidden gap-2 sm:flex">
                <span className="border border-white/10 bg-black/40 px-4 py-3 text-[7px] font-black uppercase tracking-[0.2em] text-gray-300 backdrop-blur-xl">
                  Designer
                </span>

                <span className="border border-orange-400/30 bg-orange-400 px-4 py-3 text-[7px] font-black uppercase tracking-[0.2em] text-gray-950">
                  Premium
                </span>
              </div>

              {/* PRODUCT CONTENT */}

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 lg:p-14">
                <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
                  <div className="max-w-3xl">
                    <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                      Signature Living Collection
                    </p>

                    <h3 className="mt-4 text-4xl font-black tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                      Premium
                      <span className="text-gray-400"> Sofa Set</span>
                    </h3>

                    <p className="mt-5 max-w-2xl text-xs leading-7 text-gray-300">
                      A statement three-seater sofa designed for modern
                      apartments, premium offices, events and luxury temporary
                      spaces.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                      Starting From
                    </p>

                    <div className="mt-2 flex items-end gap-2">
                      <span className="text-5xl font-black tracking-[-0.06em] text-orange-400">
                        ₹2,499
                      </span>

                      <span className="mb-2 text-xs text-gray-500">/month</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ================= PRODUCT DATA ================= */}

            <div className="bg-[#101310]">
              <div className="border-b border-white/[0.08] p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Product Intelligence
                  </span>

                  <span className="font-mono text-[8px] text-orange-400">
                    FUR / 006
                  </span>
                </div>

                <h3 className="mt-8 text-3xl font-black tracking-[-0.06em]">
                  Everything
                  <span className="text-gray-600"> included.</span>
                </h3>
              </div>

              <div className="grid sm:grid-cols-2">
                {[
                  ["Brand", "Urban Ladder"],
                  ["Category", "Premium Sofa"],
                  ["Seating", "3 Seater"],
                  ["Material", "Fabric + Solid Wood"],
                  ["Cushion", "High Density Foam"],
                  ["Style", "Modern Minimal"],
                  ["Color", "Charcoal Grey"],
                  ["Rental", "1 – 24 Months"],
                  ["Monthly", "₹2,499"],
                  ["Weekly", "₹899"],
                  ["Deposit", "₹2,500 Refundable"],
                  ["Condition", "Premium / Like New"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`group border-b border-white/[0.07] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    }`}
                  >
                    <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600 transition-colors group-hover:text-gray-800/60">
                      {label}
                    </p>

                    <p className="mt-3 text-sm font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= FEATURE STRIP ================= */}

          <div className="mt-16">
            <div className="mb-8 flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  Why This Collection
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.06em] sm:text-5xl">
                  Designed to
                  <span className="text-gray-600"> feel expensive.</span>
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                Premium furniture should not always mean premium ownership
                costs. Rent the experience instead.
              </p>
            </div>

            <div className="grid border border-white/[0.08] lg:grid-cols-4">
              {[
                ["01", "DESIGN", "Contemporary designer aesthetics"],
                ["02", "COMFORT", "Premium high-density cushioning"],
                ["03", "QUALITY", "Professionally inspected furniture"],
                ["04", "FLEXIBILITY", "Rent from weeks to years"],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="group relative overflow-hidden border-b border-white/[0.08] bg-[#101310] p-8 transition-all duration-700 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-10"
                >
                  <span className="absolute -right-4 -top-8 text-[7rem] font-black text-white/[0.025] transition-all duration-700 group-hover:text-black/[0.08]">
                    {number}
                  </span>

                  <div className="relative">
                    <span className="text-[8px] font-black tracking-[0.25em] text-orange-400 group-hover:text-gray-950">
                      {number}
                    </span>

                    <h4 className="mt-12 text-xl font-black">{title}</h4>

                    <p className="mt-4 max-w-xs text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RENTAL EXPERIENCE ================= */}

          <div className="mt-16 grid gap-px bg-white/[0.08] lg:grid-cols-[0.85fr_1.15fr]">
            <div className="bg-orange-400 p-8 text-gray-950 sm:p-12 lg:p-14">
              <p className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-800/60">
                RK Rental Experience
              </p>

              <h3 className="mt-8 text-5xl font-black leading-[0.84] tracking-[-0.08em] sm:text-7xl">
                RENT.
                <span className="block text-gray-800/25">RELAX.</span>
                <span className="block">REPEAT.</span>
              </h3>

              <p className="mt-9 max-w-md text-xs leading-7 text-gray-800/70">
                No heavy investment. No permanent commitment. Just premium
                furniture whenever and wherever you actually need it.
              </p>
            </div>

            <div className="grid bg-[#101310] sm:grid-cols-2">
              {[
                [
                  "01",
                  "SELECT",
                  "Choose the furniture that matches your space.",
                ],
                ["02", "SCHEDULE", "Pick your preferred rental duration."],
                ["03", "DELIVER", "We bring it directly to your doorstep."],
                [
                  "04",
                  "ENJOY",
                  "Use premium furniture without ownership hassle.",
                ],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] p-8 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] text-gray-700 group-hover:text-gray-950/50">
                      STEP {number}
                    </span>

                    <span className="text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-2 group-hover:text-gray-950">
                      →
                    </span>
                  </div>

                  <h4 className="mt-12 text-xl font-black">{title}</h4>

                  <p className="mt-4 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RENTAL PLANS ================= */}

          <div className="mt-16">
            <div className="mb-8">
              <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                Choose Your Duration
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-[-0.06em] sm:text-5xl">
                Your space.
                <span className="text-gray-600"> Your timeline.</span>
              </h3>
            </div>

            <div className="grid border border-white/[0.08] bg-[#101310] md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "SHORT STAY",
                  price: "₹899",
                  period: "/week",
                  text: "For events, temporary homes and short projects.",
                  tag: "FLEXIBLE",
                },
                {
                  number: "02",
                  title: "MONTHLY",
                  price: "₹2,499",
                  period: "/month",
                  text: "The most popular plan for modern renters.",
                  tag: "MOST POPULAR",
                },
                {
                  number: "03",
                  title: "LONG TERM",
                  price: "CUSTOM",
                  period: "",
                  text: "Designed for 6–24 month rental requirements.",
                  tag: "BEST VALUE",
                },
              ].map((plan) => (
                <div
                  key={plan.number}
                  className="group relative border-b border-white/[0.08] p-8 transition-all duration-700 hover:bg-orange-400 hover:text-gray-950 md:border-b-0 md:border-r last:md:border-r-0 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] text-gray-700 group-hover:text-gray-950/50">
                      {plan.number}
                    </span>

                    <span className="border border-white/10 px-3 py-1 text-[6px] font-black tracking-[0.2em] text-orange-400 group-hover:border-gray-950/20 group-hover:text-gray-950">
                      {plan.tag}
                    </span>
                  </div>

                  <h4 className="mt-12 text-[10px] font-black tracking-[0.3em]">
                    {plan.title}
                  </h4>

                  <div className="mt-5">
                    <span className="text-4xl font-black tracking-[-0.05em] text-orange-400 group-hover:text-gray-950">
                      {plan.price}
                    </span>

                    <span className="ml-2 text-[9px] text-gray-600 group-hover:text-gray-800/60">
                      {plan.period}
                    </span>
                  </div>

                  <p className="mt-5 max-w-xs text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {plan.text}
                  </p>

                  <div className="mt-8 h-px w-full bg-white/[0.08] group-hover:bg-gray-950/20" />

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[7px] font-black uppercase tracking-[0.2em]">
                      Rental Available
                    </span>

                    <span className="text-lg transition-transform duration-500 group-hover:translate-x-2">
                      ↗
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= TRUST / QUALITY ================= */}

          <div className="mt-16 border border-white/[0.08] bg-[#101310] p-8 sm:p-12 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  The RK Standard
                </p>

                <h3 className="mt-5 text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-6xl">
                  Furniture
                  <span className="block text-gray-600">you can trust.</span>
                </h3>
              </div>

              <div className="grid sm:grid-cols-2">
                {[
                  "Professionally cleaned",
                  "Quality checked",
                  "Safe & reliable delivery",
                  "Transparent rental pricing",
                  "Flexible rental duration",
                  "Customer support",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 border-b border-white/[0.07] py-5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-orange-400/30 text-[9px] font-black text-orange-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-xs font-bold text-gray-400">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= FINAL CTA ================= */}

          <div className="relative mt-5 overflow-hidden border border-orange-400/20 bg-[#101310] p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-32 text-[18rem] font-black leading-none text-white/[0.015]">
              RK
            </div>

            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-orange-400" />

                  <span className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                    Furniture Rental / 06
                  </span>
                </div>

                <h3 className="mt-6 text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                  Don't buy
                  <span className="text-gray-600"> furniture.</span>
                  <br />
                  <span className="text-orange-400">Rent the lifestyle.</span>
                </h3>

                <p className="mt-6 max-w-xl text-xs leading-7 text-gray-500">
                  From one premium sofa to a complete furnished home, RK Rental
                  makes premium living flexible, accessible and effortless.
                </p>
              </div>

              <Link
                to="/furniture-details"
                className="group flex shrink-0 items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-500 hover:scale-105 hover:bg-orange-300 hover:shadow-[0_0_50px_rgba(245,158,11,0.2)]"
              >
                Explore Furniture
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* ==================== FURNITURE SECTION 07 : BEDROOM COLLECTION ==================== */}

      <section
        id="bedroom-collection"
        className="relative overflow-hidden bg-[#050705] px-5 py-32 text-white sm:px-8 lg:px-14"
      >
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:90px_90px]" />

        <div className="pointer-events-none absolute -left-48 top-20 h-[650px] w-[650px] bg-orange-400/[0.06] blur-[180px]" />
        <div className="pointer-events-none absolute -right-48 bottom-0 h-[550px] w-[550px] bg-orange-400/[0.04] blur-[160px]" />

        <div className="relative mx-auto max-w-[1600px]">
          {/* ================= HEADER ================= */}

          <div className="flex flex-col justify-between gap-10 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
            <div>
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-16 bg-orange-400" />

                <span className="text-[9px] font-black uppercase tracking-[0.45em] text-orange-400">
                  07 / Furniture Collection
                </span>

                <span className="border border-white/10 px-3 py-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-500">
                  Bedroom Series
                </span>
              </div>

              <h2 className="text-6xl font-black leading-[0.76] tracking-[-0.09em] sm:text-8xl lg:text-[8.5rem]">
                SLEEP
                <span className="block text-gray-700">IN</span>
                <span className="text-orange-400">STYLE.</span>
              </h2>
            </div>

            <div className="max-w-lg">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  Complete Bedroom Rental
                </span>
              </div>

              <p className="text-sm leading-7 text-gray-500">
                Build a premium bedroom without purchasing every piece. Rent
                beds, side tables, mattresses and storage furniture together for
                a complete ready-to-live setup.
              </p>
            </div>
          </div>

          {/* ================= HERO PRODUCT ================= */}

          <div className="mt-12 grid gap-px bg-white/[0.08] lg:grid-cols-[1.25fr_0.75fr]">
            {/* IMAGE */}

            <div className="group relative min-h-[680px] overflow-hidden bg-[#101310]">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2200&q=90"
                alt="Premium bedroom furniture available for rent"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              {/* PRODUCT CODE */}

              <div className="absolute left-7 top-7 border border-white/20 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                  RK Rental
                </p>

                <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-400">
                  Bedroom Collection / FUR-007
                </p>
              </div>

              {/* STATUS */}

              <div className="absolute right-7 top-7 flex items-center gap-3 border border-orange-400/20 bg-black/40 px-5 py-3 backdrop-blur-xl">
                <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />

                <span className="text-[7px] font-black uppercase tracking-[0.25em] text-orange-400">
                  Ready To Move
                </span>
              </div>

              {/* CONTENT */}

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10 lg:p-14">
                <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
                  <div className="max-w-3xl">
                    <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                      Signature Bedroom Collection
                    </p>

                    <h3 className="mt-4 text-4xl font-black tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                      Premium
                      <span className="text-gray-400"> Bed Set</span>
                    </h3>

                    <p className="mt-5 max-w-2xl text-xs leading-7 text-gray-300">
                      A complete modern bedroom setup featuring a premium bed
                      frame, comfortable mattress, bedside tables and
                      coordinated storage furniture.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                      Starting From
                    </p>

                    <div className="mt-2 flex items-end gap-2">
                      <span className="text-5xl font-black tracking-[-0.06em] text-orange-400">
                        ₹2,999
                      </span>

                      <span className="mb-2 text-xs text-gray-500">/month</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ================= DETAILS ================= */}

            <div className="bg-[#101310]">
              <div className="border-b border-white/[0.08] p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Product Intelligence
                  </span>

                  <span className="font-mono text-[8px] text-orange-400">
                    FUR / 007
                  </span>
                </div>

                <h3 className="mt-8 text-3xl font-black tracking-[-0.06em]">
                  Your bedroom.
                  <span className="text-gray-600"> Fully furnished.</span>
                </h3>
              </div>

              <div className="grid sm:grid-cols-2">
                {[
                  ["Brand", "IKEA / Wakefit"],
                  ["Category", "Premium Bed Set"],
                  ["Bed Size", "King / Queen"],
                  ["Bed Material", "Solid Wood + Engineered Wood"],
                  ["Mattress", "Premium Orthopedic"],
                  ["Side Tables", "2 Included"],
                  ["Storage", "Optional Wardrobe"],
                  ["Finish", "Modern Walnut"],
                  ["Rental", "1 – 24 Months"],
                  ["Monthly", "₹2,999"],
                  ["Weekly", "₹1,099"],
                  ["Deposit", "₹3,000 Refundable"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`group border-b border-white/[0.07] p-6 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    }`}
                  >
                    <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600 group-hover:text-gray-800/60">
                      {label}
                    </p>

                    <p className="mt-3 text-sm font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= BEDROOM COMPONENTS ================= */}

          <div className="mt-16">
            <div className="mb-8 flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  Complete Setup
                </p>

                <h3 className="mt-3 text-3xl font-black tracking-[-0.06em] sm:text-5xl">
                  Everything you need.
                  <span className="text-gray-600"> Nothing unnecessary.</span>
                </h3>
              </div>

              <p className="max-w-md text-xs leading-6 text-gray-600">
                Select individual pieces or create a complete bedroom package
                according to your space and budget.
              </p>
            </div>

            <div className="grid border border-white/[0.08] lg:grid-cols-4">
              {[
                ["01", "BED FRAME", "King / Queen Size", "₹1,299/mo"],
                ["02", "MATTRESS", "Orthopedic Comfort", "₹899/mo"],
                ["03", "SIDE TABLE", "Pair Of 2", "₹399/mo"],
                ["04", "WARDROBE", "3 Door Storage", "₹1,499/mo"],
              ].map(([number, title, detail, price]) => (
                <div
                  key={number}
                  className="group relative overflow-hidden border-b border-white/[0.08] bg-[#101310] p-8 transition-all duration-700 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-10"
                >
                  <span className="absolute -right-5 -top-8 text-[8rem] font-black leading-none text-white/[0.025] group-hover:text-black/[0.07]">
                    {number}
                  </span>

                  <div className="relative">
                    <span className="text-[8px] font-black text-orange-400 group-hover:text-gray-950">
                      {number}
                    </span>

                    <h4 className="mt-12 text-xl font-black">{title}</h4>

                    <p className="mt-4 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                      {detail}
                    </p>

                    <div className="mt-8 border-t border-white/[0.08] pt-5 group-hover:border-gray-950/20">
                      <span className="text-lg font-black text-orange-400 group-hover:text-gray-950">
                        {price}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= SLEEP EXPERIENCE ================= */}

          <div className="mt-16 grid gap-px bg-white/[0.08] lg:grid-cols-[0.75fr_1.25fr]">
            <div className="bg-orange-400 p-8 text-gray-950 sm:p-12 lg:p-14">
              <p className="text-[8px] font-black uppercase tracking-[0.35em] text-gray-800/60">
                Bedroom Experience
              </p>

              <h3 className="mt-8 text-5xl font-black leading-[0.84] tracking-[-0.08em] sm:text-7xl">
                WAKE.
                <span className="block text-gray-800/25">REST.</span>
                <span className="block">REPEAT.</span>
              </h3>

              <p className="mt-9 max-w-md text-xs leading-7 text-gray-800/70">
                From moving into a new apartment to setting up a temporary home,
                RK Rental keeps your bedroom ready from day one.
              </p>
            </div>

            <div className="grid bg-[#101310] sm:grid-cols-2">
              {[
                ["01", "COMFORT", "Premium mattress and ergonomic support."],
                [
                  "02",
                  "STYLE",
                  "Modern furniture designed for contemporary rooms.",
                ],
                [
                  "03",
                  "FLEXIBILITY",
                  "Choose your rental period without ownership.",
                ],
                ["04", "CONVENIENCE", "Delivery and setup made simple."],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] p-8 transition-all duration-500 hover:bg-orange-400 hover:text-gray-950 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] text-gray-700 group-hover:text-gray-950/50">
                      {number}
                    </span>

                    <span className="text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-2 group-hover:text-gray-950">
                      →
                    </span>
                  </div>

                  <h4 className="mt-12 text-xl font-black">{title}</h4>

                  <p className="mt-4 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RENTAL DURATION ================= */}

          <div className="mt-16">
            <div className="mb-8">
              <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                Rental Duration
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-[-0.06em] sm:text-5xl">
                Stay for a week.
                <span className="text-gray-600"> Stay for a year.</span>
              </h3>
            </div>

            <div className="grid border border-white/[0.08] bg-[#101310] md:grid-cols-3">
              {[
                [
                  "01",
                  "SHORT STAY",
                  "₹1,099",
                  "/week",
                  "Ideal for temporary accommodation",
                ],
                [
                  "02",
                  "MONTHLY",
                  "₹2,999",
                  "/month",
                  "Most Popular Bedroom Plan",
                ],
                ["03", "LONG TERM", "CUSTOM", "", "Best value for 6–24 months"],
              ].map(([number, title, price, period, description]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] p-8 transition-all duration-700 hover:bg-orange-400 hover:text-gray-950 md:border-b-0 md:border-r last:md:border-r-0 sm:p-10"
                >
                  <span className="font-mono text-[8px] text-gray-700 group-hover:text-gray-950/50">
                    PLAN {number}
                  </span>

                  <h4 className="mt-12 text-[10px] font-black tracking-[0.3em]">
                    {title}
                  </h4>

                  <div className="mt-5">
                    <span className="text-4xl font-black text-orange-400 group-hover:text-gray-950">
                      {price}
                    </span>

                    <span className="ml-2 text-[9px] text-gray-600 group-hover:text-gray-800/60">
                      {period}
                    </span>
                  </div>

                  <p className="mt-5 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {description}
                  </p>

                  <div className="mt-8 h-px bg-white/[0.08] group-hover:bg-gray-950/20" />

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[7px] font-black uppercase tracking-[0.2em]">
                      Flexible Rental
                    </span>

                    <span className="text-lg transition-transform duration-500 group-hover:translate-x-2">
                      ↗
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= WHO IS IT FOR ================= */}

          <div className="mt-16">
            <div className="mb-8">
              <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                Perfect For
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-[-0.06em] sm:text-5xl">
                One bedroom.
                <span className="text-gray-600"> Many lifestyles.</span>
              </h3>
            </div>

            <div className="grid border border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "STUDENTS", "Affordable furniture for temporary stays."],
                ["02", "PROFESSIONALS", "Move into a ready furnished home."],
                [
                  "03",
                  "FAMILIES",
                  "Build a complete bedroom without buying everything.",
                ],
                [
                  "04",
                  "PROPERTY OWNERS",
                  "Furnish apartments quickly for tenants.",
                ],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="group border-b border-white/[0.08] bg-[#101310] p-8 transition-all duration-700 hover:bg-orange-400 hover:text-gray-950 lg:border-b-0 lg:border-r last:lg:border-r-0 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-orange-400 group-hover:text-gray-950">
                      +
                    </span>

                    <span className="font-mono text-[8px] text-gray-700 group-hover:text-gray-950/50">
                      {number}
                    </span>
                  </div>

                  <h4 className="mt-12 text-lg font-black">{title}</h4>

                  <p className="mt-4 text-[9px] leading-6 text-gray-600 group-hover:text-gray-800/70">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= QUALITY STANDARD ================= */}

          <div className="mt-16 border border-white/[0.08] bg-[#101310] p-8 sm:p-12 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                  RK Quality Standard
                </p>

                <h3 className="mt-5 text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-6xl">
                  Sleep
                  <span className="block text-gray-600">with confidence.</span>
                </h3>
              </div>

              <div className="grid sm:grid-cols-2">
                {[
                  "Professionally cleaned",
                  "Quality inspected",
                  "Secure delivery",
                  "Transparent pricing",
                  "Flexible duration",
                  "Responsive support",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 border-b border-white/[0.07] py-5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-orange-400/30 text-[8px] font-black text-orange-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-xs font-bold text-gray-400">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= FINAL CTA ================= */}

          <div className="relative mt-5 overflow-hidden border border-orange-400/20 bg-[#101310] p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 text-[18rem] font-black leading-none text-white/[0.015]">
              07
            </div>

            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-orange-400" />

                  <span className="text-[8px] font-black uppercase tracking-[0.35em] text-orange-400">
                    Bedroom Furniture Rental
                  </span>
                </div>

                <h3 className="mt-6 text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                  Build your
                  <span className="text-gray-600"> dream room.</span>
                  <br />
                  <span className="text-orange-400">Without buying it.</span>
                </h3>

                <p className="mt-6 max-w-xl text-xs leading-7 text-gray-500">
                  Choose premium bedroom furniture, select your rental period
                  and let RK Rental handle the rest.
                </p>
              </div>

              <button
                type="button"
                className="group flex min-w-[245px] items-center justify-between gap-8 bg-orange-400 px-7 py-5 text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_70px_rgba(255,165,0,0.18)]"
              >
                <span className="text-[9px] font-black uppercase tracking-[0.25em]">
                  Explore Bedroom
                </span>

                <span className="flex h-12 w-12 items-center justify-center bg-gray-950 text-xl text-orange-400 transition-transform duration-500 group-hover:translate-x-2">
                  ↗
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FurnitureRental;
