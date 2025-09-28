// Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);

  const navRef = useRef(null);
  const dropdownRef = useRef(null);
  const mobileRef = useRef(null);

  // Background blur + transparency on scroll
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    const update = () => {
      const scrolled = window.scrollY;
      el.style.background =
        scrolled > 50 ? "rgba(10,25,47,0.85)" : "transparent";
      el.style.backdropFilter = scrolled > 50 ? "blur(6px)" : "none";
      el.style.transition = "all 0.3s ease";
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Dropdown animation
  useEffect(() => {
    if (!dropdownRef.current) return;
    if (dropdown) {
      gsap.fromTo(
        dropdownRef.current,
        { opacity: 0, y: -10, height: 0 },
        { opacity: 1, y: 0, height: "auto", duration: 0.3, ease: "power2.out" }
      );
    } else {
      gsap.to(dropdownRef.current, {
        opacity: 0,
        height: 0,
        duration: 0.2,
        ease: "power2.in",
      });
    }
  }, [dropdown]);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileRef.current) return;
    if (isOpen) {
      gsap.fromTo(
        mobileRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    } else {
      gsap.to(mobileRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });
    }
  }, [isOpen]);

  return (
    <nav ref={navRef} className="fixed w-full top-0 left-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              src="https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2021/10/rh-logo.png"
              alt="RealHomes Logo"
              className="h-10 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center font-medium text-white">
          {/* Home */}
          <Link
            to="/"
            className="relative overflow-hidden px-3 py-2 rounded group"
          >
            <span className="relative z-10">Home</span>
            <span className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded"></span>
          </Link>

          {/* Properties Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdown("properties")}
            onMouseLeave={() => setDropdown(null)}
          >
            <Link
              to="/properties"
              className="flex items-center relative overflow-hidden px-3 py-2 rounded group"
            >
              <span className="relative z-10 flex items-center">
                Properties <ChevronDown size={16} className="ml-1" />
              </span>
              <span className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded"></span>
            </Link>

            {dropdown === "properties" && (
              <div
                ref={dropdownRef}
                className="absolute top-full left-0 bg-white shadow-md rounded w-40 py-2"
              >
                <Link
                  to="/property/1"
                  className="block px-4 py-2 hover:bg-gray-100 text-black"
                >
                  Property Detail
                </Link>
              </div>
            )}
          </div>

          {/* Agents Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdown("agents")}
            onMouseLeave={() => setDropdown(null)}
          >
            <Link
              to="/agents"
              className="flex items-center relative overflow-hidden px-3 py-2 rounded group"
            >
              <span className="relative z-10 flex items-center">
                Agents <ChevronDown size={16} className="ml-1" />
              </span>
              <span className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded"></span>
            </Link>

            {dropdown === "agents" && (
              <div
                ref={dropdownRef}
                className="absolute top-full left-0 bg-white shadow-md rounded w-40 py-2"
              >
                <Link
                  to="/agent/1"
                  className="block px-4 py-2 hover:bg-gray-100 text-black"
                >
                  Agent Detail
                </Link>
              </div>
            )}
          </div>

          {/*  New Gallery Link */}
          <Link
            to="/gallery"
            className="relative overflow-hidden px-3 py-2 rounded group"
          >
            <span className="relative z-10">Gallery</span>
            <span className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded"></span>
          </Link>

          {/*  New Articles Link */}
          <Link
            to="/articles"
            className="relative overflow-hidden px-3 py-2 rounded group"
          >
            <span className="relative z-10">Articles</span>
            <span className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded"></span>
          </Link>

          {/* WhatsApp + Phone */}
          <div className="flex items-center space-x-2 relative overflow-hidden px-3 py-2 rounded group cursor-pointer">
            <FaWhatsapp className="text-green-500 relative z-10" size={20} />
            <span className="relative z-10 text-sm">+92 300 1234567</span>
            <span className="absolute inset-0 bg-blue-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded"></span>
          </div>

          {/* Submit Button */}
          <Link
            to="/submit"
            className="relative overflow-hidden px-4 py-2 text-white font-medium bg-blue-600 rounded group"
          >
            <span className="relative z-10">Submit</span>
            <span className="absolute inset-0 bg-blue-900 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          ref={mobileRef}
          className="md:hidden bg-black text-white w-full px-4 py-2"
        >
          <Link to="/" className="block py-2">
            Home
          </Link>
          <Link to="/properties" className="block py-2">
            Properties
          </Link>
          <Link to="/agents" className="block py-2">
            Agents
          </Link>
          {/*  Added Gallery + Articles in mobile */}
          <Link to="/gallery" className="block py-2">
            Gallery
          </Link>
          <Link to="/articles" className="block py-2">
            Articles
          </Link>
          <Link to="/submit" className="block py-2">
            Submit
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
