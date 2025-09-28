// src/components/AgentsSection.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Agent data
const agents = [
  {
    name: "Nathan James",
    phone: "1-234-456-7893",
    email: "robot@inspirythemes.com",
    properties: 4,
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Melissa William",
    phone: "1-234-456-7892",
    email: "robot@inspirythemes.com",
    properties: 4,
    img: "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    name: "Alice Brian",
    phone: "1-234-456-7891",
    email: "robot@inspirythemes.com",
    properties: 3,
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "John David",
    phone: "1-234-456-7890",
    email: "robot@inspirythemes.com",
    properties: 5,
    img: "https://randomuser.me/api/portraits/men/85.jpg",
  },
];

const AgentsSection = () => {
  const headingRef = useRef(null);
  const paraRef = useRef(null);
  const cardsRef = useRef([]);
  const bgRef = useRef(null);

  useEffect(() => {
    // Background subtle floating animation
    gsap.to(bgRef.current, {
      y: -20,
      x: 20,
      repeat: -1,
      yoyo: true,
      duration: 20,
      ease: "sine.inOut",
    });

    // Heading animation
    gsap.fromTo(
      headingRef.current,
      { y: -50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 90%",
        },
      }
    );

    // Paragraph animation
    gsap.fromTo(
      paraRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 90%",
        },
      }
    );

    // Cards animation + hover effects
    cardsRef.current.forEach((card, i) => {
      // Entrance animation
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: i * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );

      // Hover scale & shadow
      card.addEventListener("mouseenter", () => {
        gsap.to(card, { scale: 1.05, boxShadow: "0 25px 50px rgba(0,0,0,0.25)", duration: 0.5 });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { scale: 1, boxShadow: "0 10px 20px rgba(0,0,0,0.15)", duration: 0.5 });
      });
    });
  }, []);

  return (
    <section className="relative bg-gradient-to-r from-blue-100 to-cyan-50 py-20 overflow-hidden -skew-y-2">
      {/* Floating animated background */}
      <div
        ref={bgRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      >
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="10%" cy="20%" r="80" fill="rgba(0, 200, 255, 0.1)" />
          <circle cx="80%" cy="70%" r="120" fill="rgba(0, 150, 255, 0.15)" />
          <circle cx="50%" cy="50%" r="60" fill="rgba(0, 180, 255, 0.1)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative skew-y-2">
        {/* Heading */}
        <div className="text-center mb-12 relative z-10">
          <h2 ref={headingRef} className="text-4xl font-bold text-gray-800">
            Meet Our Agents
          </h2>
          <p ref={paraRef} className="text-gray-600 mt-2 text-lg">
            Our dedicated team will help you find your dream property
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {agents.map((agent, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-white rounded-2xl shadow-lg overflow-hidden p-6 text-center transform transition duration-300 cursor-pointer"
            >
              <img
                src={agent.img}
                alt={agent.name}
                className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-gray-200 shadow-md transition-transform duration-500 hover:rotate-3"
              />
              <h3 className="mt-4 text-xl font-semibold text-gray-800">
                {agent.name}
              </h3>
              <p className="text-gray-500 text-sm">{agent.phone}</p>
              <p className="text-gray-500 text-sm">{agent.email}</p>
              <p className="mt-3 font-medium text-blue-600">
                {agent.properties} Listed Properties
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentsSection;


