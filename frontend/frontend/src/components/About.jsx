// About.jsx

import React from "react";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";

const About = () => {
  return (
    <>
    <section className="relative overflow-hidden bg-[#f7f8f4] px-6 py-20 sm:px-10 lg:px-16">
      {/* Background */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-lime-200/30 blur-3xl" />
      <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

        {/* LEFT */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-orange-400" />
            <span className="text-sm font-semibold text-gray-700">
              Welcome to RK Rental
            </span>
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-[-0.045em] text-gray-950 sm:text-6xl lg:text-7xl">
            Rent smarter.
            <span className="block text-orange-400">Live better.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">
            We’re building a simpler way to rent the things you need.
            From premium homes and cars to bikes and equipment, RK Rental
            brings everything together in one seamless experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "Verified listings",
              "Transparent pricing",
              "Easy booking",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                {item}
              </div>
            ))}
          </div>

          <button className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gray-950 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-lime-600">
            Explore RK Rental
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-1">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90"
              alt="Modern rental home"
              className="h-[560px] w-full object-cover transition-transform duration-700 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Bottom Card */}
            <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/20 bg-white/15 p-5 backdrop-blur-xl">
              <div className="flex items-end justify-between gap-5">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                    The RK Rental Promise
                  </p>

                  <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Quality rentals,
                    <br />
                    without the hassle.
                  </h2>
                </div>

                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-400 text-gray-950 sm:flex">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating Stats Card */}
          <div className="absolute -left-5 top-10 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl sm:-left-8">
            <p className="text-2xl font-black text-gray-950">10K+</p>
            <p className="text-xs font-medium text-gray-500">
              Happy renters
            </p>
          </div>

          {/* Decorative Element */}
          <div className="absolute -bottom-8 -right-8 -z-10 h-32 w-32 rounded-full border-[18px] border-orange-300/50" />
        </div>
      </div>
    </section>

<section className="relative overflow-hidden bg-white px-6 py-24 sm:px-10 lg:px-16">
  <div className="mx-auto max-w-7xl">

    {/* Top Content */}
    <div className="grid items-end gap-8 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
          Why RK Rental
        </p>

        <h2 className="max-w-xl text-4xl font-black leading-[1.05] tracking-[-0.04em] text-gray-950 sm:text-5xl lg:text-6xl">
          We don't just rent.
          <span className="block text-gray-400">
            We create confidence.
          </span>
        </h2>
      </div>

      <div className="lg:pb-2">
        <p className="max-w-2xl text-lg leading-8 text-gray-500">
          Renting should feel effortless. RK Rental combines trusted
          listings, transparent experiences and modern technology to make
          every rental feel simple, safe and worth your time.
        </p>
      </div>
    </div>

    {/* Main Feature Grid */}
    <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

      {/* Card 01 */}
      <div className="group relative min-h-[330px] overflow-hidden rounded-[2rem] bg-gray-950 p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-400 text-xl font-black text-gray-950">
          01
        </div>

        <div className="absolute right-6 top-6 text-5xl font-black text-white/5">
          TRUST
        </div>

        <div className="absolute bottom-7 left-7 right-7">
          <h3 className="text-2xl font-bold text-white">
            Built on Trust
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Every experience starts with reliability. We focus on verified
            listings and a rental journey you can depend on.
          </p>

          <div className="mt-5 h-px w-12 bg-orange-400 transition-all duration-500 group-hover:w-full" />
        </div>
      </div>

      {/* Card 02 */}
      <div className="group relative min-h-[330px] overflow-hidden rounded-[2rem] border border-gray-200 bg-[#f5f7f2] p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-black text-gray-950 shadow-sm">
          02
        </div>

        <div className="absolute right-6 top-6 text-5xl font-black text-gray-900/5">
          SIMPLE
        </div>

        <div className="absolute bottom-7 left-7 right-7">
          <h3 className="text-2xl font-bold text-gray-950">
            Radically Simple
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            No unnecessary complexity. Search, compare, choose and book
            without getting lost in the process.
          </p>

          <div className="mt-5 h-px w-12 bg-gray-950 transition-all duration-500 group-hover:w-full" />
        </div>
      </div>

      {/* Card 03 */}
      <div className="group relative min-h-[330px] overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-950 text-xl font-black text-white">
          03
        </div>

        <div className="absolute right-6 top-6 text-5xl font-black text-gray-900/5">
          CHOICE
        </div>

        <div className="absolute bottom-7 left-7 right-7">
          <h3 className="text-2xl font-bold text-gray-950">
            More Possibilities
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Homes, cars, bikes and equipment — one platform designed around
            everything you may need to rent.
          </p>

          <div className="mt-5 h-px w-12 bg-orange-400 transition-all duration-500 group-hover:w-full" />
        </div>
      </div>

      {/* Card 04 */}
      <div className="group relative min-h-[330px] overflow-hidden rounded-[2rem] bg-orange-400 p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-950 text-xl font-black text-white">
          04
        </div>

        <div className="absolute right-5 top-4 text-5xl font-black text-gray-950/10">
          FUTURE
        </div>

        <div className="absolute bottom-7 left-7 right-7">
          <h3 className="text-2xl font-bold text-gray-950">
            Made for What's Next
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-800/70">
            We're building a rental ecosystem that gets smarter, faster
            and better with every experience.
          </p>

          <div className="mt-5 h-px w-12 bg-gray-950 transition-all duration-500 group-hover:w-full" />
        </div>
      </div>
    </div>

    {/* Bottom Statement */}
    <div className="mt-16 flex flex-col justify-between gap-8 border-t border-gray-200 pt-8 sm:flex-row sm:items-center">
      <p className="max-w-2xl text-2xl font-semibold leading-snug tracking-tight text-gray-950 sm:text-3xl">
        “The best rental experience is the one that makes you forget
        you’re renting.”
      </p>

      <div className="flex shrink-0 items-center gap-3">
        <div className="h-3 w-3 rounded-full bg-orange-400" />
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500">
          The RK Standard
        </span>
      </div>
    </div>

  </div>
</section>

<section className="relative overflow-hidden bg-[#111310] px-6 py-24 text-white sm:px-10 lg:px-16">
  <div className="mx-auto max-w-7xl">

    {/* Section Header */}
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
          Our Story
        </p>

        <h2 className="max-w-lg text-4xl font-black leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
          Born from a simple idea.
          <span className="block text-orange-400">
            Built for everyone.
          </span>
        </h2>
      </div>

      <div className="lg:pt-10">
        <p className="max-w-2xl text-lg leading-8 text-gray-400">
          RK Rental started with one belief: renting should be as easy as
          buying. Too many rental experiences are complicated, uncertain and
          time-consuming. We decided to build something different — a
          modern rental platform where people can discover, compare and
          book with confidence.
        </p>
      </div>
    </div>

    {/* Story Layout */}
    <div className="mt-16 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">

      {/* Image */}
      <div className="group relative min-h-[560px] overflow-hidden rounded-[2.5rem]">
        <img
          src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=90"
          alt="Modern rental lifestyle"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Image Content */}
        <div className="absolute bottom-8 left-8 right-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            Our Beginning
          </p>

          <h3 className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
            Turning everyday renting into an experience people love.
          </h3>
        </div>
      </div>

      {/* Mission Content */}
      <div className="grid gap-6">

        {/* Mission */}
        <div className="rounded-[2.5rem] bg-orange-400 p-8 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black uppercase tracking-[0.2em] text-gray-950">
              Our Mission
            </span>

            <span className="text-3xl text-gray-950">↗</span>
          </div>

          <h3 className="mt-16 text-3xl font-black leading-tight text-gray-950 sm:text-4xl">
            Make renting
            <br />
            remarkably easy.
          </h3>

          <p className="mt-5 text-base leading-7 text-gray-900/70">
            We bring technology, trust and great design together to remove
            the friction from renting. Our goal is simple: give every
            renter a faster, safer and more enjoyable way to find exactly
            what they need.
          </p>
        </div>

        {/* Vision */}
        <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black uppercase tracking-[0.2em] text-orange-400">
              Our Vision
            </span>

            <span className="text-3xl text-orange-400">✦</span>
          </div>

          <h3 className="mt-10 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Become the world’s
            <br />
            most trusted rental ecosystem.
          </h3>

          <p className="mt-5 text-base leading-7 text-gray-400">
            We’re not building just another rental website. We’re creating
            a global ecosystem where people can access more, own less and
            experience life on their terms.
          </p>
        </div>
      </div>
    </div>

    {/* Values */}
    <div className="mt-16 grid border-y border-white/10 sm:grid-cols-3">

      <div className="border-b border-white/10 px-6 py-8 sm:border-b-0 sm:border-r">
        <p className="text-3xl font-black text-orange-400">01</p>
        <h4 className="mt-4 text-lg font-bold">People First</h4>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          Every decision starts with the people using our platform.
        </p>
      </div>

      <div className="border-b border-white/10 px-6 py-8 sm:border-b-0 sm:border-r">
        <p className="text-3xl font-black text-orange-400">02</p>
        <h4 className="mt-4 text-lg font-bold">Trust Always</h4>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          Transparency and reliability are at the heart of every rental.
        </p>
      </div>

      <div className="px-6 py-8">
        <p className="text-3xl font-black text-orange-400">03</p>
        <h4 className="mt-4 text-lg font-bold">Think Bigger</h4>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          We continuously push rental experiences toward a better future.
        </p>
      </div>

    </div>

  </div>
</section>

<section className="relative overflow-hidden bg-[#f7f8f4] px-6 py-24 sm:px-10 lg:px-16">
  <div className="mx-auto max-w-7xl">

    {/* Header */}
    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
          The RK Experience
        </p>

        <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.04em] text-gray-950 sm:text-5xl lg:text-6xl">
          From search to
          <span className="text-orange-400"> doorstep.</span>
          <br />
          It just works.
        </h2>
      </div>

      <p className="max-w-md text-base leading-7 text-gray-500 lg:pb-1">
        We designed every step of the rental journey to remove unnecessary
        friction and give you complete confidence from the moment you start
        searching until your rental is in your hands.
      </p>
    </div>

    {/* Process */}
    <div className="relative mt-16">

      {/* Connecting Line */}
      <div className="absolute left-[8%] right-[8%] top-14 hidden h-px bg-gray-200 lg:block" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Step 01 */}
        <div className="group relative rounded-[2rem] border border-gray-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-lime-300 hover:shadow-xl">
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-lg font-black text-white transition-all duration-300 group-hover:bg-lime-400 group-hover:text-gray-950">
            01
          </div>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Discover
          </p>

          <h3 className="mt-3 text-2xl font-bold text-gray-950">
            Find what fits you
          </h3>

          <p className="mt-4 text-sm leading-6 text-gray-500">
            Explore a growing collection of quality rentals with powerful
            search and smart filters that help you find the right option
            faster.
          </p>

          <div className="mt-7 flex items-center gap-2 text-sm font-bold text-gray-950">
            Browse freely
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>

        {/* Step 02 */}
        <div className="group relative rounded-[2rem] border border-gray-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-lime-300 hover:shadow-xl">
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-lg font-black text-white transition-all duration-300 group-hover:bg-lime-400 group-hover:text-gray-950">
            02
          </div>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Compare
          </p>

          <h3 className="mt-3 text-2xl font-bold text-gray-950">
            Choose with confidence
          </h3>

          <p className="mt-4 text-sm leading-6 text-gray-500">
            See the details that matter — pricing, features, availability
            and more — so you can make a decision without second-guessing.
          </p>

          <div className="mt-7 flex items-center gap-2 text-sm font-bold text-gray-950">
            Make the right choice
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>

        {/* Step 03 */}
        <div className="group relative rounded-[2rem] border border-gray-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-lime-300 hover:shadow-xl">
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-950 text-lg font-black text-white transition-all duration-300 group-hover:bg-lime-400 group-hover:text-gray-950">
            03
          </div>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Book
          </p>

          <h3 className="mt-3 text-2xl font-bold text-gray-950">
            Reserve in moments
          </h3>

          <p className="mt-4 text-sm leading-6 text-gray-500">
            A streamlined booking experience keeps things clear, quick and
            straightforward — no unnecessary steps or confusing processes.
          </p>

          <div className="mt-7 flex items-center gap-2 text-sm font-bold text-gray-950">
            Book without stress
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>

        {/* Step 04 */}
        <div className="group relative overflow-hidden rounded-[2rem] bg-gray-950 p-7 text-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-400/20 blur-2xl" />

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-400 text-lg font-black text-gray-950">
            04
          </div>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Enjoy
          </p>

          <h3 className="mt-3 text-2xl font-bold text-white">
            Make it yours
          </h3>

          <p className="mt-4 text-sm leading-6 text-gray-400">
            Pick up, move in or get started. Your rental is ready for the
            experience you had in mind.
          </p>

          <div className="mt-7 flex items-center gap-2 text-sm font-bold text-orange-400">
            Start your experience
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>

      </div>
    </div>

    {/* Bottom Highlight */}
    <div className="mt-8 overflow-hidden rounded-[2rem] bg-orange-400 px-7 py-8 sm:px-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-950/60">
            Simple by design
          </p>

          <h3 className="mt-2 text-2xl font-black tracking-tight text-gray-950 sm:text-3xl">
            Less time figuring things out.
            <span className="block sm:inline"> More time enjoying them.</span>
          </h3>
        </div>

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-950 text-2xl text-white">
          →
        </div>
      </div>
    </div>

  </div>
</section>

<section className="relative overflow-hidden bg-[#0b0d0b] px-6 py-28 text-white sm:px-10 lg:px-16">
  {/* Ambient Background */}
  <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[140px]" />
  <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[140px]" />

  <div className="relative mx-auto max-w-7xl">

    {/* Header */}
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
      <div>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-orange-400" />
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
            Why we're different
          </p>
        </div>

        <h2 className="max-w-2xl text-5xl font-black leading-[0.98] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
          Built different.
          <span className="block text-gray-500">
            Designed better.
          </span>
        </h2>
      </div>

      <div className="lg:pb-2">
        <p className="max-w-xl text-lg leading-8 text-gray-400">
          The rental industry has been waiting for a better experience.
          RK Rental brings together premium design, thoughtful technology
          and a people-first mindset to create a platform that feels
          completely different from traditional rental marketplaces.
        </p>
      </div>
    </div>

    {/* Large Feature Showcase */}
    <div className="mt-20 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">

      {/* Main Feature */}
      <div className="group relative min-h-[620px] overflow-hidden rounded-[3rem]">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90"
          alt="Premium rental experience"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        {/* Floating Number */}
        <div className="absolute right-8 top-8 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm font-black backdrop-blur-xl">
          01
        </div>

        {/* Content */}
        <div className="absolute bottom-8 left-8 right-8 sm:bottom-10 sm:left-10 sm:right-10">
          <div className="mb-5 inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-lime-300 backdrop-blur-md">
            Experience first
          </div>

          <h3 className="max-w-3xl text-4xl font-black leading-[1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Renting should feel
            <span className="text-orange-400"> premium.</span>
          </h3>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg">
            From the first search to the final handover, every interaction
            is designed to feel intuitive, polished and effortless. Because
            a great rental experience is about more than the property —
            it's about how the entire journey makes you feel.
          </p>
        </div>
      </div>

      {/* Right Feature Stack */}
      <div className="grid gap-6">

        {/* Feature 02 */}
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-[#171a16] p-8 transition-all duration-500 hover:bg-[#1d211c] sm:p-10">
          <div className="flex items-start justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-400 text-lg font-black text-gray-950">
              02
            </div>

            <span className="text-3xl text-white/20 transition-colors duration-300 group-hover:text-orange-400">
              ↗
            </span>
          </div>

          <div className="mt-16">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              Trust by design
            </p>

            <h3 className="mt-3 text-3xl font-black tracking-tight text-white">
              Transparency
              <br />
              at every step.
            </h3>

            <p className="mt-4 text-sm leading-6 text-gray-500">
              Clear information, straightforward pricing and a rental
              experience designed to eliminate unpleasant surprises.
            </p>
          </div>
        </div>

        {/* Feature 03 */}
        <div className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:border-orange-400/30 hover:bg-white/[0.06] sm:p-10">
          <div className="flex items-start justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 text-lg font-black text-white">
              03
            </div>

            <span className="text-3xl text-white/20 transition-colors duration-300 group-hover:text-orange-400">
              ✦
            </span>
          </div>

          <div className="mt-16">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              Technology meets people
            </p>

            <h3 className="mt-3 text-3xl font-black tracking-tight text-white">
              Smart technology.
              <br />
              Human experience.
            </h3>

            <p className="mt-4 text-sm leading-6 text-gray-500">
              Technology handles the complexity behind the scenes while
              people stay at the center of the experience.
            </p>
          </div>
        </div>

      </div>
    </div>

    {/* Feature Marquee */}
    <div className="mt-6 overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03]">
      <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">

        <div className="p-8 sm:p-9">
          <p className="text-4xl font-black tracking-tight text-orange-400">
            24/7
          </p>
          <p className="mt-2 text-sm font-medium text-gray-500">
            Always-on digital experience
          </p>
        </div>

        <div className="p-8 sm:p-9">
          <p className="text-4xl font-black tracking-tight text-white">
            100%
          </p>
          <p className="mt-2 text-sm font-medium text-gray-500">
            Designed around renters
          </p>
        </div>

        <div className="p-8 sm:p-9">
          <p className="text-4xl font-black tracking-tight text-white">
            01
          </p>
          <p className="mt-2 text-sm font-medium text-gray-500">
            Unified rental ecosystem
          </p>
        </div>

        <div className="p-8 sm:p-9">
          <p className="text-4xl font-black tracking-tight text-orange-400">
            ∞
          </p>
          <p className="mt-2 text-sm font-medium text-gray-500">
            Possibilities ahead
          </p>
        </div>

      </div>
    </div>

    {/* Closing Statement */}
    <div className="mt-20 flex flex-col gap-8 border-t border-white/10 pt-12 lg:flex-row lg:items-end lg:justify-between">
      <h3 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
        We're not trying to make renting
        <span className="text-orange-400"> slightly better.</span>
        <br className="hidden sm:block" />
        We're building what renting should be.
      </h3>

      <div className="flex shrink-0 items-center gap-3">
        <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_20px_rgba(163,230,53,0.7)]" />
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
          RK Rental
        </span>
      </div>
    </div>

  </div>
</section>

<section className="relative overflow-hidden bg-[#f7f8f4] px-6 py-28 sm:px-10 lg:px-16">
  {/* Decorative Background */}
  <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-orange-300/30 blur-[120px]" />
  <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-200/30 blur-[120px]" />

  <div className="relative mx-auto max-w-7xl">

    {/* Main CTA */}
    <div className="relative overflow-hidden rounded-[3rem] bg-gray-950 px-7 py-16 shadow-2xl sm:px-12 sm:py-20 lg:px-20 lg:py-24">

      {/* Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-400/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />

      {/* Decorative Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

        {/* Left */}
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-400/20 bg-orange-400/10 px-5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_15px_rgba(163,230,53,0.8)]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
              The future starts here
            </span>
          </div>

          <h2 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
            Ready to rent
            <span className="block text-orange-400">better?</span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400 sm:text-xl">
            Whether you're looking for your next home, your next ride or
            something you simply need for a while — RK Rental is here to
            make the experience easier, smarter and more enjoyable.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button className="group inline-flex items-center justify-center gap-4 rounded-full bg-orange-400 px-7 py-4 text-sm font-black text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_40px_rgba(163,230,53,0.25)]">
              Explore Rentals

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-950 text-lg text-white transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </button>

            <button className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10">
              Become a Rental Partner
            </button>
          </div>
        </div>

        {/* Right Stats / Promise */}
        <div className="lg:pl-8">

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-8">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
              Our promise
            </p>

            <p className="mt-6 text-2xl font-bold leading-tight text-white sm:text-3xl">
              More access.
              <br />
              Less ownership.
              <br />
              <span className="text-orange-400">More possibilities.</span>
            </p>

            <div className="my-7 h-px bg-white/10" />

            <div className="space-y-5">

              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-400 text-sm font-black text-gray-950">
                  ✓
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Quality you can trust
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    A platform built around better rental experiences.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-black text-white">
                  ✓
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Experiences that matter
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Designed to make every interaction feel effortless.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-black text-white">
                  ✓
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    A vision without limits
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Building a rental ecosystem ready for the world.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom Brand Line */}
      <div className="relative z-10 mt-16 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-400 text-sm font-black text-gray-950">
            RK
          </div>

          <span className="text-sm font-bold tracking-tight text-white">
            RK Rental
          </span>
        </div>

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-600">
          Rent less ordinary.
        </p>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            Built for what's next
          </span>
        </div>

      </div>
    </div>

    {/* Final Statement */}
    <div className="mt-16 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400">
        RK Rental
      </p>

      <h3 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-[-0.03em] text-gray-950 sm:text-4xl lg:text-5xl">
        The world is moving from
        <span className="text-orange-600"> owning everything</span>
        <br className="hidden sm:block" />
        to
        <span className="text-orange-600"> experiencing more.</span>
      </h3>

      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-500">
        And RK Rental is here to make that transition beautifully simple.
      </p>
    </div>

  </div>
</section>
</>
  );
};

export default About;