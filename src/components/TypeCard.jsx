import React from "react";

const TypeCard = ({ title, count, image }) => (
  <div className="relative w-full h-80 rounded-lg shadow-lg overflow-hidden group cursor-pointer transform transition-transform duration-300 hover:scale-105">
    {/* Image */}
    <img
      src={image}
      alt={title}
      className="w-full h-full object-cover"
      onError={(e) => (e.target.src = "https://via.placeholder.com/400x300")} // fallback image
    />

    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent group-hover:from-black/70 group-hover:via-black/40 transition duration-300"></div>

    {/* Content */}
    <div className="absolute bottom-6 left-4 text-white">
      <h3 className="text-xl font-semibold drop-shadow-lg">{title}</h3>
      <p className="text-sm drop-shadow-md">
        {count} Property{count !== 1 ? "ies" : ""}
      </p>
    </div>
  </div>
);

export default TypeCard;
















