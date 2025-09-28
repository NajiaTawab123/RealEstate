import React, { useEffect, useRef } from "react";
import { Quote } from "lucide-react"; 
import gsap from "gsap";

const TestimonialSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    // Animate background subtle floating
    gsap.to(section.querySelectorAll(".bg-circle"), {
      y: "20",
      x: "15",
      repeat: -1,
      yoyo: true,
      duration: 8,
      ease: "sine.inOut",
    });

    // Add slow rotation to some circles
    gsap.to(section.querySelectorAll(".bg-rotate"), {
      rotation: 360,
      repeat: -1,
      duration: 60,
      ease: "linear",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 relative -skew-y-2 overflow-hidden"
    >
      {/* Animated background circles */}
      <div className="absolute top-[-60px] left-[-60px] w-60 h-60 bg-blue-300 opacity-30 rounded-full blur-3xl bg-circle bg-rotate"></div>
      <div className="absolute bottom-[-70px] right-[-50px] w-48 h-48 bg-teal-300 opacity-20 rounded-full blur-2xl bg-circle bg-rotate"></div>
      <div className="absolute top-[20%] left-[30%] w-40 h-40 bg-cyan-300 opacity-25 rounded-full blur-2xl bg-circle"></div>
      <div className="absolute bottom-[25%] left-[10%] w-32 h-32 bg-blue-200 opacity-20 rounded-full blur-2xl bg-circle"></div>
      <div className="absolute top-[10%] right-[20%] w-36 h-36 bg-teal-200 opacity-15 rounded-full blur-2xl bg-circle"></div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center skew-y-2 relative z-10">
        {/* Left Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h2 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 mb-6 text-lg">
            Trusted by real estate professionals worldwide for our quality and dedication.
          </p>

          <Quote className="w-10 h-10 text-blue-600 mb-4" />
          <p className="text-lg text-gray-800 leading-relaxed mb-4">
            “Working with this team has been seamless and professional. Their attention to detail, knowledge, and prompt support made the entire property experience enjoyable and efficient. Highly recommended for anyone seeking top-notch service.”
          </p>
          <h4 className="text-xl font-semibold text-gray-900">Sophia Williams</h4>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=faces&fit=crop&w=400&h=400"
            alt="Customer"
            className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-gray-200"
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
