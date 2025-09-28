import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PartnersSection = () => {
  const sectionRef = useRef(null);
  const logosRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background zoom in/out
      gsap.to(".bg-parallax", {
        scale: 1.1,
        yPercent: 10,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Logos floating animation
      logosRef.current.forEach((logo, i) => {
        gsap.fromTo(
          logo,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: i * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 bg-parallax bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')", // furniture interior photo
        }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Floating decorative furniture illustrations */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/1046/1046890.png" // sofa illustration
        alt="sofa"
        className="absolute top-10 left-10 w-20 opacity-40 animate-bounce-slow"
      />
      <img
        src="https://cdn-icons-png.flaticon.com/512/3043/3043794.png" // lamp illustration
        alt="lamp"
        className="absolute bottom-10 right-10 w-16 opacity-40 animate-float"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <h2 className="text-4xl font-bold mb-3">Our Partners</h2>
        <p className="text-gray-200 mb-12">
          We are honoured to have these amazing partners.
        </p>

        {/* Logos grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-10 items-center">
          {[
            "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2017/06/one.png",
            "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2017/06/two-150x47.png",
            "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2017/06/three.png",
            "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2017/06/four.png",
            "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2017/06/five-150x61.png",
          ].map((logo, index) => (
            <div
              key={index}
              ref={(el) => (logosRef.current[index] = el)}
              className="transform transition duration-500 hover:scale-110"
            >
              <img
                src={logo}
                alt={`Partner ${index + 1}`}
                className="h-16 mx-auto brightness-0 invert hover:brightness-100 hover:invert-0 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Extra animations */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
          .animate-float {
            animation: float 5s ease-in-out infinite;
          }
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 6s infinite;
          }
        `}
      </style>
    </section>
  );
};

export default PartnersSection;
