import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

import axios from "axios";

const StudentsSay = () => {
  const containerRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [voice, setVoices] = useState([]);

  useEffect(() => {
    fetchVoices();
  }, []);

  const fetchVoices = async (force = false) => {
    try {
      // 1. Try localStorage first (skip if force = true)
      if (!force) {
        const cached = localStorage.getItem("voices");
        if (cached) {
          setVoices(JSON.parse(cached));
          return;
        }
      }

      // 2. Otherwise fetch from API
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}api/voices-at-aknu/`
      );

      const rawData = response.data.data || [];

      const formattedVoices = rawData.map((item) => ({
        text: item.description,
        author: `${item.Name}, ${item.branch}, ${item.city}`,
      }));

      setVoices(formattedVoices);

      // ✅ Save to localStorage
      localStorage.setItem("voices", JSON.stringify(formattedVoices));
    } catch (error) {
      console.error("Error fetching voices:", error);
      setVoices([]);
    }
  };

  // Duplicate testimonials for seamless infinite scroll
  const cards = [...voice, ...voice];

  // Smooth continuous auto-scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let speed = 0.5; // px per frame
    let frame;

    function step() {
      if (!hovering) {
        container.scrollLeft += speed;
        // If we've scrolled past the first set, reset to start
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [hovering]);

  return (
    <section className=" bg-white w-full px-4 sm:px-16 pt-16">
      <div className="max-w-7xl">
        <h2 className="text-3xl md:text-3xl font-bold text-teal-800">
          Voices of AKNU
        </h2>
        <div
          ref={containerRef}
          className="flex gap-6 overflow-x-auto overflow-y-hidden scrollbar-none p-6 "
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {cards.map((testimonial, index) => (
            <motion.div
              key={index}
              className="min-w-[320px] max-w-sm p-6 bg-[#f0f9f8] rounded-2xl shadow-md  transition-transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-gray-700 mb-6">{testimonial.text}</p>
              <p className="text-[#014737] font-semibold">
                {testimonial.author}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentsSay;
