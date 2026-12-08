import { useState } from "react";
import { Link } from "react-router-dom";
export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    console.log("Register Data:", formData);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050605] text-white">
      {/* =====================================================
         BACKGROUND
         ===================================================== */}

      <div className="pointer-events-none absolute -left-40 top-0 h-[550px] w-[550px] rounded-full bg-orange-400/[0.035] blur-[170px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-orange-400/[0.025] blur-[180px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* =====================================================
         MAIN
         ===================================================== */}

      <div className="relative mx-auto flex min-h-screen max-w-[1800px]">
        {/* =================================================
           LEFT BRAND SECTION
           ================================================= */}

        <section className="relative hidden w-[43%] overflow-hidden border-r border-white/[0.07] lg:flex">
          <div className="relative flex w-full flex-col justify-between p-12 xl:p-16">
            {/* LOGO */}

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-orange-400 text-sm font-black text-gray-950">
                RK
              </div>

              <div>
                <p className="text-sm font-black tracking-[-0.04em]">
                  RK RENTAL
                </p>

                <p className="text-[6px] font-black uppercase tracking-[0.35em] text-gray-600">
                  Rent Anything. Anywhere.
                </p>
              </div>
            </div>

            {/* CENTER */}

            <div className="max-w-xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-12 bg-orange-400" />

                <span className="text-[7px] font-black uppercase tracking-[0.4em] text-orange-400">
                  Create Your Account
                </span>
              </div>

              {/* COMPACT HEADING */}

              <h1 className="text-4xl font-black leading-[0.9] tracking-[-0.07em] xl:text-5xl">
                START YOUR
                <span className="block text-gray-600">RENTAL</span>
                <span className="block text-orange-400">JOURNEY.</span>
              </h1>

              <p className="mt-7 max-w-md text-s leading-7 text-gray-500">
                Create your RK Rental account and discover cars, bikes, houses
                and furniture available for flexible rental.
              </p>

              {/* BENEFITS */}

              <div className="mt-10 space-y-3 text-s">
                {[
                  "One account for all rental categories",
                  "Manage bookings from one dashboard",
                  "Personalized rental recommendations",
                  "Fast & secure account access",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 border-b border-white/[0.06] pb-3"
                  >
                    <span className="font-mono text-[7px] text-orange-400">
                      0{index + 1}
                    </span>

                    <span className="text-[9px] font-bold text-gray-500">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* BOTTOM */}

            <div className="flex items-center justify-between">
              <span className="font-mono text-[7px] uppercase tracking-[0.25em] text-gray-700">
                RK / REGISTER / 001
              </span>

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />

                <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                  Registration Open
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
           RIGHT REGISTER FORM
           ================================================= */}

        <section className="flex w-full items-center justify-center px-5 py-12 sm:px-8 lg:w-[57%] lg:px-14">
          <div className="w-full max-w-[650px]">
            {/* MOBILE LOGO */}

            <div className="mb-10 flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center bg-orange-400 text-sm font-black text-gray-950">
                RK
              </div>

              <div>
                <p className="text-sm font-black">RK RENTAL</p>

                <p className="text-[6px] font-black uppercase tracking-[0.3em] text-gray-600">
                  Rent Anything. Anywhere.
                </p>
              </div>
            </div>

            {/* REGISTER CARD */}

            <div className="border border-white/[0.08] bg-[#090b09] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.4)] sm:p-9">
              {/* HEADER */}

              <div className="mb-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-px w-10 bg-orange-400" />

                  <span className="text-[7px] font-black uppercase tracking-[0.4em] text-orange-400">
                    New Member
                  </span>
                </div>

                {/* SMALL HEADING */}

                <h2 className="text-3xl font-black tracking-[-0.06em] sm:text-4xl">
                  CREATE
                  <span className="text-gray-600"> ACCOUNT.</span>
                </h2>

                <p className="mt-3 text-xs leading-6 text-gray-600">
                  Enter your details to create your RK Rental account.
                </p>
              </div>

              {/* FORM */}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* =========================================
                   NAME + PHONE
                   ========================================= */}

                <div className="grid gap-6 sm:grid-cols-2">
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
                      placeholder="Your full name"
                      className="mt-3 w-full border-b border-white/[0.12] bg-transparent py-4 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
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
                      className="mt-3 w-full border-b border-white/[0.12] bg-transparent py-4 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                    />
                  </div>
                </div>

                {/* =========================================
                   EMAIL
                   ========================================= */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Email Address
                  </label>

                  <div className="relative mt-3">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-600">
                      @
                    </span>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="w-full border border-white/[0.08] bg-white/[0.015] py-4 pl-10 pr-4 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                    />
                  </div>
                </div>

                {/* =========================================
                   LOCATION
                   ========================================= */}

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                      Your Location
                    </label>

                    <span className="text-[7px] font-black uppercase tracking-[0.15em] text-orange-400">
                      Important
                    </span>
                  </div>

                  <div className="relative mt-3">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-orange-400">
                      ◉
                    </span>

                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      placeholder="City / Area / State"
                      className="w-full border border-orange-400/20 bg-orange-400/[0.015] py-4 pl-11 pr-4 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                    />
                  </div>

                  <p className="mt-2 text-[7px] leading-5 text-gray-700">
                    Your location helps us show rental options and availability
                    around you.
                  </p>
                </div>

                {/* =========================================
                   PASSWORD + CONFIRM
                   ========================================= */}

                <div className="grid gap-6 sm:grid-cols-2">
                  {/* PASSWORD */}

                  <div>
                    <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                      Password
                    </label>

                    <div className="relative mt-3">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={6}
                        placeholder="Create password"
                        className="w-full border border-white/[0.08] bg-white/[0.015] px-4 py-4 pr-14 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[7px] font-black uppercase tracking-[0.1em] text-gray-600 hover:text-orange-400"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  {/* CONFIRM */}

                  <div>
                    <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                      Confirm Password
                    </label>

                    <div className="relative mt-3">
                      <input
                        type={showConfirm ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        minLength={6}
                        placeholder="Repeat password"
                        className="w-full border border-white/[0.08] bg-white/[0.015] px-4 py-4 pr-14 text-xs font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                      />

                      <button
                        type="button"
                        onClick={() => setShowConfirm((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[7px] font-black uppercase tracking-[0.1em] text-gray-600 hover:text-orange-400"
                      >
                        {showConfirm ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* =========================================
   AUTO LOCATION
   ========================================= */}

                <button
                  type="button"
                  onClick={() => {
                    if (!navigator.geolocation) {
                      alert("Geolocation is not supported by your browser.");
                      return;
                    }

                    navigator.geolocation.getCurrentPosition(
                      (position) => {
                        const { latitude, longitude } = position.coords;

                        console.log("User Location:", {
                          latitude,
                          longitude,
                        });

                        alert(
                          `Location detected successfully!\n\nLatitude: ${latitude}\nLongitude: ${longitude}`,
                        );
                      },
                      (error) => {
                        if (error.code === error.PERMISSION_DENIED) {
                          alert(
                            "Please allow location permission to detect your location.",
                          );
                        } else {
                          alert("Unable to detect your location.");
                        }
                      },
                      {
                        enableHighAccuracy: true,
                        timeout: 10000,
                        maximumAge: 0,
                      },
                    );
                  }}
                  className="group flex w-full cursor-pointer items-start gap-4 border border-white/[0.07] bg-white/[0.015] p-4 text-left transition-all duration-500 hover:border-orange-400/40 hover:bg-orange-400/[0.025]"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-orange-400/20 text-xs text-orange-400 transition-all duration-500 group-hover:border-orange-400 group-hover:bg-orange-400 group-hover:text-gray-950">
                    ◉
                  </div>

                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400 transition-colors group-hover:text-orange-400">
                      Location-Based Rentals
                    </p>

                    <p className="mt-1 text-[7px] leading-5 text-gray-700">
                      Click here to automatically detect your current location
                      and discover nearby rental options.
                    </p>
                  </div>

                  <span className="ml-auto text-gray-700 transition-all duration-300 group-hover:translate-x-1 group-hover:text-orange-400">
                    ↗
                  </span>
                </button>

                {/* =========================================
                   TERMS
                   ========================================= */}

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleChange}
                    required
                    className="mt-0.5 h-3.5 w-3.5 accent-orange-400"
                  />

                  <span className="text-[8px] leading-5 text-gray-600">
                    I agree to RK Rental's{" "}
                    <button
                      type="button"
                      className="font-black text-orange-400"
                    >
                      Terms
                    </button>{" "}
                    and{" "}
                    <button
                      type="button"
                      className="font-black text-orange-400"
                    >
                      Privacy Policy
                    </button>
                    .
                  </span>
                </label>

                {/* =========================================
                   REGISTER BUTTON
                   ========================================= */}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_60px_rgba(255,165,0,0.18)]"
                >
                  <span className="text-[8px] font-black uppercase tracking-[0.3em]">
                    Create My Account
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>
              </form>

              {/* =========================================
                 LOGIN
                 ========================================= */}

              <div className="mt-8 border-t border-white/[0.07] pt-7 text-center">
                <p className="text-[8px] text-gray-600">
                  Already have an account?
                  <Link
                    to="/login"
                    className="ml-2 font-black text-orange-400 transition-all duration-300 hover:text-orange-300 hover:underline"
                  >
                    Login
                  </Link>
                </p>
              </div>
            </div>

            {/* SECURITY */}

            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="flex h-5 w-5 items-center justify-center border border-orange-400/20 text-[8px] text-orange-400">
                ✓
              </span>

              <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-700">
                Secure Registration
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
