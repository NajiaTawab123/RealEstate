// src/pages/Gallery.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar"; 

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { id: 1, src: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg", alt: "Modern villa exterior with pool" },
  { id: 2, src: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg", alt: "Luxury living room interior" },
  { id: 3, src: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg", alt: "Contemporary home exterior" },
  { id: 4, src: "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg", alt: "Spacious kitchen and dining area" },
  { id: 5, src: "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg", alt: "Elegant villa facade with landscaping" },
  { id: 6, src: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg", alt: "Modern bedroom interior design" },
  { id: 7, src: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg", alt: "Cozy apartment interior" },
  { id: 8, src: "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg", alt: "Luxury penthouse view" },
  { id: 9, src: "https://images.pexels.com/photos/245240/pexels-photo-245240.jpeg", alt: "Office / commercial space" },
  { id: 10, src: "https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg", alt: "Villa with large terrace" },
  { id: 11, src: "https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg", alt: "Coastal villa exterior" },
  { id: 12, src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80", alt: "Stylish interior and decor" },
];

const Gallery = () => {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = gsap.utils.toArray(".gallery-card");

    // Entry animation for the whole section
    gsap.fromTo(
      section,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    // Staggered reveal of cards on scroll
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30, scale: 0.99 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
          stagger: 0.08,
        }
      );
    });

    // Subtle animated background blob movement
    gsap.to(bgRef.current, {
      duration: 12,
      x: "-=30",
      y: "-=20",
      scale: 1.04,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // cleanup ScrollTrigger on unmount
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  // safe fallback image when a URL fails
  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = "https://via.placeholder.com/1200x800?text=Image+Unavailable";
  };

  return (
    <>
      {/* Navbar at the top */}
      <Navbar />

      <section ref={sectionRef} className="pt-28 pb-16 px-6 lg:px-16 bg-gray-50 relative overflow-hidden">
        {/* Subtle background gradient / shape */}
        <div
          ref={bgRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(1200px 600px at 10% 20%, rgba(12,99,163,0.06), transparent 10%), radial-gradient(900px 500px at 90% 80%, rgba(6,182,212,0.04), transparent 8%)",
            transformOrigin: "center",
          }}
        />

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
              Property <span className="text-cyan-500">Gallery</span>
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Hand-picked high-resolution images of luxury villas, interiors, and commercial spaces — curated for a professional property showcase.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <article
                key={item.id}
                className="gallery-card relative group overflow-hidden rounded-2xl shadow-lg bg-white"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  onError={handleImgError}
                  className="w-full h-64 object-cover transition-transform duration-500 transform group-hover:scale-105"
                />

                <div className="absolute left-4 bottom-4 right-4 px-4 py-3 rounded-xl bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-sm md:text-base text-white font-semibold truncate">{item.alt}</h3>
                </div>

                {/* top-right badges */}
                <div className="absolute right-3 top-3 flex gap-2">
                  <span className="text-xs bg-cyan-400 text-white px-2 py-1 rounded-full font-medium shadow">Featured</span>
                  <span className="text-xs bg-rose-500 text-white px-2 py-1 rounded-full font-medium shadow">Hot</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;

























