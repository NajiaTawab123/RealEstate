import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const bgRef = useRef(null);
  const gradientRef = useRef(null);
  const colRefs = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Parallax zoom effect on background
      gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        {
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Floating gradient animation
      gsap.to(gradientRef.current, {
        backgroundPosition: "200% 200%",
        duration: 25,
        repeat: -1,
        ease: "linear",
      });

      // Stagger fade-in for columns
      gsap.from(colRefs.current, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative text-gray-300 py-12 overflow-hidden"
    >
      {/* Background with parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
        }}
      ></div>
      <div className="absolute inset-0 bg-blue-950/90"></div>

      {/* Animated gradient overlay */}
      <div
        ref={gradientRef}
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "linear-gradient(120deg, rgba(0,200,255,0.3), rgba(255,0,150,0.3), rgba(0,200,255,0.3))",
          backgroundSize: "400% 400%",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* Column 1: Logo + Tagline */}
        <div ref={(el) => (colRefs.current[0] = el)}>
          <img
            src="https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2021/10/rh-logo.png"
            alt="Logo"
            className="mb-4 w-32"
          />
          <p className="text-gray-300">
            Your trusted partner in finding dream properties.  
            Built for modern living, tailored for you.
          </p>
        </div>

        {/* Column 2: Links */}
        <div ref={(el) => (colRefs.current[1] = el)}>
          <h4 className="text-white text-xl font-semibold mb-4">Explore</h4>
          <ul className="space-y-2">
            {[
              "Home",
              "Properties",
              "Agents",
              "Blog",
              "About Us",
              "Contact",
            ].map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="hover:text-white hover:pl-2 transform transition-all duration-300 inline-block"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div ref={(el) => (colRefs.current[2] = el)}>
          <h4 className="text-white text-xl font-semibold mb-4">Get in Touch</h4>
          <p>3015 Grand Ave, Coconut Grove, Merrick Way, FL 12345</p>
          <p className="mt-2">📞 +1 (234) 567-890</p>
          <p className="mt-2">✉️ support@realhomes.com</p>

          <h4 className="text-white text-xl font-semibold mt-6 mb-2">
            Popular Tags
          </h4>
          <div className="flex flex-wrap gap-2">
            {[
              "Luxury",
              "Modern Living",
              "Apartments",
              "Family Homes",
              "Offices",
              "Studios",
              "Investment",
              "Trendy",
            ].map((tag) => (
              <span
                key={tag}
                className="bg-blue-800 text-gray-300 px-2 py-1 rounded text-sm hover:bg-blue-600 hover:scale-105 transition transform duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="relative z-10 mt-12 border-t border-blue-800 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} RealHomes. All rights reserved. <br />
        Crafted with passion for modern real estate.
      </div>
    </footer>
  );
};

export default Footer;

