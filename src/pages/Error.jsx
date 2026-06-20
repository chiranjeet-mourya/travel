import React from "react";
import {
  FaHome,
  FaQuestionCircle,
  FaArrowCircleRight,
  FaExclamationTriangle,
} from "react-icons/fa";
import bannerImg from "../assets/banner.webp";
import { motion } from "framer-motion";

const Error = () => {
  return (
    <>
      <section className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src={bannerImg}
          alt="Travel Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0F172A]/65"></div>

        <div className="absolute top-20 left-20 w-60 h-60 bg-[#0EA5E9]/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-10 right-20 w-60 h-60 bg-[#F59E0B]/20 blur-[120px] rounded-full"></div>

        <div
          data-aos="zoom-in"
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <span className="inline-block bg-[#0EA5E9]/20 border border-[#0EA5E9]/40 text-[#0EA5E9] px-5 py-2 rounded-full text-sm font-semibold mb-5">
            Error Page
          </span>

          <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-5">
            404
          </h1>

          <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Oops! The page you are looking for might have been removed, renamed,
            or is temporarily unavailable.
          </p>

          <div className="flex items-center justify-center gap-3 mt-8 text-lg">
            <a
              href="/"
              className="text-[#0EA5E9] font-semibold hover:text-[#F59E0B] transition-all duration-300"
            >
              Home
            </a>

            <span className="text-white">/</span>

            <span className="text-white font-medium">404</span>
          </div>
        </div>
      </section>
      <section className=" bg-[#F8FAFC] flex items-center py-10 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              data-aos="fade-right"
              className="relative flex justify-center items-center h-[450px]"
            >
              <motion.div
                animate={{
                  y: [0, -30, 0],
                  x: [0, 15, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-[300px] h-[300px] bg-[#0EA5E9]/10 rounded-full"
              />

              <motion.div
                animate={{
                  x: [0, -40, 0],
                  y: [0, 20, 0],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-20 top-16 w-[140px] h-[140px] bg-[#0F172A]/5 rounded-full"
              />

              <motion.div
                animate={{
                  x: [0, 40, 0],
                  y: [0, -25, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-24 bottom-14 w-[110px] h-[110px] bg-[#0EA5E9]/15 rounded-full"
              />

              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [45, 50, 45, 40, 45],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-[220px] h-[220px] bg-[#0EA5E9] rounded-[40px] rotate-45 flex items-center justify-center shadow-2xl"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <FaExclamationTriangle className="text-white text-8xl -rotate-45" />
                </motion.div>
              </motion.div>
            </div>

            <div data-aos="fade-left">
              <span className="inline-block px-6 py-3 rounded-full bg-[#0EA5E9]/10 text-[#0EA5E9] font-semibold uppercase tracking-wider">
                Error
              </span>

              <h1 className="text-[120px] md:text-[150px] font-black text-[#0EA5E9] leading-none mt-5">
                404
              </h1>

              <h2 className="text-4xl md:text-3xl font-bold text-[#0F172A] mt-3">
                Page Not Found
              </h2>

              <p className="text-gray-600 text-lg leading-9 mt-6 max-w-xl">
                The page you are looking for might have been removed, had its
                name changed, or is temporarily unavailable.
              </p>

              <div className="flex flex-wrap gap-4 mt-6">
                <button className="button !text-[#0EA5E9] !flex items-center gap-2 hover:!text-white">
                  <FaHome />
                  Back to Home
                </button>

                <button className="button !text-[#0EA5E9] !flex items-center gap-2 hover:!text-white">
                  <FaQuestionCircle />
                  Help Center
                </button>
              </div>

              <div className="mt-6 bg-white rounded-[30px] p-8 shadow-lg border border-gray-100">
                <h3 className="text-3xl font-bold text-[#0F172A] mb-6">
                  You might want to:
                </h3>

                <div className="space-y-5">
                  {[
                    "Check our sitemap",
                    "Contact support",
                    "Return to previous page",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 text-lg text-gray-700 hover:text-[#0EA5E9] transition-all duration-300 cursor-pointer"
                    >
                      <FaArrowCircleRight className="text-[#0EA5E9]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Error;
