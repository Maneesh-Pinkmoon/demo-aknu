import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown, ChevronUp, Menu, X, ChevronRight } from "lucide-react";
import { aknuAdikavi, aknuNewLogo } from "../../assets";

const AlumniNavbar = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const [isWideScreen, setIsWideScreen] = useState(true);
  const [openMenus, setOpenMenus] = useState([]);
  const menuRef = useRef();

  const navItems = [
    { name: "Home", path: "/alumni" },
    {
      name: "About",
      submenu: [
        { name: "Alma Mater", path: "#alma-mater" },
        { name: "Association", path: "#association" },
        { name: "Ambassadors", path: "#ambassadors" },
      ],
    },
    { name: "Legacy", path: "#legacy" },
    { name: "Volunteer", path: "#volunteer" },
    { name: "Host Event", path: "#host-event" },
    { name: "Memories", path: "#memories" },
    { name: "Connect", path: "#connect" },
  ];

  // Check screen width
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    setIsWideScreen(mediaQuery.matches);

    const handler = (e) => setIsWideScreen(e.matches);
    mediaQuery.addEventListener("change", handler);

    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
        setOpenMenus([]);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (name) => {
    setOpenMenus((prev) =>
      prev.includes(name) ? prev.filter((l) => l !== name) : [...prev, name]
    );
  };

  return (
    <div className="relative">
      <div
        className="bg-teal-700 pb-4 border-t text-white scroll-smooth font-sans"
        ref={menuRef}
      >
        {/* Header */}
        <div className="flex justify-evenly items-center px-6 gap-4">
          <a href="/">
            <img
              src={aknuNewLogo}
              alt="AKNU"
              className="w-20 h-20 md:w-24 md:h-24 object-contain hover:scale-105 transition-transform duration-300"
            />
          </a>

          <div className="text-center">
            <div className="py-3 text-center">
              <h1 className="text-2xl md:text-3xl text-amber-300 font-bold tracking-wide hover:tracking-widest transition-all duration-500">
                ADIKAVI NANNAYA UNIVERSITY
              </h1>
              <h1 className="text-lg md:text-2xl font-bold">
                ఆదికవి నన్నయ విశ్వవిద్యాలయం
              </h1>
              <p className="text-xs mt-2 font-bold text-amber-300">
                RAJAMAHENDRAVARAM, ANDHRA PRADESH INDIA - 533296
              </p>
            </div>
          </div>

          <a href="/">
            <img
              src={aknuAdikavi}
              alt="AKNU"
              className="w-20 h-20 md:w-24 md:h-24 object-contain hover:scale-105 transition-transform duration-300"
            />
          </a>
        </div>

        {/* Navigation */}
        <div className="mt-4 px-4">
          <div className="container mx-auto">
            {/* Mobile menu button */}
            <div className="md:hidden flex justify-center mb-2">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-white focus:outline-none p-2 rounded-md bg-teal-800 flex items-center gap-2"
              >
                {menuOpen ? (
                  <>
                    <X className="w-5 h-5" />
                    <span>Close</span>
                  </>
                ) : (
                  <>
                    <Menu className="w-5 h-5" />
                    <span>Menu</span>
                  </>
                )}
              </button>
            </div>

            {/* Desktop Navigation */}
            {isWideScreen && (
              <nav className="hidden md:block">
                <ul className="flex justify-center space-x-4">
                  {navItems.map((item, index) => (
                    <li key={index} className="relative group">
                      {item.submenu ? (
                        <>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              toggleMenu(item.name);
                            }}
                            className="flex items-center justify-between py-2 px-4 text-white hover:text-amber-300 font-medium transition-all duration-300"
                            onMouseEnter={() => setOpenMenus([item.name])}
                          >
                            <span>{item.name}</span>
                            <span className="ml-1 text-xs transform transition-transform duration-300">
                              {openMenus.includes(item.name) ? (
                                <ChevronUp className="w-4 h-4 inline" />
                              ) : (
                                <ChevronDown className="w-4 h-4 inline" />
                              )}
                            </span>
                          </a>

                          {/* Submenu overlay */}
                          {openMenus.includes(item.name) && (
                            <div
                              className="absolute left-0 top-full bg-white text-black min-w-[200px] z-50 shadow-md rounded"
                              onMouseLeave={() => setOpenMenus([])}
                            >
                              <div className="absolute -top-2 left-4 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-white"></div>
                              <ul>
                                {item.submenu.map((sub, subIndex) => (
                                  <li key={subIndex}>
                                    <a
                                      href={sub.path}
                                      className="block px-4 py-2 text-[16px] hover:bg-[#f4e4c9] whitespace-nowrap"
                                    >
                                      {sub.name}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </>
                      ) : (
                        <a
                          href={item.path}
                          className="block py-2 px-4 text-center transition-all duration-300 text-white hover:text-amber-300"
                        >
                          {item.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Mobile Navigation */}
            {!isWideScreen && menuOpen && (
              <nav className="md:hidden bg-white text-black rounded-lg mt-2">
                <ul className="flex flex-col space-y-2 p-4">
                  {navItems.map((item, index) => (
                    <li key={index}>
                      {item.submenu ? (
                        <>
                          <div
                            className="flex items-center justify-between py-2 px-4 font-medium cursor-pointer bg-gray-100 rounded-md"
                            onClick={() => toggleMenu(item.name)}
                          >
                            <span>{item.name}</span>
                            <span className="ml-1 text-xs transform transition-transform duration-300">
                              {openMenus.includes(item.name) ? (
                                <ChevronUp className="w-4 h-4 inline" />
                              ) : (
                                <ChevronDown className="w-4 h-4 inline" />
                              )}
                            </span>
                          </div>

                          {openMenus.includes(item.name) && (
                            <ul className="ml-6 mt-2 space-y-2 bg-gray-50 p-2 rounded-md">
                              {item.submenu.map((sub, subIndex) => (
                                <li key={subIndex}>
                                  <a
                                    href={sub.path}
                                    className="block px-4 py-2 text-[16px] hover:bg-[#f4e4c9] rounded-md"
                                    onClick={() => {
                                      setMenuOpen(false);
                                      setOpenMenus([]);
                                    }}
                                  >
                                    {sub.name}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <a
                          href={item.path}
                          className="block py-2 px-4 text-center transition-all duration-300 hover:bg-gray-100 rounded-md"
                          onClick={() => setMenuOpen(false)}
                        >
                          {item.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniNavbar;
