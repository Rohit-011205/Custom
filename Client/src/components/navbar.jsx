import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

export default function ExpoEliteNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Exhibitions", hash: "#exhibitions" },
    { name: "How It Works", hash: "#howitworks" },
    { name: "Stall Plans", hash: "#stallplans" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-6 md:px-12 lg:px-20 transition-all duration-300 ${
          isScrolled
            ? "bg-transparent backdrop-blur-sm shadow-md"
            : "bg-transparent *:backdrop-blur-none shadow-none"
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={logo}
            alt="ExpoElite Logo"
            className="pt-5 h-40 w-44 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.hash}
              className="relative text-xs tracking-[0.2em] uppercase text-[#8c7d66] hover:text-[#2c2416] transition-colors duration-300 group"
            >
              {link.name}

              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#7a8c5c] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          <Link
            to="/login"
            className="text-xs tracking-[0.2em] uppercase text-[#2c2416] hover:text-[#7a8c5c] transition-colors duration-300"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="bg-[#1c1914] text-[#f5f0e8] px-6 py-3 text-xs tracking-[0.2em] uppercase hover:bg-[#7a8c5c] transition-colors duration-300"
          >
            Become Exhibitor
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5"
          aria-label="Toggle Menu"
        >
          <span
            className={`w-6 h-[2px] bg-[#2c2416] transition-all ${
              isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />

          <span
            className={`w-6 h-[2px] bg-[#2c2416] transition-all ${
              isMobileMenuOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`w-6 h-[2px] bg-[#2c2416] transition-all ${
              isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 bg-transparent shadow-lg border-b border-[#d8ccb3] md:hidden"
          >
            <div className="flex flex-col p-6 gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.hash}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg text-[#2c2416] hover:text-[#7a8c5c] transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="border-t border-[#d8ccb3] pt-5 flex flex-col gap-3">
                <Link
                  to="/login"
                  className="border border-[#d8ccb3] py-3 text-center uppercase text-xs tracking-[0.2em]"
                >
                  Sign In
                </Link>

                <Link
                  to="/register"
                  className="bg-[#2c2416] text-[#f5f0e8] py-3 text-center uppercase text-xs tracking-[0.2em]"
                >
                  Become Exhibitor
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}