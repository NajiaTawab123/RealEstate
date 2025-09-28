import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ContactSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const formRef = useRef(null);
  const textRef = useRef(null);
  const gradientRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Parallax background zoom
      gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        {
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Floating gradient animation (infinite loop)
      gsap.to(gradientRef.current, {
        backgroundPosition: "200% 200%",
        duration: 20,
        repeat: -1,
        ease: "linear",
      });

      // Form fade-up
      gsap.from(formRef.current, {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 80%",
        },
      });

      // Text fade-right
      gsap.from(textRef.current, {
        opacity: 0,
        x: 80,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-cover bg-center bg-no-repeat bg-fixed min-h-[600px] text-white clip-diagonal overflow-hidden"
      style={{
        backgroundImage:
          "url('https://sample.realhomes.io/modern03/wp-content/uploads/sites/4/2022/01/pexels-vecislavas-popa-1571460.jpg')",
      }}
    >
      {/* Parallax background */}
      <div ref={bgRef} className="absolute inset-0 bg-cover bg-center"></div>

      {/* Blue overlay */}
      <div className="absolute inset-0 bg-blue-900/70 clip-diagonal"></div>

      {/* Animated gradient overlay */}
      <div
        ref={gradientRef}
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "linear-gradient(120deg, rgba(0,200,255,0.3), rgba(255,0,150,0.3), rgba(0,200,255,0.3))",
          backgroundSize: "400% 400%",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 flex flex-col lg:flex-row items-center justify-center gap-10">
        {/* Form */}
        <div
          ref={formRef}
          className="bg-white text-gray-800 p-6 md:p-8 w-full max-w-md rounded-xl shadow-lg transform transition hover:scale-105 hover:shadow-2xl duration-300"
        >
          <form className="space-y-4">
            <select
              defaultValue=""
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
            >
              <option value="" disabled>
                Select Title
              </option>
              <option>Mr</option>
              <option>Mrs</option>
              <option>Ms</option>
            </select>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
            />
            <input
              type="text"
              placeholder="Mobile"
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Country"
                className="w-1/2 border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
              />
              <input
                type="text"
                placeholder="City"
                className="w-1/2 border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
            <input
              type="text"
              placeholder="Address"
              className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="How did you find us?"
                className="w-1/2 border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
              />
              <input
                type="text"
                placeholder="Agent"
                className="w-1/2 border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
            <textarea
              placeholder="Message"
              className="w-full border border-gray-300 p-2 rounded h-24 focus:ring-2 focus:ring-blue-400 transition"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transform hover:scale-105 transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Text */}
        <div ref={textRef} className="max-w-lg text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Manage All your Company's relationships and interactions through
            integrated CRM
          </h2>
          <p className="text-sm text-gray-200">
            New contact info will be auto-generated on inquiry form submission.
            <br />
            History of communication can also be maintained on inquiry level.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
