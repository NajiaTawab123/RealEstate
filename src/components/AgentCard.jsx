// src/components/AgentCard.jsx
import React, { useRef, useEffect } from "react";
import { Star, CheckCircle2 } from "lucide-react";
import { gsap } from "gsap";

const AgentCard = ({ agent }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Hover animation
    const card = cardRef.current;
    const image = imageRef.current;

    const hoverEnter = () => {
      gsap.to(image, { scale: 1.05, duration: 0.5 });
      gsap.to(card, { boxShadow: "0 20px 40px rgba(0,0,0,0.3)", duration: 0.5 });
    };

    const hoverLeave = () => {
      gsap.to(image, { scale: 1, duration: 0.5 });
      gsap.to(card, { boxShadow: "0 10px 20px rgba(0,0,0,0.15)", duration: 0.5 });
    };

    card.addEventListener("mouseenter", hoverEnter);
    card.addEventListener("mouseleave", hoverLeave);

    return () => {
      card.removeEventListener("mouseenter", hoverEnter);
      card.removeEventListener("mouseleave", hoverLeave);
    };
  }, []);

  // Scroll parallax zoom effect
  useEffect(() => {
    const card = cardRef.current;
    gsap.to(card, {
      scale: 1.02,
      scrollTrigger: {
        trigger: card,
        start: "top 80%",
        end: "bottom 20%",
        scrub: true,
      },
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative bg-white rounded-lg shadow-md overflow-hidden p-4 cursor-pointer transition-transform duration-300"
    >
      <div className="flex items-center space-x-4">
        <img
          ref={imageRef}
          src={agent.image}
          alt={agent.name}
          className="w-20 h-20 rounded-full object-cover border-2 border-blue-400"
        />
        <div>
          <h3 className="text-xl font-bold flex items-center">
            {agent.name}{" "}
            {agent.verified && <CheckCircle2 className="w-5 h-5 text-blue-500 ml-2" />}
          </h3>
          <div className="flex items-center mt-1 mb-2">
            <Star className="w-4 h-4 text-yellow-400 mr-1" />
            <span className="text-sm">{agent.rating} / 5</span>
          </div>
          <p className="text-gray-600 text-sm">{agent.listedProperties} Properties</p>
        </div>
      </div>
      <p className="mt-3 text-gray-700 text-sm">{agent.description}</p>
    </div>
  );
};

export default AgentCard;
