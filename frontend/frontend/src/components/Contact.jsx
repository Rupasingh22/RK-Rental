import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    rentalType: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <main className="relative overflow-hidden bg-[#050605] text-white">
      <div className="pointer-events-none absolute left-[-15%] top-[5%] h-[600px] w-[600px] rounded-full bg-orange-400/[0.035] blur-[180px]" />

      <div className="pointer-events-none absolute right-[-15%] top-[35%] h-[600px] w-[600px] rounded-full bg-emerald-400/[0.025] blur-[180px]" />

      <div className="pointer-events-none absolute bottom-[-20%] left-[35%] h-[500px] w-[500px] rounded-full bg-orange-400/[0.02] blur-[160px]" />

      <section className="relative px-5 pb-12 pt-12 sm:px-8 lg:px-12 lg:pb-24 lg:pt-12">
        <div className="mx-auto max-w-[1800px]">
          <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            {/* LEFT */}

            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-16 bg-orange-400" />

                <span className="text-[6px] font-black uppercase tracking-[0.5em] text-orange-400">
                  RK Rental / Contact
                </span>
              </div>

              <h1 className="max-w-5xl text-6xl font-black leading-[0.82] tracking-[-0.09em] sm:text-8xl lg:text-[8rem]">
                LET'S
                <span className="text-gray-600"> MAKE</span>
                <span className="block text-orange-400">RENTING EASY.</span>
              </h1>
            </div>

            {/* RIGHT */}

            <div className="lg:pb-3">
              <p className="max-w-md text-sm leading-8 text-gray-500">
                Looking for a car, bike, house, furniture or anything else to
                rent? Tell us what you need. Our rental team is ready to help
                you find the right option.
              </p>

              <div className="mt-7 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping bg-orange-400 opacity-40" />

                  <span className="relative inline-flex h-3 w-3 bg-orange-400" />
                </span>

                <span className="text-[8px] font-black uppercase tracking-[0.25em] text-orange-400">
                  Rental Support Online
                </span>
              </div>
            </div>
          </div>

          {/* =================================================
             QUICK STATS
             ================================================= */}

          <div className="mt-16 grid grid-cols-2 border-y border-white/[0.07] md:grid-cols-4">
            <div className="border-r border-white/[0.07] px-5 py-7">
              <p className="text-3xl font-black text-orange-400">24/7</p>

              <p className="mt-2 text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                Customer Support
              </p>
            </div>

            <div className="border-r border-white/[0.07] px-5 py-7">
              <p className="text-3xl font-black text-orange-400">10+</p>

              <p className="mt-2 text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                Rental Categories
              </p>
            </div>

            <div className="border-r border-white/[0.07] px-5 py-7">
              <p className="text-3xl font-black text-orange-400">100+</p>

              <p className="mt-2 text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                Rental Options
              </p>
            </div>

            <div className="px-5 py-7">
              <p className="text-3xl font-black text-orange-400">FAST</p>

              <p className="mt-2 text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                Response Time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
         MAIN CONTACT AREA
         ===================================================== */}

      <section className="relative px-5 pb-32 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1800px] gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          {/* =================================================
             CONTACT INFORMATION
             ================================================= */}

          <div className="border border-white/[0.08] bg-[#090b09] p-6 sm:p-8 lg:p-10">
            <div className="mb-10">
              <p className="text-[8px] font-black uppercase tracking-[0.4em] text-orange-400">
                Direct Channels
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.06em]">
                GET IN TOUCH.
              </h2>
            </div>

            {/* PHONE */}

            <div className="group border-t border-white/[0.08] py-7">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Call Us
                  </p>

                  <p className="mt-3 text-lg font-black transition-colors group-hover:text-orange-400">
                    +91 9153832633
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Mon – Sun / 24 Hours
                  </p>
                </div>

                <span className="flex h-11 w-11 items-center justify-center border border-white/[0.08] text-lg transition-all duration-300 group-hover:border-orange-400 group-hover:bg-orange-400 group-hover:text-black">
                  ↗
                </span>
              </div>
            </div>

            {/* EMAIL */}

            <div className="group border-t border-white/[0.08] py-7">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Email
                  </p>

                  <p className="mt-3 break-all text-lg font-black transition-colors group-hover:text-orange-400">
                    rupasingh10456@gmail.com
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    We usually reply within a few hours
                  </p>
                </div>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.08] text-lg transition-all duration-300 group-hover:border-orange-400 group-hover:bg-orange-400 group-hover:text-black">
                  @
                </span>
              </div>
            </div>

            {/* LOCATION */}

            <div className="group border-y border-white/[0.08] py-7">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[7px] font-black uppercase tracking-[0.3em] text-gray-600">
                    Service Area
                  </p>

                  <p className="mt-3 text-lg font-black">India</p>

                  <p className="mt-1 text-xs leading-6 text-gray-600">
                    Rental availability depends on your city and selected
                    product.
                  </p>
                </div>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.08] text-lg transition-all duration-300 group-hover:border-orange-400 group-hover:bg-orange-400 group-hover:text-black">
                  ◉
                </span>
              </div>
            </div>

            {/* SOCIAL STYLE LINKS */}

            <div className="mt-8 flex flex-wrap gap-2">
              {["Instagram", "WhatsApp", "Facebook"].map((item) => (
                <button
                  key={item}
                  type="button"
                  className="border border-white/[0.08] px-4 py-3 text-[7px] font-black uppercase tracking-[0.2em] text-gray-500 transition-all duration-300 hover:border-orange-400 hover:text-orange-400"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* =================================================
             CONTACT FORM
             ================================================= */}

          <div className="relative overflow-hidden border border-white/[0.08] bg-[#090b09] p-6 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 bg-orange-400/[0.025] blur-[100px]" />

            <div className="relative">
              <div className="mb-10 flex items-end justify-between gap-5">
                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.4em] text-orange-400">
                    Rental Request
                  </p>

                  <h2 className="mt-3 text-3xl font-black tracking-[-0.06em] sm:text-4xl">
                    TELL US WHAT
                    <span className="text-gray-600"> YOU NEED.</span>
                  </h2>
                </div>

                <span className="hidden font-mono text-[8px] text-gray-700 sm:block">
                  FORM / 001
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">
                {/* NAME + PHONE */}

                <div className="grid gap-7 sm:grid-cols-2">
                  <div className="group">
                    <label className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                      className="mt-3 w-full border-b border-white/[0.12] bg-transparent py-4 text-sm font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                    />
                  </div>

                  <div className="group">
                    <label className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-3 w-full border-b border-white/[0.12] bg-transparent py-4 text-sm font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                    />
                  </div>
                </div>

                {/* EMAIL */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="mt-3 w-full border-b border-white/[0.12] bg-transparent py-4 text-sm font-bold text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                  />
                </div>

                {/* RENTAL TYPE */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    What Do You Want To Rent?
                  </label>

                  <select
                    name="rentalType"
                    value={formData.rentalType}
                    onChange={handleChange}
                    required
                    className="mt-3 w-full appearance-none border-b border-white/[0.12] bg-[#090b09] py-4 text-sm font-bold text-white outline-none transition-all focus:border-orange-400"
                  >
                    <option value="" className="bg-[#090b09]">
                      Select Rental Category
                    </option>

                    <option value="cars" className="bg-[#090b09]">
                      Cars
                    </option>

                    <option value="bikes" className="bg-[#090b09]">
                      Bikes
                    </option>

                    <option value="houses" className="bg-[#090b09]">
                      Houses
                    </option>

                    <option value="furniture" className="bg-[#090b09]">
                      Furniture
                    </option>

                    <option value="equipment" className="bg-[#090b09]">
                      Equipment
                    </option>

                    <option value="other" className="bg-[#090b09]">
                      Other
                    </option>
                  </select>
                </div>

                {/* MESSAGE */}

                <div>
                  <label className="text-[7px] font-black uppercase tracking-[0.25em] text-gray-600">
                    Your Requirement
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Tell us what you want to rent, rental duration, location and any other requirement..."
                    className="mt-3 w-full resize-none border border-white/[0.08] bg-white/[0.015] p-4 text-sm leading-7 text-white outline-none transition-all placeholder:text-gray-700 focus:border-orange-400"
                  />
                </div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="group flex w-full items-center justify-between bg-orange-400 px-6 py-5 text-gray-950 transition-all duration-500 hover:bg-orange-300 hover:shadow-[0_0_60px_rgba(255,165,0,0.18)]"
                >
                  <span className="text-[9px] font-black uppercase tracking-[0.3em]">
                    {submitted
                      ? "Request Sent Successfully"
                      : "Send Rental Request"}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center bg-gray-950 text-white transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </button>

                <p className="text-center text-[7px] leading-5 text-gray-700">
                  By submitting this form, you agree to be contacted regarding
                  your rental request.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
         BOTTOM CTA
         ===================================================== */}

      <section className="relative border-t border-white/[0.07] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1800px] flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <p className="text-[8px] font-black uppercase tracking-[0.4em] text-orange-400">
              RK Rental
            </p>

            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-[0.9] tracking-[-0.07em] sm:text-6xl">
              YOUR NEXT RENTAL
              <span className="text-gray-600"> STARTS HERE.</span>
            </h2>
          </div>

          <button
            type="button"
            className="group flex w-fit items-center gap-5 border border-white/[0.1] px-6 py-4 transition-all duration-300 hover:border-orange-400 hover:bg-orange-400 hover:text-gray-950"
          >
            <span className="text-[8px] font-black uppercase tracking-[0.25em]">
              Explore Rentals
            </span>

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </button>
        </div>
      </section>
    </main>
  );
}
