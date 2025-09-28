import React, { useEffect, useRef } from "react";
import { agents } from "../data/agents";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AgentsList = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  cardRefs.current = [];

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el);
  };

  useEffect(() => {
    const section = sectionRef.current;

    // Section fade-in
    gsap.from(section, { opacity: 0, y: 50, duration: 1.2, ease: "power3.out" });

    // Cards animation on scroll
    cardRefs.current.forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: i * 0.2,
        ease: "power3.out",
      });
    });

    // Background parallax subtle animation
    gsap.to(section.querySelectorAll(".bg-circle"), {
      y: 20,
      x: 15,
      repeat: -1,
      yoyo: true,
      duration: 10,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 bg-gradient-to-b from-blue-50 via-white to-teal-50 overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute top-[-50px] left-[-50px] w-60 h-60 bg-blue-300 opacity-30 rounded-full blur-3xl bg-circle"></div>
      <div className="absolute bottom-[-60px] right-[-40px] w-48 h-48 bg-teal-300 opacity-20 rounded-full blur-2xl bg-circle"></div>

      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {agents.map((agent, index) => (
          <div
            key={agent.id}
            ref={addToRefs}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={agent.image}
              alt={agent.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{agent.name}</h3>
            <p className="text-sm text-gray-500 mb-3">{agent.verified ? "Verified Agent" : "Unverified"}</p>
            <p className="text-gray-600 mb-4">{agent.description}</p>
            <p className="text-blue-600 font-semibold">{agent.listedProperties} Properties</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AgentsList;
