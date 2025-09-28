// src/components/SearchBar.jsx
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function SearchBar({ onFilter }) {
  const [price, setPrice] = useState([2500, 6950000]);
  const [filters, setFilters] = useState({
    location: "All Main Locations",
    status: "All Status",
    type: "All Types",
    beds: "All Beds",
    baths: "All Baths",
    garages: "All Garages",
  });

  const sectionRef = useRef(null);
  const inputsRef = useRef([]);

  useEffect(() => {
    // Animate search bar container
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      }
    );

    // Animate dropdowns and inputs
    inputsRef.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
          },
        }
      );
    });

    // Parallax background zoom
    gsap.to(sectionRef.current.querySelector(".bg-parallax"), {
      scale: 1.05,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        scrub: true,
      },
    });
  }, []);

  // Handle filter changes
  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Trigger filtering
  const handleSearch = () => {
    if (onFilter) onFilter({ ...filters, price });
  };

  return (
    <div
      ref={sectionRef}
      className="relative w-11/12 max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 mt-12 overflow-hidden"
    >
      {/* Parallax background */}
      <div
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80')] 
                   bg-cover bg-center opacity-10 bg-parallax pointer-events-none rounded-2xl"
      ></div>

      <div className="relative z-10">
        {/* Row 1 - Dropdowns + Search */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { key: "location", label: "All Main Locations", options: ["Miami", "New York", "Los Angeles"] },
            { key: "status", label: "All Status", options: ["For Sale", "For Rent"] },
            { key: "type", label: "All Types", options: ["Apartment", "Villa", "House"] },
          ].map((item, idx) => (
            <select
              key={item.key}
              value={filters[item.key]}
              onChange={(e) => handleChange(item.key, e.target.value)}
              ref={(el) => (inputsRef.current[idx] = el)}
              className="search-item border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 w-full hover:shadow-md focus:ring-2 focus:ring-blue-400 transition transform hover:-translate-y-1 hover:scale-105 duration-300"
            >
              <option>{item.label}</option>
              {item.options.map((opt, i) => (
                <option key={i}>{opt}</option>
              ))}
            </select>
          ))}

          <button
            onClick={handleSearch}
            ref={(el) => (inputsRef.current[3] = el)}
            className="search-item bg-blue-600 text-white rounded px-4 py-2 text-sm font-semibold hover:bg-blue-700 active:scale-95 transition transform hover:-translate-y-1 hover:scale-105 duration-300 shadow-md"
          >
            Search
          </button>
        </div>

        {/* Row 2 - Price Range + Beds/Baths/Garages */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Price Range */}
          <div className="search-item">
            <p className="text-sm text-gray-700">
              From <span className="text-blue-600 font-semibold">${price[0].toLocaleString()}</span>{" "}
              To <span className="text-blue-600 font-semibold">${price[1].toLocaleString()}</span>
            </p>
            <div className="flex flex-col space-y-2 mt-3">
              <input
                type="range"
                min="2500"
                max="6950000"
                step="1000"
                value={price[0]}
                onChange={(e) => setPrice([+e.target.value, price[1]])}
                className="w-full accent-blue-600 cursor-pointer hover:scale-105 transition-transform duration-300"
                ref={(el) => (inputsRef.current[4] = el)}
              />
              <input
                type="range"
                min="2500"
                max="6950000"
                step="1000"
                value={price[1]}
                onChange={(e) => setPrice([price[0], +e.target.value])}
                className="w-full accent-blue-600 cursor-pointer hover:scale-105 transition-transform duration-300"
                ref={(el) => (inputsRef.current[5] = el)}
              />
            </div>
          </div>

          {/* Beds / Baths / Garages */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 search-item">
            {["beds", "baths", "garages"].map((key, idx) => {
              const options = key === "beds" ? ["1+", "2+", "3+", "4+"] : key === "baths" ? ["1+", "2+", "3+"] : ["1+", "2+"];
              return (
                <select
                  key={key}
                  value={filters[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  ref={(el) => (inputsRef.current[6 + idx] = el)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 w-full hover:shadow-md focus:ring-2 focus:ring-blue-400 transition transform hover:-translate-y-1 hover:scale-105 duration-300"
                >
                  <option>All {key.charAt(0).toUpperCase() + key.slice(1)}</option>
                  {options.map((opt, i) => (
                    <option key={i}>{opt}</option>
                  ))}
                </select>
              );
            })}
          </div>
        </div>

        {/* Extra features */}
        <p
          className="text-blue-600 text-sm mt-6 cursor-pointer hover:underline hover:text-blue-800 transition transform hover:-translate-y-1 hover:scale-105 duration-300 search-item"
          ref={(el) => (inputsRef.current[9] = el)}
        >
          + Looking for certain features
        </p>
      </div>
    </div>
  );
}

export default SearchBar;
