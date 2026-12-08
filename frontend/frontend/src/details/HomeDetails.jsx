import React, { useEffect, useState, useRef } from "react";
const HomeDetails = () => {
  const [currentHouse, setCurrentHouse] = useState(0);

  const houseImages = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600585154206-6c4f3c9a3b8b?auto=format&fit=crop&w=2200&q=90",
    "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=2200&q=90",
  ];
  const HouseRentalCarousel = () => {
    const houses = [
      {
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=90",
        title: "Modern Glass Villa",
        location: "Mumbai, Maharashtra",
        price: "₹4,999",
        type: "Luxury Villa",
        beds: "4 Beds",
        baths: "3 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=90",
        title: "Contemporary Residence",
        location: "Pune, Maharashtra",
        price: "₹3,499",
        type: "Premium House",
        beds: "3 Beds",
        baths: "2 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=90",
        title: "Minimal Luxury Home",
        location: "Bangalore, Karnataka",
        price: "₹4,299",
        type: "Modern Home",
        beds: "3 Beds",
        baths: "3 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90",
        title: "Urban Premium Villa",
        location: "Hyderabad, Telangana",
        price: "₹5,499",
        type: "Luxury Villa",
        beds: "5 Beds",
        baths: "4 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=90",
        title: "Elegant Family Home",
        location: "Delhi, India",
        price: "₹3,999",
        type: "Family House",
        beds: "4 Beds",
        baths: "3 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=90",
        title: "Private Garden Villa",
        location: "Goa, India",
        price: "₹6,999",
        type: "Garden Villa",
        beds: "4 Beds",
        baths: "4 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=90",
        title: "Architectural Retreat",
        location: "Jaipur, Rajasthan",
        price: "₹3,799",
        type: "Designer Home",
        beds: "3 Beds",
        baths: "2 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=90",
        title: "Executive Residence",
        location: "Chennai, Tamil Nadu",
        price: "₹4,599",
        type: "Executive Home",
        beds: "4 Beds",
        baths: "3 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600585154206-6c4f3c9a3b8b?auto=format&fit=crop&w=1200&q=90",
        title: "Premium City House",
        location: "Kolkata, India",
        price: "₹3,299",
        type: "City House",
        beds: "3 Beds",
        baths: "2 Baths",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1200&q=90",
        title: "Signature Luxury Villa",
        location: "Ahmedabad, Gujarat",
        price: "₹5,999",
        type: "Luxury Villa",
        beds: "5 Beds",
        baths: "4 Baths",
      },
    ];

    const [active, setActive] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setActive((prev) => (prev + 1) % houses.length);
      }, 3500);

      return () => clearInterval(timer);
    }, []);

    return (
      <div className="relative mt-12">
        {/* CAROUSEL */}
        <div className="flex gap-6 overflow-x-auto px-5 pb-8 scrollbar-hide sm:px-8 lg:px-12">
          {houses.map((house, index) => (
            <article
              key={index}
              onMouseEnter={() => setActive(index)}
              className={`group relative min-w-[310px] overflow-hidden border transition-all duration-500 sm:min-w-[380px] lg:min-w-[430px] ${
                active === index
                  ? "border-orange-400/40 bg-[#0d100d]"
                  : "border-white/[0.08] bg-[#090b09]"
              }`}
            >
              {/* IMAGE */}
              <div className="relative h-[280px] overflow-hidden">
                <img
                  src={house.image}
                  alt={house.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                {/* NUMBER */}
                <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/50 backdrop-blur-md">
                  <span className="font-mono text-[9px] font-bold text-orange-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* TYPE */}
                <div className="absolute right-5 top-5 border border-white/20 bg-black/50 px-3 py-2 backdrop-blur-md">
                  <span className="text-[7px] font-black uppercase tracking-[0.2em]">
                    {house.type}
                  </span>
                </div>

                {/* IMAGE CONTENT */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-orange-400">
                    Verified Property
                  </p>

                  <h3 className="mt-2 text-2xl font-black tracking-[-0.05em]">
                    {house.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">{house.location}</p>
                </div>
              </div>

              {/* DETAILS */}
              <div className="p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Starting From
                    </p>

                    <p className="mt-1 text-2xl font-black text-orange-400">
                      {house.price}
                      <span className="text-[8px] text-gray-600"> / NIGHT</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center bg-orange-400 text-lg text-black transition duration-300 hover:bg-orange-300"
                  >
                    ↗
                  </button>
                </div>

                {/* FEATURES */}
                <div className="mt-5 flex border-t border-white/[0.08] pt-4">
                  <span className="flex-1 text-[8px] font-bold uppercase tracking-[0.15em] text-gray-500">
                    {house.beds}
                  </span>

                  <span className="border-l border-white/[0.08] pl-5 text-[8px] font-bold uppercase tracking-[0.15em] text-gray-500">
                    {house.baths}
                  </span>

                  <span className="border-l border-white/[0.08] pl-5 text-[8px] font-bold uppercase tracking-[0.15em] text-orange-400">
                    Verified
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* PROGRESS */}
        <div className="mx-5 mt-3 flex items-center gap-1 sm:mx-8 lg:mx-12">
          {houses.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActive(index)}
              className={`h-1 transition-all duration-500 ${
                active === index
                  ? "w-12 bg-orange-400"
                  : "w-4 bg-white/10 hover:bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    );
  };

  // AUTO CHANGE EVERY 4 SECONDS
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHouse((prev) => (prev + 1) % houseImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  function HouseRentPlans() {
    const scrollRef = useRef(null);

    const rentalHomes = [
      {
        name: "Skyline Residence",
        city: "Mumbai",
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=90",

        daily: "₹3,499",
        weekly: "₹21,999",
        monthly: "₹58,000",

        deposit: "₹25,000",
        minimum: "2 Nights",
        maximum: "365 Days",

        occupants: "Up to 6 People",
        utilities: "Electricity + Water",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Best For Families",
      },

      {
        name: "Palm Grove Villa",
        city: "Goa",
        image:
          "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=90",

        daily: "₹5,999",
        weekly: "₹38,999",
        monthly: "₹1,15,000",

        deposit: "₹40,000",
        minimum: "3 Nights",
        maximum: "365 Days",

        occupants: "Up to 8 People",
        utilities: "Electricity + Water",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Vacation Friendly",
      },

      {
        name: "Urban Nest",
        city: "Bangalore",
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=90",

        daily: "₹2,799",
        weekly: "₹17,499",
        monthly: "₹49,000",

        deposit: "₹20,000",
        minimum: "1 Night",
        maximum: "365 Days",

        occupants: "Up to 4 People",
        utilities: "Water Included",
        furnishing: "Semi Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Perfect For Professionals",
      },

      {
        name: "Green Valley House",
        city: "Pune",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90",

        daily: "₹3,299",
        weekly: "₹20,499",
        monthly: "₹55,000",

        deposit: "₹25,000",
        minimum: "2 Nights",
        maximum: "365 Days",

        occupants: "Up to 6 People",
        utilities: "Electricity + Water",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Family Friendly",
      },

      {
        name: "The White Villa",
        city: "Hyderabad",
        image:
          "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=90",

        daily: "₹4,499",
        weekly: "₹27,999",
        monthly: "₹82,000",

        deposit: "₹35,000",
        minimum: "2 Nights",
        maximum: "365 Days",

        occupants: "Up to 8 People",
        utilities: "Electricity + Water",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Premium Living",
      },

      {
        name: "Oakwood Residence",
        city: "Delhi NCR",
        image:
          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=90",

        daily: "₹3,899",
        weekly: "₹24,499",
        monthly: "₹68,000",

        deposit: "₹30,000",
        minimum: "3 Nights",
        maximum: "365 Days",

        occupants: "Up to 6 People",
        utilities: "Water + Gas",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Case By Case",

        highlight: "Business Stays",
      },

      {
        name: "Lakeview Retreat",
        city: "Udaipur",
        image:
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=90",

        daily: "₹6,499",
        weekly: "₹41,999",
        monthly: "₹1,25,000",

        deposit: "₹50,000",
        minimum: "2 Nights",
        maximum: "180 Days",

        occupants: "Up to 10 People",
        utilities: "All Utilities",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Luxury Escape",
      },

      {
        name: "Metro Heights",
        city: "Gurugram",
        image:
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=90",

        daily: "₹3,199",
        weekly: "₹19,999",
        monthly: "₹61,000",

        deposit: "₹25,000",
        minimum: "1 Night",
        maximum: "365 Days",

        occupants: "Up to 5 People",
        utilities: "Water Included",
        furnishing: "Semi Furnished",
        maintenance: "Included",
        pets: "Not Allowed",

        highlight: "Corporate Friendly",
      },

      {
        name: "Heritage Haven",
        city: "Jaipur",
        image:
          "https://images.unsplash.com/photo-1600585154206-6c4f3c9a3b8b?auto=format&fit=crop&w=1400&q=90",

        daily: "₹4,299",
        weekly: "₹26,999",
        monthly: "₹76,000",

        deposit: "₹35,000",
        minimum: "2 Nights",
        maximum: "365 Days",

        occupants: "Up to 7 People",
        utilities: "Electricity + Water",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Heritage Living",
      },

      {
        name: "Garden Crown",
        city: "Chandigarh",
        image:
          "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=90",

        daily: "₹4,799",
        weekly: "₹29,999",
        monthly: "₹89,000",

        deposit: "₹40,000",
        minimum: "3 Nights",
        maximum: "365 Days",

        occupants: "Up to 8 People",
        utilities: "All Utilities",
        furnishing: "Fully Furnished",
        maintenance: "Included",
        pets: "Pets Allowed",

        highlight: "Long Stay Favourite",
      },
    ];

    {
      /* =====================================================
     AUTO SCROLL
     ===================================================== */
    }

    useEffect(() => {
      const container = scrollRef.current;

      if (!container) return;

      const timer = setInterval(() => {
        const moveBy = 430;

        const maxScroll = container.scrollWidth - container.clientWidth;

        if (container.scrollLeft + moveBy >= maxScroll) {
          container.scrollTo({
            left: 0,
            behavior: "smooth",
          });
        } else {
          container.scrollBy({
            left: moveBy,
            behavior: "smooth",
          });
        }
      }, 4500);

      return () => clearInterval(timer);
    }, []);

    {
      /* =====================================================
     MANUAL SCROLL
     ===================================================== */
    }

    const scrollHomes = (direction) => {
      if (!scrollRef.current) return;

      scrollRef.current.scrollBy({
        left: direction * 430,
        behavior: "smooth",
      });
    };

    return (
      <div className="relative mt-12">
        {/* LEFT CONTROL */}

        <button
          type="button"
          onClick={() => scrollHomes(-1)}
          className="absolute left-4 top-[38%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          ←
        </button>

        {/* RIGHT CONTROL */}

        <button
          type="button"
          onClick={() => scrollHomes(1)}
          className="absolute right-4 top-[38%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          →
        </button>

        {/* =================================================
         HORIZONTAL CARDS
         ================================================= */}

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-10 scrollbar-none sm:px-8 lg:px-12"
        >
          {rentalHomes.map((home, index) => (
            <article
              key={home.name}
              className="group min-w-[320px] snap-start overflow-hidden border border-white/[0.08] bg-[#0a0c0a] transition-all duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:shadow-[0_35px_90px_rgba(0,0,0,0.45)] sm:min-w-[370px] lg:min-w-[410px]"
            >
              {/* =================================================
               IMAGE
               ================================================= */}

              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={home.image}
                  alt={home.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                {/* NUMBER */}

                <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/50 backdrop-blur-md">
                  <span className="font-mono text-[9px] font-bold text-orange-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* HIGHLIGHT */}

                <div className="absolute right-5 top-5 max-w-[160px] border border-orange-400/20 bg-black/60 px-3 py-2 backdrop-blur-md">
                  <p className="text-[7px] font-black uppercase tracking-[0.18em] text-orange-400">
                    {home.highlight}
                  </p>
                </div>

                {/* IMAGE RENT */}

                <div className="absolute bottom-5 left-5">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-400">
                    Starting Rent
                  </p>

                  <p className="mt-1 text-3xl font-black">
                    {home.daily}
                    <span className="ml-1 text-[9px] font-medium text-gray-400">
                      / day
                    </span>
                  </p>
                </div>
              </div>

              {/* =================================================
               CONTENT
               ================================================= */}

              <div className="p-6">
                {/* NAME */}

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black tracking-[-0.04em]">
                      {home.name}
                    </h3>

                    <p className="mt-1 text-[8px] font-black uppercase tracking-[0.18em] text-gray-600">
                      {home.city}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.08] text-orange-400">
                    ✓
                  </div>
                </div>

                {/* =================================================
                 RENT OPTIONS
                 ================================================= */}

                <div className="mt-6 grid grid-cols-3 border-y border-white/[0.07]">
                  <div className="border-r border-white/[0.07] py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Daily
                    </p>

                    <p className="mt-2 text-sm font-black text-orange-400">
                      {home.daily}
                    </p>
                  </div>

                  <div className="border-r border-white/[0.07] px-3 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Weekly
                    </p>

                    <p className="mt-2 text-sm font-black text-orange-400">{home.weekly}</p>
                  </div>

                  <div className="px-3 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Monthly
                    </p>

                    <p className="mt-2 text-sm font-black text-orange-400">{home.monthly}</p>
                  </div>
                </div>

                {/* =================================================
                 RENTING DETAILS
                 ================================================= */}

                <div className="mt-5">
                  <p className="mb-4 text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Complete Rental Details
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Security Deposit
                      </span>

                      <span className="text-[10px] font-bold text-gray-300">
                        {home.deposit}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Minimum Stay
                      </span>

                      <span className="text-[10px] font-bold text-orange-400">
                        {home.minimum}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Maximum Stay
                      </span>

                      <span className="text-[10px] font-bold text-gray-300">
                        {home.maximum}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Occupancy
                      </span>

                      <span className="text-[10px] font-bold text-gray-300">
                        {home.occupants}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Utilities
                      </span>

                      <span className="text-[10px] font-bold text-gray-300">
                        {home.utilities}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Furnishing
                      </span>

                      <span className="text-[10px] font-bold text-gray-300">
                        {home.furnishing}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Maintenance
                      </span>

                      <span className="text-[10px] font-bold text-orange-400">
                        {home.maintenance}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                        Pet Policy
                      </span>

                      <span className="text-[10px] font-bold text-gray-300">
                        {home.pets}
                      </span>
                    </div>
                  </div>
                </div>

                {/* =================================================
                 WHO CAN RENT
                 ================================================= */}

                <div className="mt-6 border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Who Can Rent?
                  </p>

                  <p className="mt-2 text-[10px] leading-5 text-gray-400">
                    Working professionals, families, students, couples and
                    long-stay guests can rent this property subject to
                    verification and property rules.
                  </p>
                </div>

                {/* =================================================
                 BOOK BUTTON
                 ================================================= */}

                <button
                  type="button"
                  className="group mt-5 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_35px_rgba(163,230,53,0.15)]"
                >
                  <span className="text-[8px] font-black uppercase tracking-[0.25em]">
                    Check Availability
                  </span>

                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* =================================================
         FOOTER INFO
         ================================================= */}

        <div className="mx-auto flex max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <p className="text-[7px] font-black uppercase tracking-[0.28em] text-gray-700">
            Transparent Pricing • Flexible Stay • Verified Properties
          </p>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-700">
              10 Rental Plans
            </span>

            <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="relative min-h-[90vh] overflow-hidden bg-[#050705] text-white">
        {/* BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(163,230,53,0.10),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-[90vh] max-w-[1800px] items-center px-5 py-16 sm:px-8 lg:px-12">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT CONTENT */}
            <div>
              {/* LABEL */}
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  RK Rental / Homes
                </span>
              </div>

              {/* HEADING */}
              <h1 className="max-w-xl text-5xl font-black leading-[0.88] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                FIND YOUR
                <span className="block text-gray-600">NEXT</span>
                <span className="block text-orange-400">HOME.</span>
              </h1>

              {/* DESCRIPTION */}
              <p className="mt-6 max-w-lg text-sm leading-7 text-gray-500">
                Discover premium houses, villas and modern residences available
                for flexible rental periods. Choose a space that matches your
                lifestyle, comfort and budget.
              </p>

              {/* STATS */}
              <div className="mt-8 grid max-w-lg grid-cols-3 border-y border-white/[0.08]">
                <div className="border-r border-white/[0.08] py-5">
                  <p className="text-2xl font-black">10+</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                    Homes
                  </p>
                </div>

                <div className="border-r border-white/[0.08] px-4 py-5">
                  <p className="text-2xl font-black">24/7</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                    Support
                  </p>
                </div>

                <div className="px-4 py-5">
                  <p className="text-2xl font-black text-orange-400">1–365</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                    Days
                  </p>
                </div>
              </div>

              {/* BUTTON */}
              <button
                type="button"
                className="group mt-8 flex items-center gap-4 bg-orange-400 px-7 py-4 text-[8px] font-black uppercase tracking-[0.25em] text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_45px_rgba(163,230,53,0.18)]"
              >
                Explore Houses
                <span className="flex h-8 w-8 items-center justify-center bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>

            {/* RIGHT HOUSE SLIDER */}
            <div className="relative">
              <div className="relative overflow-hidden border border-white/[0.10] bg-[#0a0c0a] shadow-[0_40px_100px_rgba(0,0,0,0.55)]">
                {/* IMAGE */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={houseImages[currentHouse]}
                    alt={`Premium rental house ${currentHouse + 1}`}
                    className="h-full w-full object-cover transition-all duration-1000 ease-out hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

                  {/* TOP BADGE */}
                  <div className="absolute left-5 top-5 border border-white/20 bg-black/50 px-4 py-2 backdrop-blur-md">
                    <p className="text-[7px] font-black uppercase tracking-[0.3em]">
                      Featured Residence
                    </p>
                  </div>

                  {/* COUNTER */}
                  <div className="absolute right-5 top-5">
                    <p className="font-mono text-xs font-bold text-orange-400">
                      {String(currentHouse + 1).padStart(2, "0")}

                      <span className="text-gray-500">/10</span>
                    </p>
                  </div>

                  {/* PROPERTY INFO */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Premium Rental
                    </p>

                    <h2 className="mt-2 text-3xl font-black tracking-[-0.06em] sm:text-4xl">
                      Luxury Living Space
                    </h2>

                    <p className="mt-2 text-xs text-gray-400">
                      Furnished • Verified • Ready to Move
                    </p>
                  </div>
                </div>

                {/* PROPERTY DETAILS */}
                <div className="grid grid-cols-3 border-t border-white/[0.08] bg-[#090b09]">
                  <div className="border-r border-white/[0.08] p-5">
                    <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Starting
                    </p>

                    <p className="mt-2 text-xl font-black text-orange-400">
                      ₹2,499
                    </p>

                    <p className="mt-1 text-[7px] text-gray-600">/ NIGHT</p>
                  </div>

                  <div className="border-r border-white/[0.08] p-5">
                    <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Property
                    </p>

                    <p className="mt-2 text-xs font-black">Villa / House</p>
                  </div>

                  <div className="p-5">
                    <p className="text-[7px] uppercase tracking-[0.2em] text-gray-600">
                      Stay
                    </p>

                    <p className="mt-2 text-xs font-black">1–365 Days</p>
                  </div>
                </div>
              </div>

              {/* PROGRESS / CONTROLS */}
              <div className="mt-5 flex items-center justify-between">
                <div className="flex gap-1">
                  {houseImages.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentHouse(index)}
                      aria-label={`Show house ${index + 1}`}
                      className={`h-1 transition-all duration-500 ${
                        currentHouse === index
                          ? "w-10 bg-orange-400"
                          : "w-3 bg-white/10 hover:bg-white/30"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-700">
                  Auto Showcase • 10 Homes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
   HOUSE DETAILS — SECTION 02
   10 DIFFERENT HOMES
   HORIZONTAL SCROLL + AUTO SCROLL
   TAILWIND CSS ONLY
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#050705] py-24 text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute left-0 top-20 h-[500px] w-[500px] rounded-full bg-orange-400/[0.04] blur-[140px]" />

        <div className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-orange-400/[0.04] blur-[120px]" />

        {/* =====================================================
     SECTION HEADER
     ===================================================== */}

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  Explore Our Collection
                </span>
              </div>

              <h2 className="max-w-4xl text-5xl font-black leading-[0.88] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
                HOMES THAT
                <span className="text-gray-600"> FIT</span>
                <span className="block text-orange-400">YOUR LIFE.</span>
              </h2>
            </div>

            <div className="max-w-sm lg:pb-2">
              <p className="text-sm leading-7 text-gray-500">
                From modern apartments to spacious villas, explore verified
                rental homes with transparent pricing and flexible stay options.
              </p>
            </div>
          </div>

          {/* =====================================================
       TOP INFORMATION BAR
       ===================================================== */}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-y border-white/[0.08] py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-2 w-2 animate-pulse bg-orange-400" />

              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-500">
                10 Verified Properties
              </span>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-[8px] font-black uppercase tracking-[0.25em] text-gray-700">
                Swipe / Scroll
              </span>

              <span className="text-lg text-orange-400">← →</span>
            </div>
          </div>
        </div>

        {/* =====================================================
     HOUSE CAROUSEL
     ===================================================== */}

        <HouseRentalCarousel />
      </section>
      {/* =========================================================
   HOUSE DETAILS — SECTION 03
   RENT & STAY INFORMATION
   10 HOUSES • HORIZONTAL SCROLL • AUTO CHANGE
   TAILWIND CSS ONLY
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#070907] py-28 text-white">
        {/* BACKGROUND GLOW */}

        <div className="pointer-events-none absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-orange-400/[0.035] blur-[150px]" />

        <div className="pointer-events-none absolute -right-40 bottom-20 h-[500px] w-[500px] rounded-full bg-orange-400/[0.03] blur-[150px]" />

        {/* =====================================================
     HEADER
     ===================================================== */}

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  Rent • Stay • Live
                </span>
              </div>

              <h2 className="max-w-4xl text-5xl font-black leading-[0.86] tracking-[-0.08em] sm:text-6xl lg:text-7xl">
                KNOW YOUR
                <span className="block text-gray-600">RENT.</span>
                <span className="block text-orange-400">BEFORE YOU MOVE.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="text-sm leading-7 text-gray-500">
                No confusing rental terms. Every property clearly shows its
                rent, deposit, stay duration, utilities, maintenance and living
                conditions before you book.
              </p>
            </div>
          </div>

          {/* =====================================================
       TRUST STRIP
       ===================================================== */}

          <div className="mt-12 grid grid-cols-2 border-y border-white/[0.08] sm:grid-cols-4">
            <div className="border-r border-white/[0.08] px-4 py-5 sm:px-6">
              <p className="text-xl font-black text-orange-400">₹</p>

              <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                Transparent Rent
              </p>
            </div>

            <div className="border-b border-white/[0.08] px-4 py-5 sm:border-b-0 sm:border-r sm:px-6">
              <p className="text-xl font-black">1–365</p>

              <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                Flexible Days
              </p>
            </div>

            <div className="border-r border-white/[0.08] px-4 py-5 sm:px-6">
              <p className="text-xl font-black">24/7</p>

              <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                Support
              </p>
            </div>

            <div className="px-4 py-5 sm:px-6">
              <p className="text-xl font-black text-orange-400">✓</p>

              <p className="mt-1 text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                Verified Homes
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================
     RENT CAROUSEL
     ===================================================== */}

        <HouseRentPlans />
      </section>
    </>
  );
};

export default HomeDetails;
