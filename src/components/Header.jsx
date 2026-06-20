import React, { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scroll ? "py-2" : "py-0"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-0">
          <div
            data-aos="fade-down"
            className={`flex items-center justify-between rounded-full px-6 lg:px-8 py-4 transition-all duration-500 ${
              scroll
                ? "mt-3 bg-[#0F172A]/95 backdrop-blur-xl border border-white/10 shadow-2xl"
                : "mt-6 bg-white/10 backdrop-blur-xl border border-white/20"
            }`}
          >

            <Link to="/">
            <h2 className="text-2xl lg:text-3xl font-bold text-white">
              Travel<span className="text-[#F59E0B]">Go</span>
            </h2>
            </Link>

            <nav className="hidden lg:flex items-center gap-8 text-white">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                About
              </NavLink>

              <NavLink
                to="/destinations"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Destinations
              </NavLink>

              <NavLink
                to="/tours"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Tours
              </NavLink>

              <NavLink
                to="/gallery"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Gallery
              </NavLink>

              <NavLink
                to="/packages"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Packages
              </NavLink>

              <div className="relative group">
                <button className="flex items-center gap-2 cursor-pointer">
                  More Pages
                  <IoChevronDown />
                </button>

                <div className="absolute py-4 top-10 left-0 w-[260px] bg-white text-[#000000] rounded shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden">
                  <a
                    href="/booking"
                    className="block px-5 py-2.5 hover:text-[#0EA5E9]"
                  >
                    Booking
                  </a>
                  <a
                    href="/testimonial"
                    className="block px-5 py-2.5 hover:text-[#0EA5E9]"
                  >
                    Testimonials
                  </a>
                  <a
                    href="/faq"
                    className="block px-5 py-2.5 hover:text-[#0EA5E9]"
                  >
                    Frequently Asked Questions
                  </a>
                  <a
                    href="/faq"
                    className="block px-5 py-2.5 hover:text-[#0EA5E9]"
                  >
                    Terms
                  </a>
                  <a
                    href="/faq"
                    className="block px-5 py-2.5 hover:text-[#0EA5E9]"
                  >
                    Privacy
                  </a>

                  <a
                    href="/team"
                    className="block px-5 py-2.5 hover:text-[#0EA5E9]"
                  >
                    Team
                  </a>
                </div>
              </div>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Contact
              </NavLink>
            </nav>

            <div className="hidden lg:block">
              <button className="button">Get Started</button>
            </div>

            <button
              onClick={() => setMobileMenu(true)}
              className="lg:hidden text-white text-4xl"
            >
              <HiOutlineMenuAlt3 />
            </button>
          </div>
        </div>


        <AnimatePresence>
          {mobileMenu && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenu(false)}
                className="fixed inset-0 bg-black/60 z-40"
              />

              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.4 }}
                className="fixed right-0 top-0 h-screen w-[320px] bg-[#0F172A] z-50 p-6 overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-2xl font-bold text-white">
                    Travel<span className="text-[#F59E0B]">Go</span>
                  </h2>

                  <button
                    onClick={() => setMobileMenu(false)}
                    className="text-white text-3xl"
                  >
                    <HiX />
                  </button>
                </div>

                <nav className="flex flex-col gap-6 text-white">
                  <a href="/">Home</a>
                  <a href="/about">About</a>
                  <a href="/destinations">Destinations</a>
                  <a href="/tours">Tour</a>
                  <a href="/gallery">Gallery</a>
                  <a href="/packages">Packages</a>


                  <div>
                    <button
                      onClick={() => setDropdown(!dropdown)}
                      className="w-full flex items-center justify-between"
                    >
                      More Pages
                      <IoChevronDown
                        className={`transition ${dropdown ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdown && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-y-scroll pl-4 mt-3"
                        >
                          <div className="flex flex-col gap-3 text-gray-300">
                            <a
                              href="/booking"
                              className="block px-5 py-2 hover:text-[#0EA5E9]"
                            >
                              Booking
                            </a>
                            <a
                              href="/testimonial"
                              className="block px-5 py-2 hover:text-[#0EA5E9]"
                            >
                              Testimonials
                            </a>
                            <a
                              href="/faq"
                              className="block px-5 py-2 hover:text-[#0EA5E9]"
                            >
                              Frequently Asked Questions
                            </a>
                            <a
                              href="/faq"
                              className="block px-5 py-2 hover:text-[#0EA5E9]"
                            >
                              Terms
                            </a>
                            <a
                              href="/faq"
                              className="block px-5 py-2 hover:text-[#0EA5E9]"
                            >
                              Privacy
                            </a>

                            <a
                              href="/team"
                              className="block px-5 py-2 hover:text-[#0EA5E9]"
                            >
                              Team
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <a href="/">Contact</a>

                  <button className="button mt-4">Get Started</button>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
