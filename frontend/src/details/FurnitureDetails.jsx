import { useEffect, useRef, useState } from "react";
const FurnitureDetails = () => {
  function FurnitureAutoShowcase() {
    const [activeFurniture, setActiveFurniture] = useState(0);

    const furniture = [
      {
        name: "Velvet Lounge Sofa",
        category: "Living Room",
        brand: "RK Signature",
        price: "₹899",
        period: "/day",
        monthly: "₹12,999 / month",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Modern Accent Chair",
        category: "Lounge",
        brand: "Urban Living",
        price: "₹399",
        period: "/day",
        monthly: "₹5,999 / month",
        image:
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Executive Work Desk",
        category: "Office",
        brand: "WorkSpace Pro",
        price: "₹549",
        period: "/day",
        monthly: "₹7,999 / month",
        image:
          "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "King Size Bed",
        category: "Bedroom",
        brand: "SleepWell",
        price: "₹749",
        period: "/day",
        monthly: "₹10,999 / month",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Minimal Dining Set",
        category: "Dining",
        brand: "Nordic Home",
        price: "₹649",
        period: "/day",
        monthly: "₹8,999 / month",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Premium Recliner",
        category: "Relaxation",
        brand: "Comfort Plus",
        price: "₹499",
        period: "/day",
        monthly: "₹6,999 / month",
        image:
          "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Modern Bookshelf",
        category: "Storage",
        brand: "Casa Studio",
        price: "₹299",
        period: "/day",
        monthly: "₹4,499 / month",
        image:
          "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Luxury Coffee Table",
        category: "Living Room",
        brand: "Elite Decor",
        price: "₹349",
        period: "/day",
        monthly: "₹4,999 / month",
        image:
          "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Premium Office Chair",
        category: "Workspace",
        brand: "ErgoPro",
        price: "₹299",
        period: "/day",
        monthly: "₹4,999 / month",
        image:
          "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=1800&q=90",
      },

      {
        name: "Outdoor Patio Set",
        category: "Outdoor",
        brand: "Garden Living",
        price: "₹699",
        period: "/day",
        monthly: "₹9,999 / month",
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
      },
    ];

    {
      /* =====================================================
     AUTO CHANGE EVERY 3 SECONDS
     ===================================================== */
    }

    useEffect(() => {
      const timer = setInterval(() => {
        setActiveFurniture((current) => {
          return (current + 1) % furniture.length;
        });
      }, 3000);

      return () => clearInterval(timer);
    }, []);

    const item = furniture[activeFurniture];

    return (
      <div className="relative">
        {/* =================================================
         MAIN IMAGE
         ================================================= */}

        <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.08] bg-[#0c0e0c]">
          {/* IMAGE */}

          <img
            key={item.image}
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-all duration-700 ease-out"
          />

          {/* DARK OVERLAY */}

          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-black/40" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

          {/* =================================================
           TOP LEFT NUMBER
           ================================================= */}

          <div className="absolute left-5 top-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-white/20 bg-black/50 backdrop-blur-xl">
              <span className="font-mono text-[9px] font-bold text-orange-400">
                {String(activeFurniture + 1).padStart(2, "0")}
              </span>
            </div>

            <span className="text-[8px] font-black uppercase tracking-[0.25em] text-white/60">
              / 10
            </span>
          </div>

          {/* =================================================
           TOP RIGHT CATEGORY
           ================================================= */}

          <div className="absolute right-5 top-5 border border-white/20 bg-black/50 px-4 py-3 backdrop-blur-xl">
            <p className="text-[7px] font-black uppercase tracking-[0.2em] text-orange-400">
              {item.category}
            </p>
          </div>

          {/* =================================================
           BOTTOM PRODUCT INFO
           ================================================= */}

          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-2 text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                  {item.brand}
                </p>

                <h2 className="text-2xl font-black tracking-[-0.05em] sm:text-3xl">
                  {item.name}
                </h2>

                <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-gray-400">
                  Premium Rental Collection
                </p>
              </div>

              {/* PRICE */}

              <div className="shrink-0">
                <p className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-400">
                  Starting From
                </p>

                <p className="mt-1 text-3xl font-black text-orange-400">
                  {item.price}

                  <span className="ml-1 text-[9px] font-medium text-gray-400">
                    {item.period}
                  </span>
                </p>
              </div>
            </div>

            {/* MONTHLY */}

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-[8px] uppercase tracking-[0.2em] text-gray-500">
                Long Stay
              </span>

              <span className="text-[10px] font-bold text-white">
                {item.monthly}
              </span>
            </div>
          </div>
        </div>

        {/* =================================================
         PROGRESS INDICATORS
         ================================================= */}

        <div className="mt-5 flex items-center gap-2">
          {furniture.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveFurniture(index)}
              aria-label={`Show furniture ${index + 1}`}
              className={`h-1 transition-all duration-500 ${
                index === activeFurniture
                  ? "w-10 bg-orange-400"
                  : "w-3 bg-white/15 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* =================================================
         SMALL INFO ROW
         ================================================= */}

        <div className="mt-5 grid grid-cols-3 border border-white/[0.07] bg-white/[0.015]">
          <div className="border-r border-white/[0.07] px-4 py-4">
            <p className="text-[7px] uppercase tracking-[0.18em] text-gray-600">
              Delivery
            </p>

            <p className="mt-1 text-[9px] font-bold">Doorstep</p>
          </div>

          <div className="border-r border-white/[0.07] px-4 py-4">
            <p className="text-[7px] uppercase tracking-[0.18em] text-gray-600">
              Rental
            </p>

            <p className="mt-1 text-[9px] font-bold">Flexible</p>
          </div>

          <div className="px-4 py-4">
            <p className="text-[7px] uppercase tracking-[0.18em] text-gray-600">
              Condition
            </p>

            <p className="mt-1 text-[9px] font-bold text-orange-400">Verified</p>
          </div>
        </div>
      </div>
    );
  }
  function BedRentalCarousel() {
    const scrollRef = useRef(null);

    const [activeBed, setActiveBed] = useState(0);

    const beds = [
      {
        name: "Royal King Bed",
        type: "King Size",
        material: "Solid Wood",
        size: "78 × 72 inch",
        price: "₹899",
        monthly: "₹12,999",
        deposit: "₹5,000",
        delivery: "Free Delivery",
        mattress: "Optional",
        duration: "1–365 Days",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Modern Platform Bed",
        type: "Queen Size",
        material: "Engineered Wood",
        size: "78 × 60 inch",
        price: "₹699",
        monthly: "₹9,999",
        deposit: "₹4,000",
        delivery: "Free Delivery",
        mattress: "Included",
        duration: "1–365 Days",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=88",
      },

      {
        name: "Minimal Oak Bed",
        type: "Queen Size",
        material: "Oak Finish",
        size: "78 × 60 inch",
        price: "₹749",
        monthly: "₹10,499",
        deposit: "₹4,500",
        delivery: "Free Delivery",
        mattress: "Optional",
        duration: "3–365 Days",
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Luxury Upholstered Bed",
        type: "King Size",
        material: "Fabric + Wood",
        size: "78 × 72 inch",
        price: "₹999",
        monthly: "₹14,999",
        deposit: "₹6,000",
        delivery: "Free Delivery",
        mattress: "Included",
        duration: "2–365 Days",
        image:
          "https://images.unsplash.com/photo-1617325247661-675ab4b64ae7?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Urban Storage Bed",
        type: "Queen Size",
        material: "Engineered Wood",
        size: "78 × 60 inch",
        price: "₹799",
        monthly: "₹11,499",
        deposit: "₹4,500",
        delivery: "Free Delivery",
        mattress: "Optional",
        duration: "1–365 Days",
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Scandinavian Bed",
        type: "Queen Size",
        material: "Natural Wood",
        size: "78 × 60 inch",
        price: "₹849",
        monthly: "₹11,999",
        deposit: "₹5,000",
        delivery: "Free Delivery",
        mattress: "Optional",
        duration: "3–365 Days",
        image:
          "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Premium Tufted Bed",
        type: "King Size",
        material: "Velvet + Wood",
        size: "78 × 72 inch",
        price: "₹1,099",
        monthly: "₹15,999",
        deposit: "₹6,500",
        delivery: "Free Delivery",
        mattress: "Included",
        duration: "2–365 Days",
        image:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Compact Single Bed",
        type: "Single",
        material: "Solid Wood",
        size: "78 × 36 inch",
        price: "₹399",
        monthly: "₹5,999",
        deposit: "₹2,500",
        delivery: "Free Delivery",
        mattress: "Optional",
        duration: "1–365 Days",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
      },

      {
        name: "Executive Master Bed",
        type: "King Size",
        material: "Premium Wood",
        size: "78 × 72 inch",
        price: "₹1,199",
        monthly: "₹17,999",
        deposit: "₹7,000",
        delivery: "Free Delivery",
        mattress: "Included",
        duration: "3–365 Days",
        image:
          "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Classic Wooden Bed",
        type: "Queen Size",
        material: "Sheesham Finish",
        size: "78 × 60 inch",
        price: "₹649",
        monthly: "₹8,999",
        deposit: "₹3,500",
        delivery: "Free Delivery",
        mattress: "Optional",
        duration: "1–365 Days",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=75",
      },
    ];

    {
      /* =====================================================
     AUTO CHANGE ACTIVE BED
     ===================================================== */
    }

    useEffect(() => {
      const timer = setInterval(() => {
        setActiveBed((previous) => {
          const next = (previous + 1) % beds.length;

          if (scrollRef.current) {
            const cardWidth =
              scrollRef.current.firstElementChild?.offsetWidth || 400;

            scrollRef.current.scrollTo({
              left: next * (cardWidth + 20),
              behavior: "smooth",
            });
          }

          return next;
        });
      }, 4000);

      return () => clearInterval(timer);
    }, []);

    {
      /* =====================================================
     MANUAL LEFT / RIGHT
     ===================================================== */
    }

    const moveCarousel = (direction) => {
      const next = (activeBed + direction + beds.length) % beds.length;

      setActiveBed(next);

      if (scrollRef.current) {
        const cardWidth =
          scrollRef.current.firstElementChild?.offsetWidth || 400;

        scrollRef.current.scrollTo({
          left: next * (cardWidth + 20),
          behavior: "smooth",
        });
      }
    };

    return (
      <div className="relative mt-12">
        {/* =================================================
         DESKTOP NAVIGATION
         ================================================= */}

        <button
          type="button"
          onClick={() => moveCarousel(-1)}
          className="absolute left-4 top-[36%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          ←
        </button>

        <button
          type="button"
          onClick={() => moveCarousel(1)}
          className="absolute right-4 top-[36%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          →
        </button>

        {/* =================================================
         HORIZONTAL BED CARDS
         ================================================= */}

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 scrollbar-none sm:px-8 lg:px-12"
        >
          {beds.map((bed, index) => (
            <article
              key={bed.name}
              className={`group min-w-[320px] snap-start overflow-hidden border bg-[#0a0c0a] transition-all duration-500 sm:min-w-[370px] lg:min-w-[410px] ${
                activeBed === index
                  ? "border-orange-400/30 shadow-[0_25px_80px_rgba(0,0,0,0.4)]"
                  : "border-white/[0.08]"
              }`}
            >
              {/* =================================================
               IMAGE
               ================================================= */}

              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={bed.image}
                  alt={bed.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />

                {/* NUMBER */}

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/60 backdrop-blur-xl">
                    <span className="font-mono text-[9px] font-bold text-orange-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="text-[8px] font-black tracking-[0.2em] text-white/50">
                    / 10
                  </span>
                </div>

                {/* BED TYPE */}

                <div className="absolute right-4 top-4 border border-orange-400/20 bg-black/60 px-3 py-2 backdrop-blur-xl">
                  <p className="text-[7px] font-black uppercase tracking-[0.2em] text-orange-400">
                    {bed.type}
                  </p>
                </div>

                {/* IMAGE BOTTOM */}

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[7px] font-black uppercase tracking-[0.25em] text-orange-400">
                    RK Furniture
                  </p>

                  <h3 className="mt-1 text-2xl font-black tracking-[-0.05em]">
                    {bed.name}
                  </h3>
                </div>
              </div>

              {/* =================================================
               DETAILS
               ================================================= */}

              <div className="p-5">
                {/* PRICE */}

                <div className="flex items-end justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Rental Starting
                    </p>

                    <p className="mt-1 text-3xl font-black text-orange-400">
                      {bed.price}

                      <span className="ml-1 text-[8px] font-medium text-gray-500">
                        / day
                      </span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Monthly
                    </p>

                    <p className="mt-1 text-sm font-black">{bed.monthly}</p>
                  </div>
                </div>

                {/* =================================================
                 SPECIFICATIONS
                 ================================================= */}

                <div className="mt-5">
                  <p className="mb-4 text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Product Information
                  </p>

                  <div className="grid grid-cols-2 border border-white/[0.07]">
                    <div className="border-b border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Material
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {bed.material}
                      </p>
                    </div>

                    <div className="border-b border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Size
                      </p>

                      <p className="mt-1 text-[9px] font-bold">{bed.size}</p>
                    </div>

                    <div className="border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Deposit
                      </p>

                      <p className="mt-1 text-[9px] font-bold">{bed.deposit}</p>
                    </div>

                    <div className="p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Duration
                      </p>

                      <p className="mt-1 text-[9px] font-bold text-orange-400">
                        {bed.duration}
                      </p>
                    </div>
                  </div>
                </div>

                {/* =================================================
                 SERVICE DETAILS
                 ================================================= */}

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Delivery
                    </span>

                    <span className="text-[9px] font-bold text-gray-300">
                      {bed.delivery}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Mattress
                    </span>

                    <span className="text-[9px] font-bold text-gray-300">
                      {bed.mattress}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Condition
                    </span>

                    <span className="flex items-center gap-2 text-[9px] font-bold text-orange-400">
                      <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
                      Verified
                    </span>
                  </div>
                </div>

                {/* =================================================
                 CTA
                 ================================================= */}

                <button
                  type="button"
                  className="group mt-6 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_35px_rgba(163,230,53,0.15)]"
                >
                  <span className="text-[8px] font-black uppercase tracking-[0.25em]">
                    Rent This Bed
                  </span>

                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* =================================================
         PROGRESS
         ================================================= */}

        <div className="mx-auto mt-2 flex max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2">
            {beds.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveBed(index);

                  if (scrollRef.current) {
                    const cardWidth =
                      scrollRef.current.firstElementChild?.offsetWidth || 400;

                    scrollRef.current.scrollTo({
                      left: index * (cardWidth + 20),
                      behavior: "smooth",
                    });
                  }
                }}
                className={`h-1 transition-all duration-500 ${
                  activeBed === index
                    ? "w-10 bg-orange-400"
                    : "w-3 bg-white/10 hover:bg-white/30"
                }`}
                aria-label={`Show bed ${index + 1}`}
              />
            ))}
          </div>

          <p className="hidden text-[7px] font-black uppercase tracking-[0.3em] text-gray-700 sm:block">
            Swipe / Scroll To Explore
          </p>
        </div>

        {/* =================================================
         BOTTOM TRUST LINE
         ================================================= */}

        <div className="mx-auto mt-8 max-w-[1800px] border-t border-white/[0.07] px-5 pt-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Verified Furniture
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Flexible Rental
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Doorstep Delivery
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Easy Returns
            </span>
          </div>
        </div>
      </div>
    );
  }
  function SofaRentalCarousel() {
    const scrollRef = useRef(null);

    const [activeSofa, setActiveSofa] = useState(0);

    const sofas = [
      {
        name: "Cloud Comfort Sofa",
        type: "3 Seater",
        material: "Premium Fabric",
        seating: "3 People",
        size: "84 × 35 inch",
        price: "₹799",
        weekly: "₹4,999",
        monthly: "₹10,999",
        deposit: "₹4,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Luxury Velvet Sofa",
        type: "3 Seater",
        material: "Velvet",
        seating: "3 People",
        size: "82 × 34 inch",
        price: "₹899",
        weekly: "₹5,499",
        monthly: "₹12,999",
        deposit: "₹5,000",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Modern L Shape Sofa",
        type: "L Shape",
        material: "Premium Fabric",
        seating: "5 People",
        size: "110 × 70 inch",
        price: "₹1,199",
        weekly: "₹7,499",
        monthly: "₹17,999",
        deposit: "₹7,000",
        duration: "3–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Minimalist Lounge Sofa",
        type: "2 Seater",
        material: "Linen Fabric",
        seating: "2 People",
        size: "65 × 32 inch",
        price: "₹599",
        weekly: "₹3,799",
        monthly: "₹8,499",
        deposit: "₹3,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Royal Chesterfield",
        type: "3 Seater",
        material: "Leather Finish",
        seating: "3 People",
        size: "86 × 36 inch",
        price: "₹999",
        weekly: "₹6,299",
        monthly: "₹14,999",
        deposit: "₹6,000",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Scandinavian Sofa",
        type: "3 Seater",
        material: "Cotton Blend",
        seating: "3 People",
        size: "80 × 34 inch",
        price: "₹749",
        weekly: "₹4,699",
        monthly: "₹10,499",
        deposit: "₹4,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Premium Corner Sofa",
        type: "L Shape",
        material: "Microfiber",
        seating: "6 People",
        size: "118 × 72 inch",
        price: "₹1,299",
        weekly: "₹7,999",
        monthly: "₹18,999",
        deposit: "₹7,500",
        duration: "3–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Compact Studio Sofa",
        type: "2 Seater",
        material: "Polyester",
        seating: "2 People",
        size: "64 × 31 inch",
        price: "₹499",
        weekly: "₹3,199",
        monthly: "₹7,499",
        deposit: "₹2,500",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80",
      },

      {
        name: "Executive Lounge Sofa",
        type: "3 Seater",
        material: "Premium Leather",
        seating: "3 People",
        size: "88 × 36 inch",
        price: "₹1,099",
        weekly: "₹6,999",
        monthly: "₹16,499",
        deposit: "₹6,500",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=1600&q=80",
      },

      {
        name: "Family Comfort Sofa",
        type: "4 Seater",
        material: "Soft Fabric",
        seating: "4 People",
        size: "96 × 38 inch",
        price: "₹949",
        weekly: "₹5,999",
        monthly: "₹13,999",
        deposit: "₹5,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        setup: "Included",
        image:
          "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80",
      },
    ];

    {
      /* =====================================================
     AUTO SCROLL EVERY 4 SECONDS
     ===================================================== */
    }

    useEffect(() => {
      const timer = setInterval(() => {
        setActiveSofa((current) => {
          const next = (current + 1) % sofas.length;

          if (scrollRef.current) {
            const card = scrollRef.current.firstElementChild;

            const cardWidth = card?.offsetWidth || 410;

            scrollRef.current.scrollTo({
              left: next * (cardWidth + 20),
              behavior: "smooth",
            });
          }

          return next;
        });
      }, 4000);

      return () => clearInterval(timer);
    }, []);

    {
      /* =====================================================
     MANUAL SCROLL
     ===================================================== */
    }

    const moveSofa = (direction) => {
      const next = (activeSofa + direction + sofas.length) % sofas.length;

      setActiveSofa(next);

      if (scrollRef.current) {
        const card = scrollRef.current.firstElementChild;

        const cardWidth = card?.offsetWidth || 410;

        scrollRef.current.scrollTo({
          left: next * (cardWidth + 20),
          behavior: "smooth",
        });
      }
    };

    return (
      <div className="relative mt-12">
        {/* LEFT ARROW */}

        <button
          type="button"
          onClick={() => moveSofa(-1)}
          className="absolute left-4 top-[37%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          ←
        </button>

        {/* RIGHT ARROW */}

        <button
          type="button"
          onClick={() => moveSofa(1)}
          className="absolute right-4 top-[37%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          →
        </button>

        {/* =================================================
         SOFA CARDS
         ================================================= */}

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 sm:px-8 lg:px-12"
        >
          {sofas.map((sofa, index) => (
            <article
              key={sofa.name}
              className={`group min-w-[320px] snap-start overflow-hidden border bg-[#0b0d0b] transition-all duration-500 sm:min-w-[370px] lg:min-w-[410px] ${
                activeSofa === index
                  ? "border-orange-400/30 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
                  : "border-white/[0.08]"
              }`}
            >
              {/* =================================================
               IMAGE
               ================================================= */}

              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={sofa.image}
                  alt={sofa.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />

                {/* NUMBER */}

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/60 backdrop-blur-xl">
                    <span className="font-mono text-[9px] font-bold text-orange-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="text-[8px] font-black tracking-[0.2em] text-white/50">
                    / 10
                  </span>
                </div>

                {/* SOFA TYPE */}

                <div className="absolute right-4 top-4 border border-orange-400/20 bg-black/60 px-3 py-2 backdrop-blur-xl">
                  <p className="text-[7px] font-black uppercase tracking-[0.2em] text-orange-400">
                    {sofa.type}
                  </p>
                </div>

                {/* IMAGE TITLE */}

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                    RK Furniture
                  </p>

                  <h3 className="mt-1 text-2xl font-black tracking-[-0.05em]">
                    {sofa.name}
                  </h3>
                </div>
              </div>

              {/* =================================================
               DETAILS
               ================================================= */}

              <div className="p-5">
                {/* PRICE ROW */}

                <div className="flex items-end justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Starting From
                    </p>

                    <p className="mt-1 text-3xl font-black text-orange-400">
                      {sofa.price}

                      <span className="ml-1 text-[8px] font-medium text-gray-500">
                        / day
                      </span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Monthly
                    </p>

                    <p className="mt-1 text-sm font-black">{sofa.monthly}</p>
                  </div>
                </div>

                {/* =================================================
                 PRODUCT SPECS
                 ================================================= */}

                <div className="mt-5">
                  <p className="mb-4 text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Sofa Specifications
                  </p>

                  <div className="grid grid-cols-2 border border-white/[0.07]">
                    <div className="border-b border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Material
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {sofa.material}
                      </p>
                    </div>

                    <div className="border-b border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Seating
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {sofa.seating}
                      </p>
                    </div>

                    <div className="border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Size
                      </p>

                      <p className="mt-1 text-[9px] font-bold">{sofa.size}</p>
                    </div>

                    <div className="p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Deposit
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {sofa.deposit}
                      </p>
                    </div>
                  </div>
                </div>

                {/* =================================================
                 RENTAL OPTIONS
                 ================================================= */}

                <div className="mt-5 grid grid-cols-3 border-y border-white/[0.07]">
                  <div className="border-r border-white/[0.07] py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Daily
                    </p>

                    <p className="mt-1 text-[11px] font-black text-orange-400">
                      {sofa.price}
                    </p>
                  </div>

                  <div className="border-r border-white/[0.07] px-2 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Weekly
                    </p>

                    <p className="mt-1 text-[11px] font-black">{sofa.weekly}</p>
                  </div>

                  <div className="px-2 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Duration
                    </p>

                    <p className="mt-1 text-[9px] font-black text-gray-300">
                      {sofa.duration}
                    </p>
                  </div>
                </div>

                {/* =================================================
                 SERVICE DETAILS
                 ================================================= */}

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Delivery
                    </span>

                    <span className="text-[9px] font-bold text-gray-300">
                      {sofa.delivery}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Installation
                    </span>

                    <span className="text-[9px] font-bold text-gray-300">
                      {sofa.setup}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Condition
                    </span>

                    <span className="flex items-center gap-2 text-[9px] font-bold text-orange-400">
                      <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
                      Inspected
                    </span>
                  </div>
                </div>

                {/* =================================================
                 CTA
                 ================================================= */}

                <button
                  type="button"
                  className="group mt-6 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_40px_rgba(255,165,0,0.15)]"
                >
                  <span className="text-[8px] font-black uppercase tracking-[0.25em]">
                    Rent This Sofa
                  </span>

                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* =================================================
         PAGINATION / PROGRESS
         ================================================= */}

        <div className="mx-auto mt-2 flex max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2">
            {sofas.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveSofa(index);

                  if (scrollRef.current) {
                    const card = scrollRef.current.firstElementChild;

                    const cardWidth = card?.offsetWidth || 410;

                    scrollRef.current.scrollTo({
                      left: index * (cardWidth + 20),
                      behavior: "smooth",
                    });
                  }
                }}
                className={`h-1 transition-all duration-500 ${
                  activeSofa === index
                    ? "w-10 bg-orange-400"
                    : "w-3 bg-white/10 hover:bg-white/30"
                }`}
                aria-label={`Show sofa ${index + 1}`}
              />
            ))}
          </div>

          <p className="hidden text-[7px] font-black uppercase tracking-[0.3em] text-gray-700 sm:block">
            ← Swipe / Scroll →
          </p>
        </div>

        {/* =================================================
         TRUST FEATURES
         ================================================= */}

        <div className="mx-auto mt-8 max-w-[1800px] border-t border-white/[0.07] px-5 pt-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Premium Fabric
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Sanitized Before Delivery
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Flexible Rental
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Doorstep Setup
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Easy Replacement
            </span>
          </div>
        </div>
      </div>
    );
  }
  function AlmirahRentalCarousel() {
    const scrollRef = useRef(null);

    const [activeAlmirah, setActiveAlmirah] = useState(0);

    const almirahs = [
      {
        name: "Urban 2 Door Almirah",
        type: "2 Door",
        material: "Engineered Wood",
        storage: "6 Shelves",
        size: "72 × 36 × 18 in",
        price: "₹499",
        weekly: "₹2,999",
        monthly: "₹6,999",
        deposit: "₹3,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Premium Sliding Wardrobe",
        type: "Sliding Door",
        material: "MDF + Laminate",
        storage: "8 Shelves",
        size: "78 × 60 × 24 in",
        price: "₹799",
        weekly: "₹4,999",
        monthly: "₹11,999",
        deposit: "₹5,000",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Classic Wooden Almirah",
        type: "2 Door",
        material: "Solid Wood",
        storage: "7 Shelves",
        size: "75 × 40 × 20 in",
        price: "₹699",
        weekly: "₹4,399",
        monthly: "₹10,499",
        deposit: "₹4,500",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=88",
      },

      {
        name: "Minimal White Wardrobe",
        type: "3 Door",
        material: "Engineered Wood",
        storage: "10 Shelves",
        size: "78 × 48 × 20 in",
        price: "₹749",
        weekly: "₹4,699",
        monthly: "₹10,999",
        deposit: "₹4,500",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Luxury Mirror Wardrobe",
        type: "3 Door",
        material: "MDF + Mirror",
        storage: "9 Shelves",
        size: "80 × 50 × 22 in",
        price: "₹899",
        weekly: "₹5,599",
        monthly: "₹12,999",
        deposit: "₹5,500",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Compact Studio Almirah",
        type: "2 Door",
        material: "Steel",
        storage: "5 Shelves",
        size: "70 × 32 × 18 in",
        price: "₹399",
        weekly: "₹2,499",
        monthly: "₹5,999",
        deposit: "₹2,500",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1600&q=82",
      },

      {
        name: "Executive 4 Door Wardrobe",
        type: "4 Door",
        material: "Premium MDF",
        storage: "12 Shelves",
        size: "82 × 72 × 24 in",
        price: "₹1,099",
        weekly: "₹6,999",
        monthly: "₹15,999",
        deposit: "₹7,000",
        duration: "3–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=82",
      },

      {
        name: "Scandinavian Wardrobe",
        type: "2 Door",
        material: "Oak Finish",
        storage: "6 Shelves",
        size: "74 × 38 × 20 in",
        price: "₹649",
        weekly: "₹3,999",
        monthly: "₹9,499",
        deposit: "₹4,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=82",
      },

      {
        name: "Family Storage Wardrobe",
        type: "3 Door",
        material: "Engineered Wood",
        storage: "11 Shelves",
        size: "80 × 54 × 22 in",
        price: "₹849",
        weekly: "₹5,299",
        monthly: "₹12,499",
        deposit: "₹5,000",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1600&q=78",
      },

      {
        name: "Royal Master Wardrobe",
        type: "4 Door",
        material: "Premium Wood",
        storage: "14 Shelves",
        size: "84 × 78 × 26 in",
        price: "₹1,299",
        weekly: "₹8,299",
        monthly: "₹18,999",
        deposit: "₹8,000",
        duration: "3–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=78",
      },
    ];

    {
      /* =====================================================
     AUTO MOVE — EVERY 4 SECONDS
     ===================================================== */
    }

    useEffect(() => {
      const timer = setInterval(() => {
        setActiveAlmirah((current) => {
          const next = (current + 1) % almirahs.length;

          if (scrollRef.current) {
            const card = scrollRef.current.firstElementChild;

            const cardWidth = card?.offsetWidth || 410;

            scrollRef.current.scrollTo({
              left: next * (cardWidth + 20),

              behavior: "smooth",
            });
          }

          return next;
        });
      }, 4000);

      return () => clearInterval(timer);
    }, []);

    {
      /* =====================================================
     MANUAL LEFT / RIGHT
     ===================================================== */
    }

    const moveAlmirah = (direction) => {
      const next =
        (activeAlmirah + direction + almirahs.length) % almirahs.length;

      setActiveAlmirah(next);

      if (scrollRef.current) {
        const card = scrollRef.current.firstElementChild;

        const cardWidth = card?.offsetWidth || 410;

        scrollRef.current.scrollTo({
          left: next * (cardWidth + 20),

          behavior: "smooth",
        });
      }
    };

    return (
      <div className="relative mt-12">
        {/* =================================================
         LEFT CONTROL
         ================================================= */}

        <button
          type="button"
          onClick={() => moveAlmirah(-1)}
          className="absolute left-4 top-[36%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          ←
        </button>

        {/* =================================================
         RIGHT CONTROL
         ================================================= */}

        <button
          type="button"
          onClick={() => moveAlmirah(1)}
          className="absolute right-4 top-[36%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          →
        </button>

        {/* =================================================
         HORIZONTAL CARDS
         ================================================= */}

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 sm:px-8 lg:px-12"
        >
          {almirahs.map((item, index) => (
            <article
              key={item.name}
              className={`group min-w-[320px] snap-start overflow-hidden border bg-[#0a0c0a] transition-all duration-500 sm:min-w-[370px] lg:min-w-[410px] ${
                activeAlmirah === index
                  ? "border-orange-400/30 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
                  : "border-white/[0.08]"
              }`}
            >
              {/* =================================================
               IMAGE
               ================================================= */}

              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/10" />

                {/* INDEX */}

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/60 backdrop-blur-xl">
                    <span className="font-mono text-[9px] font-bold text-orange-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="text-[8px] font-black tracking-[0.2em] text-white/50">
                    / 10
                  </span>
                </div>

                {/* TYPE */}

                <div className="absolute right-4 top-4 border border-orange-400/20 bg-black/60 px-3 py-2 backdrop-blur-xl">
                  <p className="text-[7px] font-black uppercase tracking-[0.2em] text-orange-400">
                    {item.type}
                  </p>
                </div>

                {/* TITLE */}

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                    RK Furniture
                  </p>

                  <h3 className="mt-1 text-2xl font-black tracking-[-0.05em]">
                    {item.name}
                  </h3>
                </div>
              </div>

              {/* =================================================
               INFORMATION
               ================================================= */}

              <div className="p-5">
                {/* PRICE */}

                <div className="flex items-end justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Starting From
                    </p>

                    <p className="mt-1 text-3xl font-black text-orange-400">
                      {item.price}

                      <span className="ml-1 text-[8px] font-medium text-gray-500">
                        / day
                      </span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Monthly
                    </p>

                    <p className="mt-1 text-sm font-black">{item.monthly}</p>
                  </div>
                </div>

                {/* =================================================
                 SPECIFICATIONS
                 ================================================= */}

                <div className="mt-5">
                  <p className="mb-4 text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Almirah Specifications
                  </p>

                  <div className="grid grid-cols-2 border border-white/[0.07]">
                    <div className="border-b border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Material
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {item.material}
                      </p>
                    </div>

                    <div className="border-b border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Storage
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {item.storage}
                      </p>
                    </div>

                    <div className="border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Dimensions
                      </p>

                      <p className="mt-1 text-[9px] font-bold">{item.size}</p>
                    </div>

                    <div className="p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Deposit
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {item.deposit}
                      </p>
                    </div>
                  </div>
                </div>

                {/* =================================================
                 RENTAL PLANS
                 ================================================= */}

                <div className="mt-5 grid grid-cols-3 border-y border-white/[0.07]">
                  <div className="border-r border-white/[0.07] py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Daily
                    </p>

                    <p className="mt-1 text-[11px] font-black text-orange-400">
                      {item.price}
                    </p>
                  </div>

                  <div className="border-r border-white/[0.07] px-2 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Weekly
                    </p>

                    <p className="mt-1 text-[11px] font-black text-orange-400">
                      {item.weekly}
                    </p>
                  </div>

                  <div className="px-2 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Duration
                    </p>

                    <p className="mt-1 text-[9px] font-black text-gray-300">
                      {item.duration}
                    </p>
                  </div>
                </div>

                {/* =================================================
                 SERVICE
                 ================================================= */}

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Delivery
                    </span>

                    <span className="text-[9px] font-bold text-gray-300">
                      {item.delivery}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Installation
                    </span>

                    <span className="text-[9px] font-bold text-gray-300">
                      {item.installation}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Quality Check
                    </span>

                    <span className="flex items-center gap-2 text-[9px] font-bold text-orange-400">
                      <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
                      Inspected
                    </span>
                  </div>
                </div>

                {/* =================================================
                 CTA
                 ================================================= */}

                <button
                  type="button"
                  className="group mt-6 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_40px_rgba(255,165,0,0.15)]"
                >
                  <span className="text-[8px] font-black uppercase tracking-[0.25em]">
                    Rent This Almirah
                  </span>

                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* =================================================
         PAGINATION
         ================================================= */}

        <div className="mx-auto mt-2 flex max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2">
            {almirahs.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveAlmirah(index);

                  if (scrollRef.current) {
                    const card = scrollRef.current.firstElementChild;

                    const cardWidth = card?.offsetWidth || 410;

                    scrollRef.current.scrollTo({
                      left: index * (cardWidth + 20),

                      behavior: "smooth",
                    });
                  }
                }}
                className={`h-1 transition-all duration-500 ${
                  activeAlmirah === index
                    ? "w-10 bg-orange-400"
                    : "w-3 bg-white/10 hover:bg-white/30"
                }`}
                aria-label={`Show almirah ${index + 1}`}
              />
            ))}
          </div>

          <p className="hidden text-[7px] font-black uppercase tracking-[0.3em] text-gray-700 sm:block">
            ← Swipe / Scroll →
          </p>
        </div>

        {/* =================================================
         TRUST BAR
         ================================================= */}

        <div className="mx-auto mt-8 max-w-[1800px] border-t border-white/[0.07] px-5 pt-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Strong & Durable
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Cleaned Before Delivery
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Flexible Rental
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Doorstep Installation
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Easy Replacement
            </span>
          </div>
        </div>
      </div>
    );
  }
  function DiningTableRentalCarousel() {
    const scrollRef = useRef(null);

    const [activeDining, setActiveDining] = useState(0);

    const diningSets = [
      {
        name: "Nordic 4-Seater",
        seats: "4 Seater",
        material: "Engineered Wood",
        finish: "Oak Finish",
        size: "48 × 30 in",
        price: "₹449",
        weekly: "₹2,799",
        monthly: "₹6,499",
        deposit: "₹3,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Modern Family Set",
        seats: "6 Seater",
        material: "Solid Wood",
        finish: "Natural Wood",
        size: "60 × 36 in",
        price: "₹599",
        weekly: "₹3,699",
        monthly: "₹8,499",
        deposit: "₹4,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Luxury Marble Dining",
        seats: "6 Seater",
        material: "Marble + Metal",
        finish: "Premium Stone",
        size: "66 × 38 in",
        price: "₹899",
        weekly: "₹5,599",
        monthly: "₹12,999",
        deposit: "₹5,500",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Minimal White Dining",
        seats: "4 Seater",
        material: "MDF + Wood",
        finish: "Matte White",
        size: "48 × 30 in",
        price: "₹499",
        weekly: "₹3,099",
        monthly: "₹7,199",
        deposit: "₹3,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Executive 8-Seater",
        seats: "8 Seater",
        material: "Premium Wood",
        finish: "Walnut Finish",
        size: "78 × 40 in",
        price: "₹999",
        weekly: "₹6,299",
        monthly: "₹14,499",
        deposit: "₹6,000",
        duration: "3–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Compact Apartment Set",
        seats: "4 Seater",
        material: "Engineered Wood",
        finish: "Ash Finish",
        size: "46 × 28 in",
        price: "₹399",
        weekly: "₹2,499",
        monthly: "₹5,799",
        deposit: "₹2,500",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Royal 10-Seater",
        seats: "10 Seater",
        material: "Solid Sheesham",
        finish: "Dark Walnut",
        size: "84 × 42 in",
        price: "₹1,199",
        weekly: "₹7,499",
        monthly: "₹17,499",
        deposit: "₹7,500",
        duration: "3–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Scandinavian Dining Set",
        seats: "6 Seater",
        material: "Oak Wood",
        finish: "Light Oak",
        size: "62 × 34 in",
        price: "₹649",
        weekly: "₹3,999",
        monthly: "₹9,299",
        deposit: "₹4,000",
        duration: "1–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Premium 8-Seater",
        seats: "8 Seater",
        material: "Wood + Upholstery",
        finish: "Espresso Finish",
        size: "76 × 40 in",
        price: "₹899",
        weekly: "₹5,699",
        monthly: "₹13,199",
        deposit: "₹5,500",
        duration: "2–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
      },

      {
        name: "Grand 12-Seater",
        seats: "12 Seater",
        material: "Premium Solid Wood",
        finish: "Royal Walnut",
        size: "96 × 44 in",
        price: "₹1,399",
        weekly: "₹8,999",
        monthly: "₹20,999",
        deposit: "₹9,000",
        duration: "3–365 Days",
        delivery: "Free Delivery",
        installation: "Included",
        image:
          "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=90",
      },
    ];

    /* =====================================================
     AUTO CHANGE — EVERY 4 SECONDS
     ===================================================== */

    useEffect(() => {
      const timer = setInterval(() => {
        setActiveDining((current) => {
          const next = (current + 1) % diningSets.length;

          if (scrollRef.current) {
            const card = scrollRef.current.firstElementChild;

            const cardWidth = card?.offsetWidth || 410;

            scrollRef.current.scrollTo({
              left: next * (cardWidth + 20),

              behavior: "smooth",
            });
          }

          return next;
        });
      }, 4000);

      return () => clearInterval(timer);
    }, []);

    /* =====================================================
     MANUAL NAVIGATION
     ===================================================== */

    const moveDining = (direction) => {
      const next =
        (activeDining + direction + diningSets.length) % diningSets.length;

      setActiveDining(next);

      if (scrollRef.current) {
        const card = scrollRef.current.firstElementChild;

        const cardWidth = card?.offsetWidth || 410;

        scrollRef.current.scrollTo({
          left: next * (cardWidth + 20),

          behavior: "smooth",
        });
      }
    };

    return (
      <div className="relative mt-12">
        {/* LEFT */}

        <button
          type="button"
          onClick={() => moveDining(-1)}
          className="absolute left-4 top-[37%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          ←
        </button>

        {/* RIGHT */}

        <button
          type="button"
          onClick={() => moveDining(1)}
          className="absolute right-4 top-[37%] z-30 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-white/10 bg-black/80 text-xl backdrop-blur-xl transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-black lg:flex"
        >
          →
        </button>

        {/* =================================================
         CARDS
         ================================================= */}

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-8 scrollbar-none sm:px-8 lg:px-12"
        >
          {diningSets.map((item, index) => (
            <article
              key={item.name}
              className={`group min-w-[320px] snap-start overflow-hidden border bg-[#0a0c0a] transition-all duration-500 sm:min-w-[370px] lg:min-w-[410px] ${
                activeDining === index
                  ? "border-orange-400/30 shadow-[0_30px_90px_rgba(0,0,0,0.5)]"
                  : "border-white/[0.08]"
              }`}
            >
              {/* =================================================
               IMAGE
               ================================================= */}

              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                {/* NUMBER */}

                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/60 backdrop-blur-xl">
                    <span className="font-mono text-[9px] font-bold text-orange-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="text-[8px] font-black text-white/50">
                    / 10
                  </span>
                </div>

                {/* SEATS */}

                <div className="absolute right-4 top-4 border border-orange-400/20 bg-black/60 px-3 py-2 backdrop-blur-xl">
                  <p className="text-[7px] font-black uppercase tracking-[0.2em] text-orange-400">
                    {item.seats}
                  </p>
                </div>

                {/* TITLE */}

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[7px] font-black uppercase tracking-[0.3em] text-orange-400">
                    RK Furniture Dining
                  </p>

                  <h3 className="mt-1 text-2xl font-black tracking-[-0.05em]">
                    {item.name}
                  </h3>
                </div>
              </div>

              {/* =================================================
               DETAILS
               ================================================= */}

              <div className="p-5">
                {/* PRICE */}

                <div className="flex items-end justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Starting From
                    </p>

                    <p className="mt-1 text-3xl font-black text-orange-400">
                      {item.price}

                      <span className="ml-1 text-[8px] font-medium text-gray-500">
                        / day
                      </span>
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                      Monthly
                    </p>

                    <p className="mt-1 text-sm font-black text-orange-400">{item.monthly}</p>
                  </div>
                </div>

                {/* SPECIFICATIONS */}

                <div className="mt-5">
                  <p className="mb-4 text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Dining Set Specifications
                  </p>

                  <div className="grid grid-cols-2 border border-white/[0.07]">
                    <div className="border-b border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Material
                      </p>

                      <p className="mt-1 text-[9px] font-bold">
                        {item.material}
                      </p>
                    </div>

                    <div className="border-b border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Seating
                      </p>

                      <p className="mt-1 text-[9px] font-bold">{item.seats}</p>
                    </div>

                    <div className="border-r border-white/[0.07] p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Finish
                      </p>

                      <p className="mt-1 text-[9px] font-bold">{item.finish}</p>
                    </div>

                    <div className="p-3">
                      <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                        Table Size
                      </p>

                      <p className="mt-1 text-[9px] font-bold">{item.size}</p>
                    </div>
                  </div>
                </div>

                {/* RENTAL PLANS */}

                <div className="mt-5 grid grid-cols-3 border-y border-white/[0.07]">
                  <div className="border-r border-white/[0.07] py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Daily
                    </p>

                    <p className="mt-1 text-[11px] font-black text-orange-400">
                      {item.price}
                    </p>
                  </div>

                  <div className="border-r border-white/[0.07] px-2 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Weekly
                    </p>

                    <p className="mt-1 text-[11px] font-black text-orange-400">{item.weekly}</p>
                  </div>

                  <div className="px-2 py-4">
                    <p className="text-[7px] uppercase tracking-[0.15em] text-gray-600">
                      Deposit
                    </p>

                    <p className="mt-1 text-[9px] font-black text-orange-400">
                      {item.deposit}
                    </p>
                  </div>
                </div>

                {/* RENTAL INFORMATION */}

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Rental Duration
                    </span>

                    <span className="text-[9px] font-bold">
                      {item.duration}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Delivery
                    </span>

                    <span className="text-[9px] font-bold">
                      {item.delivery}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Installation
                    </span>

                    <span className="text-[9px] font-bold">
                      {item.installation}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-[0.15em] text-gray-600">
                      Condition
                    </span>

                    <span className="flex items-center gap-2 text-[9px] font-bold text-orange-400">
                      <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
                      Professionally Checked
                    </span>
                  </div>
                </div>

                {/* CTA */}

                <button
                  type="button"
                  className="group mt-6 flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_40px_rgba(245,158,10,0.15)]"
                >
                  <span className="text-[8px] font-black uppercase tracking-[0.25em]">
                    Rent Dining Set
                  </span>

                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* =================================================
         PAGINATION
         ================================================= */}

        <div className="mx-auto mt-2 flex max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2">
            {diningSets.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveDining(index);

                  if (scrollRef.current) {
                    const card = scrollRef.current.firstElementChild;

                    const cardWidth = card?.offsetWidth || 410;

                    scrollRef.current.scrollTo({
                      left: index * (cardWidth + 20),

                      behavior: "smooth",
                    });
                  }
                }}
                className={`h-1 transition-all duration-500 ${
                  activeDining === index
                    ? "w-10 bg-orange-400"
                    : "w-3 bg-white/10 hover:bg-white/30"
                }`}
                aria-label={`Show dining set ${index + 1}`}
              />
            ))}
          </div>

          <p className="hidden text-[7px] font-black uppercase tracking-[0.3em] text-gray-700 sm:block">
            ← Drag / Swipe / Scroll →
          </p>
        </div>

        {/* =================================================
         TRUST FEATURES
         ================================================= */}

        <div className="mx-auto mt-8 max-w-[1800px] border-t border-white/[0.07] px-5 pt-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Professionally Cleaned
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Strong & Durable
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Flexible Rental Plans
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Doorstep Delivery
            </span>

            <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
              ✓ Easy Replacement
            </span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden bg-[#070806] text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-12%] top-[15%] h-[420px] w-[420px] rounded-full bg-orange-400/[0.035] blur-[130px]" />

          <div className="absolute bottom-[-15%] right-[-8%] h-[450px] w-[450px] rounded-full bg-emerald-400/[0.025] blur-[140px]" />
        </div>

        {/* MAIN */}

        <div className="relative mx-auto flex min-h-[88vh] max-w-[1800px] flex-col justify-center px-5 py-20 sm:px-8 lg:px-12">
          {/* TOP LABEL */}

          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-orange-400" />

              <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                RK Rental / Furniture
              </span>
            </div>

            <div className="hidden items-center gap-3 sm:flex">
              <span className="text-[8px] font-mono tracking-[0.25em] text-gray-600">
                10 COLLECTIONS
              </span>

              <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
            </div>
          </div>


          <div className="grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

            <div className="relative z-10">
              <p className="mb-4 text-[8px] font-black uppercase tracking-[0.35em] text-gray-600">
                Furniture For Every Space
              </p>

              {/* HEADING — intentionally smaller */}

              <h1 className="max-w-xl text-4xl font-black leading-[0.9] tracking-[-0.06em] sm:text-5xl lg:text-6xl">
                FURNISH
                <span className="text-gray-600"> YOUR</span>
                <span className="block text-orange-400">SPACE.</span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-7 text-gray-500">
                Premium furniture on rent for homes, offices, studios and
                events. Choose what you need, keep it for as long as you want.
              </p>

              {/* QUICK BENEFITS */}

              <div className="mt-8 grid max-w-md grid-cols-3 border-y border-white/[0.08]">
                <div className="border-r border-white/[0.08] py-4">
                  <p className="text-lg font-black text-orange-400">10+</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.15em] text-gray-600">
                    Collections
                  </p>
                </div>

                <div className="border-r border-white/[0.08] px-3 py-4">
                  <p className="text-lg font-black text-orange-400">1 Day</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.15em] text-gray-600">
                    Minimum Rent
                  </p>
                </div>

                <div className="px-3 py-4">
                  <p className="text-lg font-black text-orange-400">24/7</p>

                  <p className="mt-1 text-[7px] font-black uppercase tracking-[0.15em] text-gray-600">
                    Support
                  </p>
                </div>
              </div>

              {/* CTA */}

              <button
                type="button"
                className="group mt-8 flex items-center gap-5 bg-orange-400 px-6 py-4 text-[9px] font-black uppercase tracking-[0.25em] text-gray-950 transition-all duration-300 hover:bg-orange-300 hover:shadow-[0_0_45px_rgba(245,158,10,0.15)]"
              >
                Explore Furniture
                <span className="flex h-8 w-8 items-center justify-center bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>


            <FurnitureAutoShowcase />
          </div>


          <div className="mt-12 flex items-center justify-between border-t border-white/[0.07] pt-5">
            <p className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-700">
              Furniture Rental • Flexible Duration • Doorstep Delivery
            </p>

            <div className="hidden items-center gap-3 sm:flex">
              <span className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-700">
                Auto Changing
              </span>

              <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
            </div>
          </div>
        </div>
      </section>
      {/* =========================================================
   FURNITURE DETAILS — SECTION 02
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#050705] py-28 text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-orange-400/[0.025] blur-[150px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-orange-400/[0.025] blur-[150px]" />

        {/* =====================================================
     HEADER
     ===================================================== */}

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  Bedroom Collection / 02
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[0.88] tracking-[-0.07em] sm:text-5xl lg:text-6xl">
                SLEEP IN
                <span className="text-gray-600"> STYLE.</span>
                <span className="block text-orange-400">RENT YOUR BED.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-sm leading-7 text-gray-500">
                From compact single beds to premium king-size setups, choose a
                verified bed, rent it for your preferred duration and get it
                delivered directly to your doorstep.
              </p>
            </div>
          </div>

          {/* TOP STATS */}

          <div className="mt-10 flex flex-wrap gap-3">
            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                10 Beds
              </span>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                Daily / Weekly / Monthly
              </span>
            </div>

            <div className="border border-orange-400/20 bg-orange-400/[0.03] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-orange-400">
                Doorstep Delivery
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
     BED CAROUSEL
     ===================================================== */}

        <BedRentalCarousel />
      </section>
      {/* =========================================================
   FURNITURE DETAILS — SECTION 03
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#080908] py-28 text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute left-[-12%] top-[25%] h-[450px] w-[450px] rounded-full bg-orange-400/[0.025] blur-[150px]" />

        <div className="pointer-events-none absolute bottom-[-15%] right-[-8%] h-[500px] w-[500px] rounded-full bg-orange-400/[0.025] blur-[150px]" />

        {/* =====================================================
     HEADER
     ===================================================== */}

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  Living Room Collection / 03
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[0.88] tracking-[-0.07em] sm:text-5xl lg:text-6xl">
                SIT
                <span className="text-gray-600"> BETTER.</span>
                <span className="block text-orange-400">RENT BETTER.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-sm leading-7 text-gray-500">
                Transform your living room without buying expensive furniture.
                Pick your favourite sofa, choose your rental duration and enjoy
                premium comfort at home.
              </p>
            </div>
          </div>

          {/* =================================================
       FEATURE STRIP
       ================================================= */}

          <div className="mt-10 flex flex-wrap gap-3">
            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                10 Sofa Styles
              </span>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                1–365 Days
              </span>
            </div>

            <div className="border border-orange-400/20 bg-orange-400/[0.03] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-orange-400">
                Doorstep Setup
              </span>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                Verified Condition
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
     SOFA CAROUSEL
     ===================================================== */}

        <SofaRentalCarousel />
      </section>
      {/* =========================================================
   FURNITURE DETAILS — SECTION 04
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#050605] py-28 text-white">
        {/* PREMIUM BACKGROUND */}

        <div className="pointer-events-none absolute left-[-15%] top-[20%] h-[500px] w-[500px] rounded-full bg-orange-400/[0.025] blur-[160px]" />

        <div className="pointer-events-none absolute bottom-[-20%] right-[-10%] h-[550px] w-[550px] rounded-full bg-orange-400/[0.02] blur-[170px]" />

        {/* =====================================================
     HEADER
     ===================================================== */}

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  Storage Collection / 04
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[0.88] tracking-[-0.07em] sm:text-5xl lg:text-6xl">
                STORE
                <span className="text-gray-600"> SMART.</span>
                <span className="block text-orange-400">RENT MORE.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-sm leading-7 text-gray-500">
                Premium wardrobes and almirahs for bedrooms, offices, hostels
                and temporary homes. Choose the size you need, select your
                rental period and get it delivered to your door.
              </p>
            </div>
          </div>

          {/* =================================================
       COLLECTION FEATURES
       ================================================= */}

          <div className="mt-10 flex flex-wrap gap-3">
            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                10 Wardrobes
              </span>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                1–365 Days
              </span>
            </div>

            <div className="border border-orange-400/20 bg-orange-400/[0.03] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-orange-400">
                Doorstep Delivery
              </span>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                Flexible Rental
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
     ALMIRAH COLLECTION
     ===================================================== */}

        <AlmirahRentalCarousel />
      </section>
      {/* =========================================================
   FURNITURE DETAILS — SECTION 05
   ========================================================= */}

      <section className="relative overflow-hidden bg-[#060706] py-28 text-white">
        {/* BACKGROUND */}

        <div className="pointer-events-none absolute left-[-15%] top-[25%] h-[500px] w-[500px] rounded-full bg-amber-400/[0.025] blur-[160px]" />

        <div className="pointer-events-none absolute bottom-[-20%] right-[-10%] h-[550px] w-[550px] rounded-full bg-orange-400/[0.025] blur-[170px]" />

        {/* =====================================================
     HEADER
     ===================================================== */}

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-14 bg-orange-400" />

                <span className="text-[8px] font-black uppercase tracking-[0.45em] text-orange-400">
                  Dining Collection / 05
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[0.88] tracking-[-0.07em] sm:text-5xl lg:text-6xl">
                DINE
                <span className="text-gray-600"> IN STYLE.</span>
                <span className="block text-orange-400">RENT THE MOMENT.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="text-sm leading-7 text-gray-500">
                Premium dining table sets for apartments, family homes, events,
                temporary stays and furnished spaces. Pick your ideal size,
                rental duration and style.
              </p>
            </div>
          </div>

          {/* FEATURES */}

          <div className="mt-10 flex flex-wrap gap-3">
            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                10 Dining Sets
              </span>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                2–12 Seats
              </span>
            </div>

            <div className="border border-orange-400/20 bg-orange-400/[0.03] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-orange-400">
                Doorstep Delivery
              </span>
            </div>

            <div className="border border-white/[0.08] bg-white/[0.02] px-5 py-3">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">
                Flexible Rental
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
     DINING CAROUSEL
     ===================================================== */}

        <DiningTableRentalCarousel />
      </section>
    </>
  );
};
export default FurnitureDetails;
