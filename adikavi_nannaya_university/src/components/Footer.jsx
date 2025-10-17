import React from "react";
import { Youtube, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { aknuLogo, Pinkmoontech } from "@/assets";
import { useLocation, useNavigate } from "react-router-dom";
import { tANDc } from "../assets";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const handleImportantLinksClick = (e) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/#important-links");
    } else {
      const el = document.getElementById("important-links");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {pathname?.toLowerCase() != "/formupload" &&
        pathname?.toLowerCase() != "/admin" && (
          <footer className="bg-teal-700 text-white py-12">
            <div className="container px-4 sm:px-16">
              {/* Logo Section */}
              {/* <div className="mb-10 text-center">
                    <a href="/" className="inline-block mb-4">
                      <img
                        src={aknuLogo}
                        alt="AKNU"
                        title="AKNU"
                        loading="lazy"
                        className="mx-auto w-10"
                      />
                    </a>
                    <p className="text-sm opacity-80">Nurturing Valuable Futures</p>
                  </div> */}

              {/* Links Section */}
              <div className=" w-[90vw] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-sm lg:flex lg:justify-between lg:gap-0">
                {/* Column 1 */}
                <div className="mb-6 lg:mb-0">
                  <h4 className="font-semibold mb-4 text-white text-xl">
                    Important Links
                  </h4>
                  <ul className="space-y-2">
                    {[
                      "Results",
                      "Examination",
                      "Circular",
                      "Jobs",
                      "Tenders",
                    ].map((text) => (
                      <li key={text}>
                        <a
                          href="/#important-links"
                          className="hover:text-gray-300"
                          onClick={handleImportantLinksClick}
                        >
                          {text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2 */}
                <div className=" mb-6 lg:mb-0">
                  <h4 className="font-semibold mb-4 text-white text-xl">
                    Admissions
                  </h4>
                  <ul className="space-y-2">
                    <li>
                      <a href="/AdmissionPage" className="hover:text-gray-300">
                        UG Admissions
                      </a>
                    </li>
                    <li>
                      <a href="/AdmissionPage" className="hover:text-gray-300">
                        PG Admissions
                      </a>
                    </li>
                    <li>
                      <a
                        href="/AdmissionPage?register=true"
                        className="hover:text-gray-300"
                      >
                        Apply Now
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 3 */}
                <div className=" mb-6 lg:mb-0">
                  <h4 className="font-semibold mb-4 text-white text-xl">
                    Academics
                  </h4>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="/academic_calendar"
                        className="hover:text-gray-300"
                      >
                        Academic Affairs
                      </a>
                    </li>
                    <li>
                      <a
                        href="/faculty-section"
                        className="hover:text-gray-300"
                      >
                        Faculty
                      </a>
                    </li>
                    <li>
                      <a
                        href="/executive-council"
                        className="hover:text-gray-300"
                      >
                        Executive Council
                      </a>
                    </li>
                    {/* <li>
                      <a
                        href="#upcoming-events"
                        className="hover:text-gray-300"
                      >
                        Events
                      </a>
                    </li> */}
                  </ul>
                </div>

                {/* Column 4 */}
                <div className="mb-6 lg:mb-0">
                  <h4 className="font-semibold mb-4 text-white text-xl">
                    Research
                  </h4>
                  <ul className="space-y-2">
                    <li>
                      <a href="/mou" className="hover:text-gray-300">
                        MoU's
                      </a>
                    </li>
                    <li>
                      <a href="/patents" className="hover:text-gray-300">
                        Patents
                      </a>
                    </li>
                    <li>
                      <a href="/collaborations" className="hover:text-gray-300">
                        Collaborations
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 5 */}

                <div className="">
                  <h4 className="font-semibold mb-4 text-white text-xl">
                    Policies
                  </h4>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href={tANDc}
                        target="_blank"
                        className="hover:text-gray-300"
                      >
                        Cookie Policy
                      </a>
                    </li>
                    <li>
                      <a
                        href={tANDc}
                        target="_blank"
                        className="hover:text-gray-300"
                      >
                        Privacy Policy
                      </a>
                    </li>
                    <li>
                      <a href="/RTIPage" className="hover:text-gray-300">
                        RTI Information
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {pathname?.toLowerCase() !== "/formupload" &&
              pathname?.toLowerCase() !== "/admin" && (
                <div className="w-full flex justify-center sm:hidden mt-4">
                  <div className="flex items-center justify-center space-x-4">
                    <a
                      href="https://www.youtube.com/channel/UCWk6lIyf9JGKx84fZCWmDyQ"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Youtube className="w-6 h-6 text-white hover:text-gray-300 transition-colors duration-200" />
                    </a>
                    <a
                      href="https://www.facebook.com/people/Adikavi-Nannaya-University/100064032637610/#"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Facebook className="w-6 h-6 text-white hover:text-gray-300 transition-colors duration-200" />
                    </a>
                    <a
                      href="https://www.instagram.com/aknu_rjy/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Instagram className="w-6 h-6 text-white hover:text-gray-300 transition-colors duration-200" />
                    </a>
                    <a
                      href="https://www.linkedin.com/school/s.k.v.t.degree-college/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Linkedin className="w-6 h-6 text-white hover:text-gray-300 transition-colors duration-200" />
                    </a>
                  </div>
                </div>
              )}
          </footer>
        )}

      <div
        className={`border-t border-gray-500 py-3 bg-gray-600 flex flex-col md:flex-row  px-6 ${pathname?.toLowerCase() == "/formupload" || pathname?.toLowerCase() == "/admin" ? " justify-center" : " justify-between"}`}
      >
        <div
          className={`flex items-center space-x-2 mb-3 md:mb-0 justify-between ${
            pathname?.toLowerCase() === "/formupload" ||
            pathname?.toLowerCase() === "/admin"
              ? "absolute left-2"
              : "relative"
          }`}
        >
          <div className="relative group flex items-center">
            <img
              src={Pinkmoontech}
              alt="QR Code"
              className="w-8 h-8 ml-2 rounded cursor-pointer "
              loading="lazy"
              onMouseEnter={(e) =>
                (e.currentTarget.nextSibling.style.opacity = 1)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.nextSibling.style.opacity = 0)
              }
              onClick={() => window.open("https://pinkmoontech.com/", "_blank")}
            />
            <span
              style={{
                opacity: 0,
                pointerEvents: "none",
                transition: "opacity 0.2s",
              }}
              className="absolute left-10 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded shadow text-teal-700 font-semibold whitespace-nowrap bg-white z-10"
            >
              <a
                href="https://pinkmoontech.com/"
                target="_blank"
                className="text-teal-800 font-semibold"
              >
                Designed & Developed by PINKMOON Technologies Pvt Ltd
              </a>
            </span>
          </div>
        </div>

        <div className="flex justify-center items-center mt-[-35px] sm:mt-0">
          <p className="text-sm font-medium text-white text-center">
            ©2025 AKNU. All rights reserved.
          </p>
        </div>

        {pathname?.toLowerCase() != "/formupload" &&
          pathname?.toLowerCase() != "/admin" && (
            <div className="hidden sm:flex justify-start space-x-4">
              <a
                href="https://www.youtube.com/channel/UCWk6lIyf9JGKx84fZCWmDyQ"
                target="_blank"
                rel="noreferrer"
              >
                <Youtube className="w-6 h-6 hover:text-gray-300 transition-colors duration-200 text-white" />
              </a>
              <a
                href="https://www.facebook.com/people/Adikavi-Nannaya-University/100064032637610/#"
                target="_blank"
                rel="noreferrer"
              >
                <Facebook className="w-6 h-6 hover:text-gray-300 transition-colors duration-200 text-white" />
              </a>
              <a
                href="https://www.instagram.com/aknu_rjy/"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="w-6 h-6 hover:text-gray-300 transition-colors duration-200 text-white" />
              </a>
              <a
                href="https://www.linkedin.com/school/s.k.v.t.degree-college/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="w-6 h-6 hover:text-gray-300 transition-colors duration-200 text-white" />
              </a>
            </div>
          )}
      </div>
    </div>
  );
};

export default Footer;
