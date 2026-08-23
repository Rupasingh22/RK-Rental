import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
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

    console.log("Login Data:", formData);
  };

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#050605] text-white">
      <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-orange-400/[0.035] blur-[160px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-emerald-400/[0.025] blur-[170px]" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <section className="relative hidden w-[48%] overflow-hidden border-r border-white/[0.07] lg:flex">
        {/* Decorative blocks */}

        <div className="absolute left-10 top-10 h-24 w-24 border-l border-t border-orange-400/30" />

        <div className="absolute bottom-10 right-10 h-24 w-24 border-b border-r border-orange-400/30" />

        <div className="relative flex w-full flex-col justify-between p-12 xl:p-16">
          {/* LOGO */}

          <div>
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
          </div>

          {/* CENTER CONTENT */}

          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-12 bg-orange-400" />

              <span className="text-[7px] font-black uppercase tracking-[0.4em] text-orange-400">
                Welcome Back
              </span>
            </div>

            {/* SMALL HEADING */}

            <h1 className="text-4xl font-black leading-[0.9] tracking-[-0.07em] xl:text-5xl">
              YOUR RENTAL
              <span className="block text-gray-600">JOURNEY</span>
              <span className="block text-orange-400">CONTINUES.</span>
            </h1>

            <p className="mt-7 max-w-md text-xs leading-7 text-gray-500">
              Sign in to manage your rentals, check bookings, explore new
              products and keep everything in one place.
            </p>

            {/* MINI FEATURES */}

            <div className="mt-10 grid max-w-lg grid-cols-3 border-y border-white/[0.07]">
              <div className="border-r border-white/[0.07] py-5">
                <p className="text-lg font-black text-orange-400">01</p>

                <p className="mt-1 text-[6px] font-black uppercase tracking-[0.2em] text-gray-600">
                  Easy Booking
                </p>
              </div>

              <div className="border-r border-white/[0.07] px-4 py-5">
                <p className="text-lg font-black">24/7</p>

                <p className="mt-1 text-[6px] font-black uppercase tracking-[0.2em] text-gray-600">
                  Support
                </p>
              </div>

              <div className="px-4 py-5">
                <p className="text-lg font-black text-orange-400">100%</p>

                <p className="mt-1 text-[6px] font-black uppercase tracking-[0.2em] text-gray-600">
                  Secure
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER */}

          <div className="flex items-end justify-between">
            <p className="font-mono text-[7px] uppercase tracking-[0.25em] text-gray-700">
              RK / ACCOUNT / 001
            </p>

            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />

              <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-600">
                System Online
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative flex min-h-screen w-full items-center justify-center px-5 py-12 sm:px-8 lg:w-[52%] lg:px-12">
        <div className="w-full max-w-[480px]">
          {/* MOBILE LOGO */}

          <div className="mb-12 flex items-center gap-3 lg:hidden">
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

          {/* LOGIN CARD */}

          <div className="border border-white/[0.08] bg-[#090b09] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-9">
            {/* TOP */}

            <div className="mb-9">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-orange-400" />

                <span className="text-[7px] font-black uppercase tracking-[0.4em] text-orange-400">
                  Account Access
                </span>
              </div>

              {/* COMPACT HEADING */}

              <h2 className="text-3xl font-black tracking-[-0.06em] sm:text-4xl">
                WELCOME
                <span className="text-gray-600"> BACK.</span>
              </h2>

              <p className="mt-3 text-xs leading-6 text-gray-600">
                Enter your account details to continue.
              </p>
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* EMAIL */}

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
                    className="w-full border border-white/[0.08] bg-white/[0.015] py-4 pl-10 pr-4 text-xs font-bold text-white outline-none transition-all duration-300 placeholder:text-gray-700 focus:border-orange-400 focus:bg-orange-400/[0.015]"
                  />
                </div>
              </div>

              {/* PASSWORD */}

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-[7px] font-black uppercase tracking-[0.15em] text-orange-400 transition-colors hover:text-orange-300"
                  >
                    Forgot?
                  </button>
                </div>

                <div className="relative mt-3">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-600">
                    •••
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter your password"
                    className="w-full border border-white/[0.08] bg-white/[0.015] py-4 pl-10 pr-14 text-xs font-bold text-white outline-none transition-all duration-300 placeholder:text-gray-700 focus:border-orange-400 focus:bg-orange-400/[0.015]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-black uppercase tracking-[0.1em] text-gray-600 transition-colors hover:text-orange-400"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* REMEMBER */}

              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-3.5 w-3.5 accent-orange-400"
                  />

                  <span className="text-[8px] font-bold text-gray-600">
                    Remember me
                  </span>
                </label>

                <span className="font-mono text-[7px] text-gray-700">
                  SECURE LOGIN
                </span>
              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="group flex w-full items-center justify-between bg-orange-400 px-5 py-4 text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_55px_rgba(255,165,0,0.18)]"
              >
                <span className="text-[8px] font-black uppercase tracking-[0.3em]">
                  Sign In
                </span>

                <span className="flex h-8 w-8 items-center justify-center bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
            </form>

            {/* DIVIDER */}

            <div className="my-8 flex items-center gap-4">
              <span className="h-px flex-1 bg-white/[0.07]" />

              <span className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-700">
                OR
              </span>

              <span className="h-px flex-1 bg-white/[0.07]" />
            </div>

            {/* GOOGLE STYLE BUTTON */}

            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 border border-white/[0.08] bg-white/[0.015] py-4 text-[8px] font-black uppercase tracking-[0.2em] text-gray-400 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.03] hover:text-white"
            >
              <span className="text-sm font-black">G</span>
              Continue with Google
            </button>

            {/* SIGN UP */}

            <div className="mt-8 border-t border-white/[0.07] pt-7 text-center">
              <p className="text-[8px] text-gray-600">
                Don't have an account?
                <Link
                  to="/register"
                  className="ml-2 font-black text-orange-400 transition-all duration-300 hover:text-orange-300 hover:underline"
                >
                  Create Account
                </Link>{" "}
              </p>
            </div>
          </div>

          {/* BOTTOM SECURITY */}

          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="flex h-5 w-5 items-center justify-center border border-orange-400/20 text-[8px] text-orange-400">
              ✓
            </span>

            <p className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-700">
              Your information is protected
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
