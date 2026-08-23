import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#080808] text-white">
      {/* =====================================================
          BACKGROUND EFFECTS
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[-20%] h-[500px] w-[500px] rounded-full bg-orange-500/[0.07] blur-[150px]" />

        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-orange-400/[0.05] blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 py-16 sm:grid-cols-2 lg:grid-cols-12">
          {/* BRAND */}

          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-sm font-black">
                RK
              </span>

              <span className="text-xl font-black tracking-[-0.04em]">
                RK<span className="text-orange-500">-</span>RENTAL
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-xs leading-6 text-white/30">
              Rent smarter. Move freely. Discover the things you need without
              the commitment of permanent ownership.
            </p>

            {/* SOCIAL */}

            <div className="mt-7 flex gap-2">
              {["Instagram", "Facebook", "LinkedIn", "YouTube"].map(
                (social) => (
                  <a
                    href="#"
                    key={social}
                    aria-label={social}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[9px] font-black text-white/40 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:bg-orange-500 hover:text-white"
                  >
                    {social.charAt(0)}
                  </a>
                ),
              )}
            </div>
          </div>

          {/* COMPANY */}

          <div className="lg:col-span-2">
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/25">
              Company
            </p>

            <div className="mt-6 space-y-4">
              {[
                ["About Us", "/about"],
                ["What our Client says", "/testimonials"],
                ["Our Services", "/services"],
                ["Contact", "/contact"],
                ["Get Started", "/booking"],
              ].map(([label, path]) => (
                <Link
                  key={label}
                  to={path}
                  className="group flex items-center gap-2 text-xs font-medium text-white/45 transition-colors duration-300 hover:text-white"
                >
                  <span className="h-px w-0 bg-orange-500 transition-all duration-300 group-hover:w-3" />

                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* RENTALS */}

          <div className="lg:col-span-2">
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/25">
              Rentals
            </p>

            <div className="mt-6 space-y-4">
              {[
                ["Cars", "/car-rental"],
                ["Bikes", "/bike-rental"],
                ["Homes", "/home-rental"],
                ["Cameras", "/camera-rental"],
                ["Equipment", "/equipment-rental"],
                ["Events", "/event-rental"],
              ].map(([label, path]) => (
                <Link
                  key={label}
                  to={path}
                  className="group flex items-center gap-2 text-xs font-medium text-white/45 transition-colors duration-300 hover:text-white"
                >
                  <span className="h-px w-0 bg-orange-500 transition-all duration-300 group-hover:w-3" />

                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* SUPPORT */}

          <div className="lg:col-span-4">
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/25">
              Need help?
            </p>

            <div className="mt-6 space-y-3">
              {/* SUPPORT CARD */}

              <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-lg">
                    💬
                  </div>

                  <div>
                    <p className="text-xs font-black">Rental Support</p>

                    <p className="mt-1 text-[9px] text-white/25">
                      Questions about your rental?
                    </p>
                  </div>

                  <span className="ml-auto text-white/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-orange-500">
                    →
                  </span>
                </div>
              </div>

              {/* EMAIL */}

              <a
                href="mailto:support@rk-rental.com"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05]">
                  ✉
                </div>

                <div>
                  <p className="text-xs font-black">Email us</p>

                  <p className="mt-1 text-[9px] text-white/25">
                    support@rk-rental.com
                  </p>
                </div>
              </a>

              {/* FAQ */}

              <Link
                to="/faq"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05]">
                    ?
                  </div>

                  <div>
                    <p className="text-xs font-black">
                      Frequently Asked Questions
                    </p>

                    <p className="mt-1 text-[9px] text-white/25">
                      Find quick answers
                    </p>
                  </div>
                </div>

                <span className="text-white/20 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* =====================================================
            NEWSLETTER / COMMUNITY
        ===================================================== */}

        <div className="border-b border-white/10 py-16">
          <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.035]">
            <div className="grid lg:grid-cols-[1fr_0.9fr]">
              {/* LEFT */}

              <div className="p-8 sm:p-10 lg:p-12">
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-400">
                  Stay in the loop
                </p>

                <h3 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                  Better rentals.
                  <br />
                  Delivered to you.
                </h3>

                <p className="mt-3 max-w-md text-xs leading-6 text-white/30">
                  Get updates about new rental categories, special offers,
                  useful tips and what's new at RK-RENTAL.
                </p>
              </div>

              {/* RIGHT */}

              <div className="flex items-center bg-white/[0.02] p-8 sm:p-10 lg:p-12">
                <form className="w-full">
                  <label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/25">
                    Your email
                  </label>

                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="min-h-[52px] flex-1 rounded-xl border border-white/10 bg-black/30 px-4 text-xs text-white outline-none placeholder:text-white/20 focus:border-orange-500/50"
                    />

                    <button
                      type="submit"
                      className="min-h-[52px] rounded-xl bg-orange-500 px-6 text-xs font-black text-white transition-all duration-300 hover:bg-orange-400"
                    >
                      Subscribe
                    </button>
                  </div>

                  <p className="mt-3 text-[8px] text-white/15">
                    No spam. Just useful rental updates.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            QUICK RENTAL RIBBON
        ===================================================== */}

        <div className="border-b border-white/10 py-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">
              Popular rental searches
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "Car Rental",
                "Bike Rental",
                "Camera Rental",
                "Home Rental",
                "Equipment Rental",
                "Event Rental",
              ].map((item) => (
                <Link
                  key={item}
                  to="/"
                  className="rounded-full border border-white/10 px-4 py-2 text-[8px] font-bold text-white/30 transition-all duration-300 hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-400"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM FOOTER
        ===================================================== */}

        <div className="flex flex-col gap-7 py-8 lg:flex-row lg:items-center lg:justify-between">
          {/* LOGO */}

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-[10px] font-black">
              RK
            </div>

            <div>
              <p className="text-sm font-black tracking-tight">
                RK<span className="text-orange-500">-</span>RENTAL
              </p>

              <p className="text-[7px] uppercase tracking-[0.25em] text-white/20">
                Access over ownership
              </p>
            </div>
          </div>

          {/* LEGAL */}

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {[
              ["Privacy Policy", "/privacy"],
              ["Terms & Conditions", "/terms"],
              ["Rental Policy", "/rental-policy"],
              ["Refund Policy", "/refund-policy"],
            ].map(([label, path]) => (
              <Link
                key={label}
                to={path}
                className="text-[9px] font-medium text-white/25 transition-colors duration-300 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* COPYRIGHT */}

          <p className="text-[9px] text-white/20">
            © {new Date().getFullYear()} RK-RENTAL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
