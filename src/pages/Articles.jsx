// src/pages/Articles.jsx
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Navbar from "../components/Navbar"; 

const articles = [
  {
    id: 1,
    title: "Top 10 Tips for Buying Your First Home",
    date: "Sep 20, 2025",
    author: "Admin",
    excerpt:
      "Buying a home is a big decision. Here are the top tips to make your first purchase smooth and successful.",
    image:
      "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 2,
    title: "Interior Design Trends for 2025",
    date: "Sep 10, 2025",
    author: "Sarah Khan",
    excerpt:
      "Discover the latest interior design trends that will transform your home into a modern, stylish space.",
    image:
      "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 3,
    title: "Why Real Estate is the Best Investment",
    date: "Aug 28, 2025",
    author: "Ali Ahmed",
    excerpt:
      "Real estate remains one of the safest and most profitable investments. Let’s explore why.",
    image:
      "https://images.pexels.com/photos/534151/pexels-photo-534151.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 4,
    title: "Guide to Luxury Property Buying",
    date: "Aug 15, 2025",
    author: "Admin",
    excerpt:
      "Luxury properties require special attention. Here’s what you need to know before investing.",
    image:
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 5,
    title: "Smart Homes: The Future of Living",
    date: "Aug 05, 2025",
    author: "Sana Malik",
    excerpt:
      "Technology is reshaping our homes. Explore how smart homes are transforming real estate.",
    image:
      "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 6,
    title: "How to Stage Your Home for Sale",
    date: "Jul 29, 2025",
    author: "Ali Ahmed",
    excerpt:
      "Staging can help sell your property faster and at a better price. Here’s how to do it right.",
    image:
      "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 7,
    title: "Commercial Real Estate Insights",
    date: "Jul 20, 2025",
    author: "Admin",
    excerpt:
      "Commercial spaces continue to thrive in 2025. Learn what makes them such a strong investment.",
    image:
      "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 8,
    title: "The Rise of Eco-Friendly Homes",
    date: "Jul 05, 2025",
    author: "Sarah Khan",
    excerpt:
      "Eco-friendly homes are no longer a trend—they’re the future. Find out why they’re in demand.",
    image:
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 9,
    title: "Real Estate Market Forecast 2026",
    date: "Jun 28, 2025",
    author: "Admin",
    excerpt:
      "A detailed analysis of where the market is headed in 2026 and what investors should expect.",
    image:
      "https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 10,
    title: "Maximizing ROI on Rental Properties",
    date: "Jun 10, 2025",
    author: "Ali Ahmed",
    excerpt:
      "Rental properties are powerful investments. Learn strategies to maximize your ROI in real estate.",
    image:
      "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

function Articles() {
  const bgRef = useRef(null);

  useEffect(() => {
    // Brighter, more visible background animation
    gsap.to(bgRef.current, {
      duration: 15,
      x: "-=50",
      y: "-=30",
      scale: 1.08,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <>
      {/*  Navbar added here */}
      <Navbar />

      <section className="pt-28 pb-16 px-6 lg:px-16 bg-gray-50 relative overflow-hidden">
        {/* Animated Background (brighter + visible) */}
        <div
          ref={bgRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
              radial-gradient(1000px 600px at 15% 20%, rgba(37, 99, 235, 0.18), transparent 12%),
              radial-gradient(900px 500px at 85% 80%, rgba(6, 182, 212, 0.15), transparent 12%)
            `,
            transformOrigin: "center",
          }}
        />

        {/* Page Title */}
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl lg:text-5xl font-bold text-center text-gray-800 mb-10"
        >
          Latest <span className="text-blue-600">Articles</span>
        </motion.h2>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 hover:text-blue-600 cursor-pointer">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">
                  {article.date} · By {article.author}
                </p>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  Read More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Articles;

