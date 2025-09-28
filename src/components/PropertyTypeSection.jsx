import React, { useEffect, useRef } from "react";
import TypeCard from "./TypeCard";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const types = [
  {
    title: "Single Family",
    count: 6,
    image:
      "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2022/01/pexels-emre-can-acer-2079249.jpg",
  },
  {
    title: "Shop",
    count: 1,
    image:
      "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2022/01/pexels-caeli-team-3714960.jpg",
  },
  {
    title: "Apartment",
    count: 3,
    image:
      "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2022/01/pexels-rachel-claire-4857774.jpg",
  },
  {
    title: "Villa",
    count: 6,
    image:
      "https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2022/01/denys-striyeshyn-wJ7yGwz2-00-unsplash-scaled-1-820x1024.jpg",
  },
];

const PropertyTypeSection = () => {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // Animate section entrance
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

    // Animate each child card
    gsap.utils.toArray(".type-card").forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        }
      );
    });

    // Background parallax zoom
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

  return (
    <section
      ref={sectionRef}
      className="relative max-w-7xl mx-auto px-4 py-16 overflow-hidden"
    >
      {/* Background with parallax effect */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80')] 
                   bg-cover bg-center opacity-10 scale-100"
      ></div>

      {/* Grid Content */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-6">
        {types.slice(0, 2).map((item, idx) => (
          <div key={idx} className="type-card transform transition hover:-translate-y-2 hover:shadow-xl duration-500 rounded-xl">
            <TypeCard {...item} />
          </div>
        ))}

        {/* Middle info box */}
        <div className="flex items-center justify-center text-center bg-gray-100 p-6 rounded-lg shadow-md type-card hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Configure and customize stuff around your website{" "}
              <span className="text-blue-600">without going into code</span>.
            </h2>
            <p className="text-sm text-gray-600">
              RealHome theme gracefully facilitates real estate business owners
              by making property management easier & affordable.
            </p>
          </div>
        </div>

        {types.slice(2).map((item, idx) => (
          <div key={idx} className="type-card transform transition hover:-translate-y-2 hover:shadow-xl duration-500 rounded-xl">
            <TypeCard {...item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PropertyTypeSection;














