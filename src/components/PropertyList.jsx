// src/components/PropertyList.jsx
import React, { useEffect, useRef, useState } from "react";
import PropertyCard from "./PropertyCard";
import { properties } from "../data/properties";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function PropertyList({ filters }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const [filteredProperties, setFilteredProperties] = useState(properties);

  useEffect(() => {
    // Page enter animation
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Parallax background slow zoom animation
    gsap.to(bgRef.current, {
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        scrub: true,
      },
    });
  }, []);

  useEffect(() => {
    if (!filters) return;

    const filtered = properties.filter((property) => {
      if (filters.location && filters.location !== "All Main Locations" && property.location !== filters.location) return false;
      if (filters.status && filters.status !== "All Status" && property.status !== filters.status) return false;
      if (filters.type && filters.type !== "All Types" && property.type !== filters.type) return false;
      if (filters.beds && filters.beds !== "All Beds" && property.beds < parseInt(filters.beds)) return false;
      if (filters.baths && filters.baths !== "All Baths" && property.baths < parseInt(filters.baths)) return false;
      if (filters.garages && filters.garages !== "All Garages" && property.garages < parseInt(filters.garages)) return false;
      if (filters.price && (property.price < filters.price[0] || property.price > filters.price[1])) return false;
      return true;
    });

    setFilteredProperties(filtered);
  }, [filters]);

  return (
    <section
      ref={sectionRef}
      className="relative py-14 px-4 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80')] 
                   bg-cover bg-center opacity-10 scale-100 rounded-xl pointer-events-none"
      ></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Heading Section */}
        <div className="text-center mb-10">
          <p className="text-blue-500 font-semibold text-sm uppercase tracking-wide">
            Recent
          </p>
          <h2 className="text-4xl font-bold text-gray-800">Properties</h2>
          <p className="text-gray-500 mt-2">
            Check out some of our latest properties.
          </p>
        </div>

        {/* No Results */}
        {filteredProperties.length === 0 ? (
          <p className="text-center text-gray-500 text-lg mt-10">
            No properties match your search.
          </p>
        ) : (
          <>
            {/* Top Row - 2 Wide Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {filteredProperties.slice(0, 2).map((property, index) => (
                <div
                  key={index}
                  className="border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-xl"
                >
                  <PropertyCard {...property} />
                </div>
              ))}
            </div>

            {/* Bottom Row - 3 Smaller Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredProperties.slice(2, 5).map((property, index) => (
                <div
                  key={index + 2}
                  className="border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-xl"
                >
                  <PropertyCard {...property} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default PropertyList;

