import { useEffect, useState } from "react";

export default function Testimonials() {
  const [activeReview, setActiveReview] = useState(0);

  const reviews = [
    {
      name: "Aarav Sharma",
      city: "Delhi, India",
      rating: 5,
      category: "Car Rental",
      message:
        "RK Rental made my entire trip effortless. The car was clean, premium and delivered exactly on time.",
      initials: "AS",
    },
    {
      name: "Ananya Verma",
      city: "Mumbai, India",
      rating: 5,
      category: "Bike Rental",
      message:
        "The bike quality was amazing and the booking process was extremely smooth. I will definitely rent again.",
      initials: "AV",
    },
    {
      name: "Rohan Mehta",
      city: "Bangalore, India",
      rating: 5,
      category: "House Rental",
      message:
        "Finding a good rental house was never this easy. Everything was transparent and exactly as shown.",
      initials: "RM",
    },
    {
      name: "Priya Singh",
      city: "Pune, India",
      rating: 4,
      category: "Furniture",
      message:
        "I rented furniture for my new apartment and the whole experience was convenient and affordable.",
      initials: "PS",
    },
    {
      name: "Kabir Kapoor",
      city: "Gurgaon, India",
      rating: 5,
      category: "Luxury Car",
      message:
        "The premium car collection is impressive. The vehicle looked even better than the pictures.",
      initials: "KK",
    },
    {
      name: "Meera Joshi",
      city: "Jaipur, India",
      rating: 5,
      category: "Bike Rental",
      message:
        "Perfect bike for my weekend trip. Great condition, fair pricing and excellent service.",
      initials: "MJ",
    },
    {
      name: "Aditya Rao",
      city: "Hyderabad, India",
      rating: 5,
      category: "Car Rental",
      message:
        "From booking to returning the car, everything was simple and completely hassle free.",
      initials: "AR",
    },
    {
      name: "Simran Kaur",
      city: "Chandigarh, India",
      rating: 5,
      category: "House Rental",
      message:
        "The property details were accurate and the rental process was much faster than I expected.",
      initials: "SK",
    },
    {
      name: "Vikram Malhotra",
      city: "Kolkata, India",
      rating: 4,
      category: "Furniture",
      message:
        "Excellent option when you need furniture temporarily. Good quality and very convenient service.",
      initials: "VM",
    },
    {
      name: "Ishita Patel",
      city: "Ahmedabad, India",
      rating: 5,
      category: "Car Rental",
      message:
        "RK Rental feels completely different from normal rental platforms. Everything feels modern and premium.",
      initials: "IP",
    },
  ];

  /* ===============================
     AUTO CHANGE EVERY 3 SECONDS
     =============================== */

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const review = reviews[activeReview];

  return (
    <>
      {/* =====================================================
          TESTIMONIALS — SECTION 01
          LEFT CONTENT + RIGHT AUTO CHANGING REVIEW CARD
          ===================================================== */}

      <section className="relative min-h-screen overflow-hidden bg-[#050705] text-white">
        {/* BACKGROUND GLOW */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(163,230,53,0.10),transparent_32%)]" />

        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-orange-400/[0.025] blur-[150px]" />

        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-orange-400/[0.025] blur-[160px]" />

        {/* GRID */}

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:70px_70px]" />

        {/* =====================================================
            MAIN
            ===================================================== */}

        <div className="relative mx-auto flex min-h-screen max-w-[1700px] items-center px-5 py-20 sm:px-8 lg:px-12">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* =================================================
                LEFT SIDE CONTENT
                ================================================= */}

            <div className="max-w-xl">
              {/* LABEL */}

              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  RK Rental / Reviews
                </span>
              </div>

              {/* HEADING — NORMAL SIZE */}

              <h1 className="text-5xl font-black leading-[0.9] tracking-[-0.07em] sm:text-6xl">
                PEOPLE
                <span className="block text-gray-600">LOVE THE</span>
                <span className="block text-orange-400">EXPERIENCE.</span>
              </h1>

              {/* DESCRIPTION */}

              <p className="mt-7 max-w-md text-xs leading-7 text-gray-500">
                Real experiences from people who rented cars, bikes, houses and
                furniture through RK Rental. Every review represents a real
                rental journey.
              </p>

              {/* STATS */}

              <div className="mt-10 grid max-w-md grid-cols-3 border-y border-white/[0.07] py-6">
                <div>
                  <p className="text-2xl font-black text-white">4.9</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-700">
                    Average Rating
                  </p>
                </div>

                <div className="border-l border-white/[0.07] pl-5">
                  <p className="text-2xl font-black text-white">10K+</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-700">
                    Happy Renters
                  </p>
                </div>

                <div className="border-l border-white/[0.07] pl-5">
                  <p className="text-2xl font-black text-white">98%</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-700">
                    Recommend Us
                  </p>
                </div>
              </div>

              {/* CATEGORY TAGS */}

              <div className="mt-8 flex flex-wrap gap-2">
                {["Cars", "Bikes", "Houses", "Furniture"].map((item) => (
                  <span
                    key={item}
                    className="border border-white/[0.07] px-4 py-2 text-[7px] font-black uppercase tracking-[0.18em] text-gray-600 transition-all duration-300 hover:border-orange-400/30 hover:text-orange-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* =================================================
                RIGHT SIDE — REVIEW BOX
                ================================================= */}

            <div className="relative">
              {/* SMALL TOP INFO */}

              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />

                  <span className="font-mono text-[7px] uppercase tracking-[0.3em] text-gray-600">
                    Live Customer Review
                  </span>
                </div>

                <span className="font-mono text-[8px] text-gray-700">
                  {String(activeReview + 1).padStart(2, "0")} / 10
                </span>
              </div>

              {/* =================================================
                  MAIN CARD
                  ================================================= */}

              <div
                key={activeReview}
                className="relative min-h-[500px] overflow-hidden border border-white/[0.09] bg-[#090b09] p-6 shadow-[0_40px_120px_rgba(0,0,0,0.55)] transition-all duration-700 sm:p-9 lg:p-12"
              >
                {/* CARD GLOW */}

                <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-orange-400/[0.05] blur-[80px]" />

                {/* BIG QUOTE */}

                <div className="absolute right-8 top-3 text-[150px] font-black leading-none text-orange-400/[0.035]">
                  “
                </div>

                {/* USER */}

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center bg-orange-400 text-sm font-black text-gray-950">
                      {review.initials}
                    </div>

                    <div>
                      <h2 className="text-sm font-black">{review.name}</h2>

                      <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                        {review.city}
                      </p>
                    </div>
                  </div>

                  {/* CATEGORY */}

                  <div className="hidden border border-orange-400/20 px-3 py-2 sm:block">
                    <p className="text-[6px] font-black uppercase tracking-[0.2em] text-orange-400">
                      {review.category}
                    </p>
                  </div>
                </div>

                {/* MOBILE CATEGORY */}

                <div className="mt-5 inline-block border border-orange-400/20 px-3 py-2 sm:hidden">
                  <p className="text-[6px] font-black uppercase tracking-[0.2em] text-orange-400">
                    {review.category}
                  </p>
                </div>

                {/* STARS */}

                <div className="relative mt-10 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={`text-xl ${
                        index < review.rating
                          ? "text-orange-400"
                          : "text-gray-800"
                      }`}
                    >
                      ★
                    </span>
                  ))}

                  <span className="ml-3 font-mono text-[8px] text-gray-600">
                    {review.rating}.0 / 5
                  </span>
                </div>

                {/* REVIEW MESSAGE */}

                <div className="relative mt-8">
                  <p className="text-2xl font-bold leading-relaxed tracking-[-0.03em] text-gray-200 sm:text-3xl lg:text-[34px]">
                    “{review.message}”
                  </p>
                </div>

                {/* VERIFIED */}

                <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-white/[0.06] pt-5 sm:left-9 sm:right-9 lg:left-12 lg:right-12">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center bg-orange-400 text-[8px] font-black text-gray-950">
                      ✓
                    </span>

                    <div>
                      <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-500">
                        Verified Renter
                      </p>

                      <p className="mt-1 text-[6px] text-gray-700">
                        Genuine RK Rental Experience
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[7px] text-gray-700">
                    RK / REVIEW
                  </span>
                </div>
              </div>

              {/* =================================================
                  DOT CONTROLS
                  ================================================= */}

              <div className="mt-5 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {reviews.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveReview(index)}
                      className={`h-1 transition-all duration-500 ${
                        activeReview === index
                          ? "w-8 bg-orange-400"
                          : "w-2 bg-gray-800 hover:bg-gray-600"
                      }`}
                    />
                  ))}
                </div>

                <p className="font-mono text-[7px] uppercase tracking-[0.25em] text-gray-700">
                  Auto changing / 03 sec
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
    TESTIMONIALS — SECTION 02
    10 REVIEW CARDS / AUTO SLIDE / LEFT-RIGHT SCROLL
    ========================================================= */}

      <section className="relative overflow-hidden bg-[#070907] py-24 text-white sm:py-28">
        {/* BACKGROUND */}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(163,230,53,0.06),transparent_30%),radial-gradient(circle_at_80%_50%,rgba(163,230,53,0.04),transparent_30%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:70px_70px]" />

        <div className="relative mx-auto max-w-[1700px] px-5 sm:px-8 lg:px-12">
          {/* =====================================================
        HEADER
        ===================================================== */}

          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  Customer Stories / 02
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.06em] sm:text-5xl lg:text-6xl">
                WHAT OUR
                <span className="ml-3 text-gray-600">RENTERS SAY.</span>
              </h2>

              <p className="mt-5 max-w-xl text-xs leading-6 text-gray-600">
                Honest experiences from our rental community. Scroll through the
                stories or let RK Rental automatically take you to the next one.
              </p>
            </div>

            {/* =====================================================
          RIGHT HEADER INFO
          ===================================================== */}

            <div className="flex items-center gap-6">
              <div>
                <p className="text-right text-[7px] font-black uppercase tracking-[0.25em] text-gray-700">
                  Customer Reviews
                </p>

                <p className="mt-2 text-right text-2xl font-black text-orange-400">
                  10+
                </p>
              </div>

              <div className="h-12 w-px bg-white/[0.08]" />

              <div>
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-700">
                  Average
                </p>

                <p className="mt-2 flex items-center gap-2 text-2xl font-black">
                  4.9
                  <span className="text-sm text-orange-400">★</span>
                </p>
              </div>
            </div>
          </div>

          {/* =====================================================
        HORIZONTAL CAROUSEL
        ===================================================== */}

          <div className="relative">
            {/* LEFT BUTTON */}

            <button
              type="button"
              onClick={() => {
                const slider = document.getElementById(
                  "testimonial-review-slider",
                );

                slider?.scrollBy({
                  left: -390,
                  behavior: "smooth",
                });
              }}
              className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 -translate-x-1/2 items-center justify-center border border-white/10 bg-[#0b0d0b] text-lg text-white shadow-2xl transition-all duration-300 hover:border-orange-400/50 hover:bg-orange-400 hover:text-gray-950 xl:flex"
            >
              ←
            </button>

            {/* RIGHT BUTTON */}

            <button
              type="button"
              onClick={() => {
                const slider = document.getElementById(
                  "testimonial-review-slider",
                );

                slider?.scrollBy({
                  left: 390,
                  behavior: "smooth",
                });
              }}
              className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 translate-x-1/2 items-center justify-center border border-white/10 bg-[#0b0d0b] text-lg text-white shadow-2xl transition-all duration-300 hover:border-orange-400/50 hover:bg-orange-400 hover:text-gray-950 xl:flex"
            >
              →
            </button>

            {/* =====================================================
          CARDS
          ===================================================== */}

            <div
              id="testimonial-review-slider"
              className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {/* =================================================
            CARD 01
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    01
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "The car was exactly as shown on the website. Everything from
                  booking to return was completely smooth and professional."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    AS
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Aarav Sharma</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Delhi • Car Rental
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 02
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    02
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "I rented a bike for my weekend trip. The bike was clean,
                  powerful and delivered right on time. Amazing experience."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    AV
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Ananya Verma</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Mumbai • Bike Rental
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 03
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    03
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "The house looked exactly like the pictures. Pricing was
                  transparent and the entire rental process was very easy."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    RM
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Rohan Mehta</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Bangalore • House Rental
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 04
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    04
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ☆
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "I needed furniture temporarily for my apartment. The quality
                  was great and renting was much easier than buying everything."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    PS
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Priya Singh</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Pune • Furniture
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 05
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    05
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "The premium car collection is impressive. Booking was quick
                  and the vehicle quality was absolutely worth the price."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    KK
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Kabir Kapoor</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Gurgaon • Luxury Car
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 06
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    06
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "The bike was in excellent condition and the pricing was
                  completely transparent. Perfect for a short trip."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    MJ
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Meera Joshi</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Jaipur • Bike Rental
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 07
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    07
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "I booked a car for a family trip and everything went
                  perfectly. No hidden surprises and excellent support."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    AR
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Aditya Rao</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Hyderabad • Car Rental
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 08
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    08
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "The property information was detailed and accurate. I found
                  exactly what I was looking for without wasting time."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    SK
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Simran Kaur</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Chandigarh • House Rental
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 09
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    09
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ☆
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "Great solution for temporary furniture needs. The products
                  looked premium and the rental process was very convenient."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    VM
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Vikram Malhotra</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Kolkata • Furniture
                    </p>
                  </div>
                </div>
              </article>

              {/* =================================================
            CARD 10
            ================================================= */}

              <article className="group min-w-[300px] snap-start border border-white/[0.07] bg-[#0b0d0b] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:min-w-[360px]">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-orange-400/10">
                    10
                  </span>

                  <div className="flex gap-0.5 text-sm text-orange-400">
                    ★ ★ ★ ★ ★
                  </div>
                </div>

                <p className="min-h-[145px] text-sm font-bold leading-7 text-gray-300">
                  "RK Rental feels modern and premium. From browsing to booking,
                  every step was simple and completely hassle free."
                </p>

                <div className="my-7 h-px bg-white/[0.06]" />

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-sm font-black text-gray-950">
                    IP
                  </div>

                  <div>
                    <h3 className="text-xs font-black">Ishita Patel</h3>

                    <p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Ahmedabad • Car Rental
                    </p>
                  </div>
                </div>
              </article>
            </div>

            {/* =====================================================
          MOBILE / TABLET BUTTONS
          ===================================================== */}

            <div className="mt-7 flex items-center justify-between xl:hidden">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("testimonial-review-slider")
                    ?.scrollBy({
                      left: -350,
                      behavior: "smooth",
                    });
                }}
                className="flex h-11 w-11 items-center justify-center border border-white/10 bg-[#0b0d0b] text-sm transition-all hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                ←
              </button>

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />

                <span className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-700">
                  Swipe / Scroll
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("testimonial-review-slider")
                    ?.scrollBy({
                      left: 350,
                      behavior: "smooth",
                    });
                }}
                className="flex h-11 w-11 items-center justify-center border border-white/10 bg-[#0b0d0b] text-sm transition-all hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
              >
                →
              </button>
            </div>

            {/* =====================================================
          BOTTOM
          ===================================================== */}

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
              <p className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-700">
                10 stories • One rental experience
              </p>

              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-orange-400" />

                <span className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                  Reviews automatically rotate every 3 seconds
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
