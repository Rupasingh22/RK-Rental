import { useState } from "react";

export default function GetStarted() {
  const [location, setLocation] = useState("");
  const [detecting, setDetecting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    item: "",
    startDate: "",
    duration: "1",
    quantity: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ===============================
     AUTO LOCATION DETECTION
     =============================== */

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Location is not supported by your browser.");
      return;
    }

    setDetecting(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          );

          const data = await response.json();

          const address = data.address || {};

          const fullAddress = [
            address.house_number,
            address.road,
            address.suburb,
            address.city || address.town || address.village,
            address.state,
            address.postcode,
          ]
            .filter(Boolean)
            .join(", ");

          setLocation(
            fullAddress || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
          );
        } catch (error) {
          setLocation(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
        }

        setDetecting(false);
      },

      () => {
        setDetecting(false);
        alert("Location permission denied. Please allow location access.");
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  };

  /* ===============================
     SUBMIT
     =============================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!location) {
      alert("Please detect your location.");
      return;
    }

    if (!formData.item) {
      alert("Please select what you want to rent.");
      return;
    }

    console.log({
      ...formData,
      location,
    });

    alert("Rental request created successfully!");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050605] text-white">
      {/* ===============================
          BACKGROUND
          =============================== */}

      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-orange-400/[0.04] blur-[170px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-emerald-400/[0.025] blur-[180px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 py-12 sm:px-8 lg:px-12">
        {/* ===============================
            HEADER
            =============================== */}

        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-orange-400" />

            <span className="text-[7px] font-black uppercase tracking-[0.45em] text-orange-400">
              RK Rental / Get Started
            </span>

            <span className="h-px w-10 bg-orange-400" />
          </div>

          <h1 className="text-4xl font-black tracking-[-0.07em] sm:text-5xl">
            START YOUR
            <span className="text-orange-400"> RENTAL.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-gray-600">
            Tell us about yourself, choose what you need, and we'll help you
            find the perfect rental near you.
          </p>
        </div>

        {/* ===============================
            MAIN CARD
            =============================== */}

        <div className="mx-auto max-w-6xl border border-white/[0.08] bg-[#090b09] shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
          <form onSubmit={handleSubmit}>
            {/* ===============================
                USER INFORMATION
                =============================== */}

            <div className="border-b border-white/[0.07] p-6 sm:p-9">
              <div className="mb-7 flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center bg-orange-400 text-xs font-black text-gray-950">
                  01
                </span>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Personal Details
                  </p>

                  <p className="mt-1 text-[7px] text-gray-700">
                    Tell us who is making the rental request
                  </p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {/* NAME */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="mt-3 w-full border border-white/[0.08] bg-white/[0.015] px-4 py-4 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                  />
                </div>

                {/* EMAIL */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="mt-3 w-full border border-white/[0.08] bg-white/[0.015] px-4 py-4 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                  />
                </div>

                {/* PHONE */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="mt-3 w-full border border-white/[0.08] bg-white/[0.015] px-4 py-4 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                  />
                </div>
              </div>
            </div>

            {/* ===============================
                LOCATION
                =============================== */}

            <div className="border-b border-white/[0.07] p-6 sm:p-9">
              <div className="mb-7 flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center bg-orange-400 text-xs font-black text-gray-950">
                  02
                </span>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Rental Location
                  </p>

                  <p className="mt-1 text-[7px] text-gray-700">
                    Where do you want your rental?
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-orange-400">
                  ◉
                </span>

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Your complete address will appear here..."
                  className="w-full border border-white/[0.08] bg-white/[0.015] py-5 pl-11 pr-40 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                />

                <button
                  type="button"
                  onClick={detectLocation}
                  disabled={detecting}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-400 px-4 py-3 text-[7px] font-black uppercase tracking-[0.12em] text-gray-950 transition-all duration-300 hover:bg-orange-300 disabled:opacity-50"
                >
                  {detecting ? "Detecting..." : "Detect Location"}
                </button>
              </div>

              <p className="mt-3 text-[7px] leading-5 text-gray-700">
                Click "Detect Location" and allow browser permission. Your
                current address will be added automatically.
              </p>
            </div>

            {/* ===============================
                RENTAL ITEM
                =============================== */}

            <div className="border-b border-white/[0.07] p-6 sm:p-9">
              <div className="mb-7 flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center bg-orange-400 text-xs font-black text-gray-950">
                  03
                </span>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Choose Your Rental
                  </p>

                  <p className="mt-1 text-[7px] text-gray-700">
                    Select what you want to rent
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    name: "Cars",
                    icon: "🚘",
                    text: "Luxury & Daily",
                  },
                  {
                    name: "Bikes",
                    icon: "🏍️",
                    text: "Sport & Classic",
                  },
                  {
                    name: "Houses",
                    icon: "⌂",
                    text: "Short & Long Stay",
                  },
                  {
                    name: "Furniture",
                    icon: "▦",
                    text: "Home Essentials",
                  },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        item: item.name,
                      }))
                    }
                    className={`group relative min-h-[125px] border p-5 text-left transition-all duration-500 ${
                      formData.item === item.name
                        ? "border-orange-400 bg-orange-400 text-gray-950 shadow-[0_0_40px_rgba(230,163,53,0.12)]"
                        : "border-white/[0.08] bg-white/[0.015] text-gray-500 hover:border-orange-400/40 hover:text-white"
                    }`}
                  >
                    <span className="text-2xl">{item.icon}</span>

                    <p className="mt-5 text-[9px] font-black uppercase tracking-[0.18em]">
                      {item.name}
                    </p>

                    <p className="mt-1 text-[7px] opacity-50">{item.text}</p>

                    {formData.item === item.name && (
                      <span className="absolute right-3 top-3 text-xs font-black">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* ===============================
                RENTAL DETAILS
                =============================== */}

            <div className="border-b border-white/[0.07] p-6 sm:p-9">
              <div className="mb-7 flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center bg-orange-400 text-xs font-black text-gray-950">
                  04
                </span>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                    Rental Details
                  </p>

                  <p className="mt-1 text-[7px] text-gray-700">
                    Select your rental period
                  </p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                {/* START DATE */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    className="mt-3 w-full border border-white/[0.08] bg-white/[0.015] px-4 py-4 text-xs font-bold text-white outline-none focus:border-orange-400"
                  />
                </div>

                {/* DURATION */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Rental Duration
                  </label>

                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="mt-3 w-full border border-white/[0.08] bg-[#090b09] px-4 py-4 text-xs font-bold text-white outline-none focus:border-orange-400"
                  >
                    <option value="1">1 Day</option>
                    <option value="2">2 Days</option>
                    <option value="3">3 Days</option>
                    <option value="7">1 Week</option>
                    <option value="15">15 Days</option>
                    <option value="30">1 Month</option>
                  </select>
                </div>

                {/* QUANTITY */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Quantity
                  </label>

                  <div className="mt-3 flex h-[50px] border border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          quantity: Math.max(1, Number(prev.quantity) - 1),
                        }))
                      }
                      className="w-12 text-gray-500 transition-colors hover:bg-orange-400 hover:text-gray-950"
                    >
                      −
                    </button>

                    <div className="flex flex-1 items-center justify-center">
                      <span className="text-xs font-black">
                        {formData.quantity}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          quantity: Number(prev.quantity) + 1,
                        }))
                      }
                      className="w-12 text-gray-500 transition-colors hover:bg-orange-400 hover:text-gray-950"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* ===============================
                SUMMARY
                =============================== */}

            <div className="p-6 sm:p-9">
              <div className="border border-orange-400/15 bg-orange-400/[0.02] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">
                      Your Rental Request
                    </p>

                    <p className="mt-1 text-[7px] text-gray-700">
                      Review your details before continuing
                    </p>
                  </div>

                  <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-[6px] uppercase tracking-[0.2em] text-gray-700">
                      Customer
                    </p>

                    <p className="mt-1 truncate text-[8px] font-bold text-gray-400">
                      {formData.name || "Not added"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[6px] uppercase tracking-[0.2em] text-gray-700">
                      Phone
                    </p>

                    <p className="mt-1 truncate text-[8px] font-bold text-gray-400">
                      {formData.phone || "Not added"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[6px] uppercase tracking-[0.2em] text-gray-700">
                      Rental
                    </p>

                    <p className="mt-1 text-[8px] font-bold text-orange-400">
                      {formData.item || "Not selected"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[6px] uppercase tracking-[0.2em] text-gray-700">
                      Duration
                    </p>

                    <p className="mt-1 text-[8px] font-bold text-gray-400">
                      {formData.duration} day(s)
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-5">
                  <p className="text-[6px] uppercase tracking-[0.2em] text-gray-700">
                    Delivery / Rental Address
                  </p>

                  <p className="mt-1 text-[8px] font-bold text-gray-400">
                    {location || "Location not detected"}
                  </p>
                </div>
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className="group mt-6 flex w-full items-center justify-between bg-orange-400 px-6 py-5 text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_70px_rgba(245,158,11,0.18)]"
              >
                <span className="text-[8px] font-black uppercase tracking-[0.3em]">
                  Find My Perfect Rental
                </span>

                <span className="flex h-9 w-9 items-center justify-center bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* FOOTER */}

        <div className="mt-6 flex items-center justify-center gap-3">
          <span className="flex h-5 w-5 items-center justify-center border border-orange-400/20 text-[8px] text-orange-400">
            ✓
          </span>

          <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-700">
            RK Rental / Secure Rental Experience
          </p>
        </div>
      </div>
    </main>
  );
}
