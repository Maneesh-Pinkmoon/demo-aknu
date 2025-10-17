import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BookOpen,
  GraduationCap,
  Building2,
  Landmark,
  Users2,
  Globe,
  Leaf,
  FileText,
  ShieldCheck,
  Cog,
} from "lucide-react";
// Import your placeholder images (fallback)
import {
  bannerDemo1,
  bannerNew1,
  bannerDemo2,
  yogaday,
  yogadayat,
  yogandra1,
  bannerDemo4,
} from "@/assets";

const placeholderImages = [
  // bannerNew1,
  // bannerDemo4,

  // yogandra1,
  bannerDemo1,
  bannerDemo2,
  bannerDemo4,
  // yogaday,
  // yogadayat,
];

function Carousel() {
  const [current, setCurrent] = useState(0);
  const [carouselItems, setCarouselItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBase64Image = (imgObj) => {
    if (!imgObj?.buffer?.data) return null;

    // Convert buffer data to base64
    const binaryString = imgObj.buffer.data.reduce(
      (acc, byte) => acc + String.fromCharCode(byte),
      ""
    );
    const base64String = btoa(binaryString);

    return `data:${imgObj.mimetype || "image/jpeg"};base64,${base64String}`;
  };

  const fetchCarouselItems = async (force = false) => {
    try {
      // 1. If not force & localStorage has data → use it
      if (!force) {
        const cached = localStorage.getItem("carouselItems");
        if (cached) {
          setCarouselItems(JSON.parse(cached));
          setLoading(false);
          return;
        }
      }

      // 2. Otherwise fetch fresh data
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}api/carousel`
      );
      setCarouselItems(response.data.data);
      localStorage.setItem(
        "carouselItems",
        JSON.stringify(response.data.data)
      );
      setLoading(false);
    } catch (error) {
      console.error("Error fetching carousel items:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCarouselItems();
  }, []);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     if (carouselItems.length > 0) {
  //       setCurrent((prev) => (prev + 1) % carouselItems.length);
  //     }
  //   }, 8000);

  //   return () => clearInterval(interval);
  // }, [carouselItems.length]);
  useEffect(() => {
    const allImages = [
      ...placeholderImages,
      ...carouselItems.map((item) => getBase64Image(item.img)),
    ];

    // total images count
    const totalImages = allImages.length;

    // decide duration dynamically (e.g., 2s per image)
    const duration = totalImages * 500; // 2s * number of images

    const interval = setInterval(() => {
      if (totalImages > 0) {
        setCurrent((prev) => (prev + 1) % totalImages);
      }
    }, duration);

    return () => clearInterval(interval);
  }, [carouselItems, placeholderImages]);

  const nextSlide = () => {
    if (carouselItems.length > 0) {
      setCurrent((current + 1) % carouselItems.length);
    }
  };

  const prevSlide = () => {
    if (carouselItems.length > 0) {
      setCurrent((current - 1 + carouselItems.length) % carouselItems.length);
    }
  };

  const allImages = [
    ...placeholderImages, // always first
    ...carouselItems.map((item) => getBase64Image(item.img)), // all base64s
  ];

  // Correct way to pick the current image
  const currentImage = allImages[current % allImages.length];

  // // Use placeholder images if API data isn't loaded yet
  // const currentImage = carouselItems[current]?.img
  //   ?
  //     getBase64Image(carouselItems[current].img)
  //   : placeholderImages[current % placeholderImages.length];

  return (
    <div>
      <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
        {loading ? (
          <div className="w-full h-full bg-gray-200 animate-pulse"></div>
        ) : (
          <>
            <img
              src={currentImage}
              alt={carouselItems[current]?.title || `Slide ${current + 1}`}
              className="w-full h-full object-cover transition-opacity duration-700 ease-in-out"
              onError={(e) => {
                e.target.src =
                  placeholderImages[current % placeholderImages.length];
              }}
            />

            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 transition"
              aria-label="Previous Slide"
            >
              &#8249;
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 transition"
              aria-label="Next Slide"
            >
              &#8250;
            </button>

            {carouselItems.length > 0 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {carouselItems.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`w-3 h-3 rounded-full cursor-pointer transition ${
                      current === idx ? "bg-white" : "bg-white/50"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <div className="w-[98%] text-teal-800 flex justify-between items-between bg-gray-600 overflow-x-auto sm:overflow-x-visible pl-4 sm:pl-16">
        <div className="hidden sm:flex flex-col h-12 text-white">
          <h2 className="text-lg font-semibold">Campus Quick Links</h2>
          <p className="text-sm">
            Explore academic tools, resources & essential student services —
            AKNU, Rajamahendravaram
          </p>
        </div>
        <div className="flex items-center h-6 py-6 pl-6 gap-6 bg-white pr-4 sm:pr-16">
          <a className="group relative flex flex-col items-center" href="/lms">
            <BookOpen size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              AKNU-LMS
            </span>
          </a>
          <a
            className="group relative flex flex-col items-center"
            href="https://apsche.ap.gov.in"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Landmark size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              APSCHE
            </span>
          </a>

          <a
            className="group relative flex flex-col items-center"
            href="https://www.aicte-india.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Cog size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              AICTE
            </span>
          </a>

          <a
            className="group relative flex flex-col items-center"
            href="/academic_calendar"
          >
            <BookOpen size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              Academic Affairs
            </span>
          </a>
          <a
            className="group relative flex flex-col items-center"
            href="/student-affairs"
          >
            <GraduationCap size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              STUDENT AFFAIRS
            </span>
          </a>

          <a className="group relative flex flex-col items-center" href="/iqac">
            <Building2 size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              IQAC
            </span>
          </a>

          {/* <a
            className="group relative flex flex-col items-center"
            href="/equal-opportunity-cell"
          >
            <Users2 size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max">
              Equal Opportunity Cell
            </span>
          </a> */}

          <a
            className="group relative flex flex-col items-center"
            href="https://www.aknu.edu.in/links/Academic%20Senate.PDF"
          >
            <Landmark size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              Academic Senate
            </span>
          </a>

          {/* <a
            className="group relative flex flex-col items-center"
            href="/SC-ST-CELL"
          >
            <Globe size={20} />
            <span className="absolute top-8 text-black opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max">
              SC/ST Cell
            </span>
          </a> */}

          <a
            className="group relative flex flex-col items-center"
            href="/spruha"
          >
            <Leaf size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              SPRUHA
            </span>
          </a>

          <a
            className="group relative flex flex-col items-center"
            href="https://www.aknu.edu.in/links/DSA/Code_of_Conduct%20for%20students.pdf"
          >
            <FileText size={20} />
            <span className="absolute text-black top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              CODE OF CONDUCT FOR STUDENTS
            </span>
          </a>

          <a
            className="group relative flex flex-col items-center"
            href="https://www.aknu.edu.in/links/DSA/Code%20of%20Conduct%20for%20Teachers.pdf"
          >
            <ShieldCheck size={20} />
            <span className="w-24 text-black absolute top-8 opacity-0 group-hover:opacity-100 transition-opacity text-[0.6rem] bg-white px-2 py-1 rounded shadow whitespace-nowrap min-w-max z-50">
              CODE OF CONDUCT FOR TEACHERS
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Carousel;
