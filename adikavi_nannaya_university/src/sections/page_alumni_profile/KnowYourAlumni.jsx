// KnowYourAlmamater.jsx
import React, { useState } from "react";
import { YOUTUBE_ID } from "../../utils/config";

export default function KnowYourAlmamater() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleAnthem = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      className="relative text-gray-800 bg-white px-4 sm:px-16 py-4"
      id="alma-mater"
    >
      <div className="mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-teal-900 sm:text-4xl font-serif text-center mb-10">
          Know Your Almamater
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Section */}
          <div className="">
            <h3 className="text-xl font-semibold mb-4 text-[#00786F]">
              A Century of Academic Excellence
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed text-[16px]">
              Founded in 2006, Adikavi Nannaya University has rapidly grown into
              one of Andhra Pradesh’s leading institutions of higher learning,
              carrying forward a legacy of excellence in education and research.
            </p>
            <p className="text-gray-600 leading-relaxed text-[16px]">
              As we continue our journey, we celebrate our commitment to
              academic brilliance, innovation, and the countless alumni who have
              contributed to society.
            </p>
            <br />
            <a
              className="bg-[#00786F] text-white font-semibold px-8 py-4 shadow-lg hover:bg-teal-900 transition-all duration-300 inline-block text-center hover:shadow-xl transform hover:-translate-y-1"
              href="/#latest-news"
            >
              VIEW PAST EVENTS
            </a>
          </div>

          {/* Right Section */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#00786F]">
              Alumni Association
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-[16px]">
              The Adikavi Nannaya University Alumni Association connects
              graduates across generations, fostering lifelong relationships and
              supporting the university’s growth and development through various
              initiatives.
            </p>

            {/* Anthem Button */}
            <div className="flex gap-4 items-center">
              {isPlaying && (
                <iframe
                  width="0"
                  height="0"
                  src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1`}
                  allow="autoplay"
                  style={{ display: "none" }}
                  title="AKNU Anthem"
                />
              )}

              <button
                onClick={handleToggleAnthem}
                className="bg-[#00786F] text-white font-semibold px-8 py-4 shadow-lg hover:bg-teal-900 transition-all duration-300 inline-block text-center hover:shadow-xl transform hover:-translate-y-1"
              >
                {isPlaying ? "PAUSE ANTHEM" : "AKNU ANTHEM"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
