import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function BuySellSection() {
  const headingRef = useRef(null);
  const paraRef = useRef(null);
  const btnsRef = useRef([]);

  useEffect(() => {
    // Heading animation
    gsap.fromTo(
      headingRef.current,
      { y: -40, opacity: 0 },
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
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 90%",
        },
      }
    );

    // Buttons animation
    btnsRef.current.forEach((btn, i) => {
      gsap.fromTo(
        btn,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 + i * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: btn,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      className="relative w-full bg-cover bg-center bg-no-repeat bg-fixed min-h-[400px] text-white clip-diagonal"
      style={{
        backgroundImage:
          "url('https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2022/01/living-room-gbb61c6983_1920.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-900/80 clip-diagonal"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
        <h2
          ref={headingRef}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Buy or Sell
        </h2>
        <p
          ref={paraRef}
          className="text-sm md:text-base text-gray-200 mb-8"
        >
          Looking to Buy a new property or Sell an existing one? <br />
          RealHomes provides an easy solution!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            ref={(el) => (btnsRef.current[0] = el)}
            className="bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white font-semibold px-6 py-3 rounded-md shadow-lg transition-all duration-300"
          >
            Submit Property
          </button>
          <button
            ref={(el) => (btnsRef.current[1] = el)}
            className="bg-gray-200 hover:bg-gray-300 hover:scale-105 text-gray-800 font-semibold px-6 py-3 rounded-md shadow-lg transition-all duration-300"
          >
            Browse Properties
          </button>
        </div>
      </div>
    </section>
  );
}

export default BuySellSection;
