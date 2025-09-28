// src/components/PropertyCard.jsx
import React, { useEffect, useRef, useState } from "react";
import { FaBed, FaBath, FaRulerCombined, FaHeart } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function PropertyCard({
  image,
  title,
  price,
  status,
  bedrooms,
  bathrooms,
  area,
  rentFrequency,
}) {
  const cardRef = useRef(null);
  const bgRef = useRef(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Card entrance animation
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
      }
    );

    // Floating background animation
    gsap.to(bgRef.current, {
      scale: 1.05,
      x: 15,
      y: -15,
      duration: 15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Hover pulse animation
    const card = cardRef.current;
    card.addEventListener("mouseenter", () => {
      gsap.to(card, { scale: 1.02, boxShadow: "0 25px 50px rgba(0,0,0,0.25)", duration: 0.5 });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { scale: 1, boxShadow: "0 10px 20px rgba(0,0,0,0.15)", duration: 0.5 });
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group cursor-pointer"
    >
      {/* Floating background */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-5 pointer-events-none rounded-xl"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Image & Status */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500 relative z-10"
        />
        <span
          className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full shadow-md transform transition-all duration-500 ${
            status === "For Sale"
              ? "bg-blue-600 text-white"
              : "bg-green-600 text-white"
          } group-hover:scale-110 z-20`}
        >
          {status}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 p-5 flex flex-col justify-between h-full">
        <div>
          <h3 className="text-lg font-semibold mt-1 truncate group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
          <p className="text-gray-800 font-bold mt-1">
            {status === "For Sale"
              ? `$${price.toLocaleString()}`
              : `$${price.toLocaleString()} ${rentFrequency}`}
          </p>

          {/* Features */}
          <div className="flex justify-between items-center text-gray-600 text-sm mt-4">
            <span className="flex items-center gap-1">
              <FaBed className="text-blue-500" /> {bedrooms}
            </span>
            <span className="flex items-center gap-1">
              <FaBath className="text-green-500" /> {bathrooms}
            </span>
            <span className="flex items-center gap-1">
              <FaRulerCombined className="text-purple-500" /> {area} sqft
            </span>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end mt-5">
          <button
            onClick={() => setSaved(!saved)}
            className={`flex items-center gap-2 transition-colors transform hover:scale-110 active:scale-95 ${
              saved ? "text-red-500" : "text-gray-400 hover:text-red-500"
            }`}
          >
            <FaHeart className={`text-lg ${saved ? "fill-current" : ""}`} />
            <span className="text-sm font-medium">Save</span>
          </button>
        </div>
      </div>

      {/* Extra hover pulse animation */}
      <style>
        {`
          .animate-pulse-on-hover:hover {
            animation: pulse 0.6s ease-in-out;
          }
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
}

export default PropertyCard;













