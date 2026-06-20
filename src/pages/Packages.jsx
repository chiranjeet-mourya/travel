import React from "react";
import bannerImg from "../assets/banner.webp";

const Packages = () => {
  return (
    <>
      <section className="relative h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden">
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
          <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-5">
            Packages
          </h1>

          <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            Esse dolorum voluptatum ullam est sint nemo et est ipsa porro
            placeat quibusdam quia assumenda numquam molestias.
          </p>

          <div className="flex items-center justify-center gap-3 mt-8 text-lg">
            <a
              href="/"
              className="text-[#0EA5E9] font-semibold hover:text-[#F59E0B] transition-all duration-300"
            >
              Home
            </a>

            <span className="text-white">/</span>

            <span className="text-white font-medium">Packages</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Packages;
