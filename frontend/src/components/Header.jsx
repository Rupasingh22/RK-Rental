import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [rentalsOpen, setRentalsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* MAIN HEADER */}
      <header className="sticky top-0 z-50">
        <div className="absolute inset-0 bg-white/80 backdrop-blur-2xl border-b border-gray-200/70" />

        <nav className="relative max-w-7xl mx-auto px-5 lg:px-6">
          <div className="h-[78px] flex items-center justify-between">
            {/* LOGO */}
            <Link to="/" className="group flex items-center gap-3 shrink-0">
              <div className="relative">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 via-orange-700 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-105 group-hover:rotate-2 transition-all duration-300">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-6 h-6 text-white"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 11.5 12 4l9 7.5" />
                    <path d="M5.5 10.5V20h13v-9.5" />
                    <path d="M9 20v-5h6v5" />
                  </svg>
                </div>

                <span className="absolute -right-1 -top-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
              </div>

              <div className="leading-none">
                <h1 className="text-[22px] font-black tracking-tight text-gray-950">
                  RK<span className="text-orange-400">-RENTAL</span>
                </h1>
                <p className="mt-1 text-[9px] font-bold tracking-[0.25em] text-gray-400 uppercase">
                  Rent. Relax. Repeat.
                </p>
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-1 ml-10">
              <Link
                to="/"
                className={`relative px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  isActive("/")
                    ? "text-orange-400 bg-orange-50"
                    : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
                }`}
              >
                Home
                {isActive("/") && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-orange-400" />
                )}
              </Link>

              <Link
                to="/about"
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  isActive("/about")
                    ? "text-orange-400 bg-orange-50"
                    : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
                }`}
              >
                About
              </Link>

              <Link
                to="/services"
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  isActive("/services")
                    ? "text-orange-400 bg-orange-50"
                    : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
                }`}
              >
                Services
              </Link>

              {/* RENTALS DROPDOWN */}
              <div
                className="relative"
                onMouseEnter={() => setRentalsOpen(true)}
                onMouseLeave={() => setRentalsOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                    rentalsOpen
                      ? "text-orange-400 bg-orange-50"
                      : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
                  }`}
                >
                  Browse Rentals
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      rentalsOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {/* DROPDOWN */}
                <div
                  className={`absolute left-0 top-full pt-3 transition-all duration-300 ${
                    rentalsOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  <div className="w-[280px] rounded-3xl bg-white border border-gray-100 shadow-2xl shadow-gray-900/10 p-3">
                    <p className="px-4 pt-2 pb-3 text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase">
                      Explore Categories
                    </p>

                    <Link
                      to="/car-rental"
                      className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-orange-50 transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all">
                        🚗
                      </div>

                      <div>
                        <p className="text-sm font-bold text-gray-900">Cars</p>
                        <p className="text-xs text-gray-400">
                          Premium & affordable cars
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/bike-rental"
                      className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-blue-50 transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                        🏍️
                      </div>

                      <div>
                        <p className="text-sm font-bold text-gray-900">Bikes</p>
                        <p className="text-xs text-gray-400">Ride your way</p>
                      </div>
                    </Link>

                    <Link
                      to="/house-rental"
                      className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-emerald-50 transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all">
                        🏠
                      </div>

                      <div>
                        <p className="text-sm font-bold text-gray-900">Homes</p>
                        <p className="text-xs text-gray-400">
                          Stay somewhere special
                        </p>
                      </div>
                    </Link>

                    <Link
                      to="/furniture-rental"
                      className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-purple-50 transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all">
                        🛠️
                      </div>

                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          Furniture
                        </p>
                        <p className="text-xs text-gray-400">
                          Everything you need
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  isActive("/contact")
                    ? "text-orange-400 bg-orange-50"
                    : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
                }`}
              >
                Contact
              </Link>
            </div>

            <Link
              to="/testimonials"
              className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                isActive("/testimonials")
                  ? "text-orange-400 bg-orange-50"
                  : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
              }`}
            >
              Testimonials
            </Link>

            {/* RIGHT ACTIONS */}
            <div className="hidden md:flex items-center gap-3 ml-auto">
              {/* SEARCH */}
              <button className="w-10 h-10 rounded-xl border border-gray-200 bg-white/70 flex items-center justify-center text-gray-600 hover:text-orange-600 hover:border-orange-200 hover:bg-orange-50 transition-all duration-300">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </button>

              <Link
                to="/register"
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  isActive("/register")
                    ? "text-orange-400 bg-orange-50"
                    : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
                }`}
              >
                Register
              </Link>

              {/* LOGIN */}
              <Link
                to="/login"
                className={`px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  isActive("/login")
                    ? "text-orange-400 bg-orange-50"
                    : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
                }`}
              >
                Login
              </Link>

              {/* SIGN UP */}
              <Link
                to="/booking"
                className="group relative overflow-hidden px-5 py-3 rounded-xl bg-gray-950 text-white text-sm font-bold shadow-lg shadow-gray-900/20 hover:shadow-orange-500/20 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>

                <span className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-11 h-11 rounded-xl bg-gray-950 text-white flex items-center justify-center"
            >
              {menuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>

          {/* MOBILE NAV */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-500 ${
              menuOpen ? "max-h-[600px] opacity-100 pb-5" : "max-h-0 opacity-0"
            }`}
          >
            <div className="rounded-3xl bg-white border border-gray-100 shadow-xl p-3">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Home
              </Link>

              <button
                onClick={() => setRentalsOpen(!rentalsOpen)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Browse Rentals
                <svg
                  className={`w-4 h-4 transition ${
                    rentalsOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  rentalsOpen ? "max-h-60" : "max-h-0"
                }`}
              >
                <div className="ml-3 border-l border-gray-200 pl-3">
                  <Link
                    to="/car-rental"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-600 hover:text-orange-600"
                  >
                    🚗 Car Rental
                  </Link>

                  <Link
                    to="/bike-rental"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-600 hover:text-orange-600"
                  >
                    🏍️ Bike Rental
                  </Link>

                  <Link
                    to="/house-rental"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-600 hover:text-orange-600"
                  >
                    🏠 House Rental
                  </Link>

                  <Link
                    to="/equipment-rental"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm text-gray-600 hover:text-orange-600"
                  >
                    🛠️ Equipment Rental
                  </Link>
                </div>
              </div>

              <Link
                to="/services"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Services
              </Link>

              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                About
              </Link>

              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              >
                Contact
              </Link>

              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-100">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-center rounded-xl border border-gray-200 font-bold text-gray-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-center rounded-xl bg-gray-950 text-white font-bold"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
