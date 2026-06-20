import React from "react";
import { FaCalendarAlt, FaChevronDown } from "react-icons/fa";
import video from "../assets/video-2.mp4";

const Hero = () => {
  return (
    <>
      <section className="relative lg:py-34 py-0 flex items-center overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src={video} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0F172A]/50"></div>

        {/* Hero Content */}
        <div className="container relative z-10 mx-auto px-4 lg:px-0 pt-[30%] lg:pt-0 pb-5 lg:pb-0">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div data-aos="fade-right">
              <span className="inline-block bg-[#F59E0B]/20 text-[#F59E0B] px-5 py-2 rounded-full font-medium">
                Explore The World
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mt-6 leading-tight">
                Discover Your
                <span className="block text-[#0EA5E9]">Perfect Journey</span>
              </h1>

              <p className="text-gray-300 text-base md:text-lg mt-6 max-w-2xl">
                Discover breathtaking destinations, unforgettable experiences,
                and personalized travel adventures around the globe.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <button class="button">Start Exploring</button>

                <button class="button">Browse Tours</button>
              </div>
            </div>

            {/* Right Search Card */}
            <div
              data-aos="fade-left"
              className="bg-[#0F172A]/90 backdrop-blur-xl p-4 lg:p-6 md:mt-5 rounded-[20px] border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.4)] w-full max-w-[700px] mx-auto"
            >
              <span className="text-white text-xl md:text-3xl font-bold text-center block mb-6">
                Plan Your Adventure
              </span>

              <form className="space-y-7">
                {/* Destination */}
                <div>
                  <label className="block text-white font-semibold text-lg mb-3">
                    Destination
                  </label>

                  <div className="relative">
                    <select className="w-full h-[60px] bg-transparent border-2 border-gray-600 rounded-2xl px-6 text-white appearance-none outline-none focus:border-[#0EA5E9] transition-all duration-300">
                      <option className="text-black">
                        Choose your destination
                      </option>
                      <option className="text-black">Dubai</option>
                      <option className="text-black">Paris</option>
                      <option className="text-black">Bali</option>
                      <option className="text-black">Maldives</option>
                    </select>

                    <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold text-lg mb-3">
                      Departure Date
                    </label>

                    <div className="relative">
                      <input
                        type="date"
                        className="w-full h-[60px] bg-transparent border-2 border-gray-600 rounded-2xl px-6 text-white outline-none focus:border-[#0EA5E9] transition-all duration-300"
                      />

                      <FaCalendarAlt className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-semibold text-lg mb-3">
                      Return Date
                    </label>

                    <div className="relative">
                      <input
                        type="date"
                        className="w-full h-[60px] bg-transparent border-2 border-gray-600 rounded-2xl px-6 text-white outline-none focus:border-[#0EA5E9] transition-all duration-300"
                      />

                      <FaCalendarAlt className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold text-lg mb-3">
                      Adults
                    </label>

                    <div className="relative">
                      <select className="w-full h-[60px] bg-transparent border-2 border-gray-600 rounded-2xl px-6 text-white appearance-none outline-none focus:border-[#0EA5E9] transition-all duration-300">
                        <option className="text-black">1 Adult</option>
                        <option className="text-black">2 Adults</option>
                        <option className="text-black">3 Adults</option>
                        <option className="text-black">4 Adults</option>
                      </select>

                      <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-semibold text-lg mb-3">
                      Children
                    </label>

                    <div className="relative">
                      <select className="w-full h-[60px] bg-transparent border-2 border-gray-600 rounded-2xl px-6 text-white appearance-none outline-none focus:border-[#0EA5E9] transition-all duration-300">
                        <option className="text-black">No Children</option>
                        <option className="text-black">1 Child</option>
                        <option className="text-black">2 Children</option>
                        <option className="text-black">3 Children</option>
                      </select>

                      <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold text-lg mb-3">
                    Tour Type
                  </label>

                  <div className="relative">
                    <select className="w-full h-[60px] bg-transparent border-2 border-gray-600 rounded-2xl px-6 text-white appearance-none outline-none focus:border-[#0EA5E9] transition-all duration-300">
                      <option className="text-black">Select tour type</option>
                      <option className="text-black">Adventure Tour</option>
                      <option className="text-black">Family Tour</option>
                      <option className="text-black">Luxury Tour</option>
                      <option className="text-black">Honeymoon Tour</option>
                    </select>

                    <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <button className="button w-[100%]">Find Your Perfect Trip</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
