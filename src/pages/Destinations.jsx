import React, { useState } from "react";
import bannerImg from "../assets/banner.webp";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "../assets/pages/destinations/img-1.webp";
import img2 from "../assets/pages/destinations/img-2.webp";
import img3 from "../assets/pages/destinations/img-3.webp";
import img4 from "../assets/pages/destinations/img-4.webp";
import img5 from "../assets/pages/destinations/img-5.webp";
import img6 from "../assets/pages/destinations/img-6.webp";
import img7 from "../assets/pages/destinations/img-7.webp";
import img8 from "../assets/pages/destinations/img-8.webp";
import img9 from "../assets/pages/destinations/img-9.webp";
import img10 from "../assets/pages/destinations/img-10.webp";

const destinations = [
  {
    id: 1,
    title: "Maldives",
    category: "Tropical",
    image: img1,
    tours: "15 Escapes",
    price: "$2,450",
    tag: "Elysian",
  },
  {
    id: 2,
    title: "Rome, Italy",
    category: "Heritage",
    image: img2,
    tours: "18 Excursions",
    price: "$1,320",
    tag: "Historic",
  },
  {
    id: 3,
    title: "Swiss Alps",
    category: "Alpine",
    image: img3,
    tours: "10 Treks",
    price: "$1,980",
    tag: "Alpine",
  },
  {
    id: 4,
    title: "Costa Rica",
    category: "Tropical",
    image: img4,
    tours: "14 Expeditions",
    price: "$1,650",
    tag: "Eco Venture",
  },
  {
    id: 5,
    title: "Dubai, UAE",
    category: "Cityscapes",
    image: img5,
    tours: "20 Journeys",
    price: "$1,470",
    tag: "Cosmopolitan",
  },
  {
    id: 6,
    title: "Amalfi Coast",
    category: "Seaside",
    image: img6,
    tours: "13 Getaways",
    price: "$1,850",
    tag: "Enchanting",
  },
  {
    id: 7,
    title: "Thailand",
    category: "Tropical",
    image: img7,
    tours: "22 Packages",
    price: "$1,100",
    tag: "Vibrant",
  },
  {
    id: 8,
    title: "Nepal Himalayas",
    category: "Alpine",
    image: img8,
    tours: "8 Quests",
    price: "$2,300",
    tag: "Ascent",
  },
  {
    id: 9,
    title: "Egypt",
    category: "Heritage",
    image: img9,
    tours: "16 Expeditions",
    price: "$1,750",
    tag: "Timeless",
  },
  {
    id: 10,
    title: "Singapore",
    category: "Heritage",
    image: img9,
    tours: "17 Adventures",
    price: "$1,399",
    tag: "Timeless",
  },
];

const filters = [
  "All",
  "Tropical",
  "Alpine",
  "Cityscapes",
  "Heritage",
  "Seaside",
];

const Destinations = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredData =
    activeFilter === "All"
      ? destinations
      : destinations.filter((item) => item.category === activeFilter);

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
            Destinations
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

            <span className="text-white font-medium">Destinations</span>
          </div>
        </div>
      </section>
      <section className="py-10 overflow-hidden bg-white">
        <div className="container mx-auto px-4 lg:px-0">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-5xl font-black text-[#0F172A]">
              Uncover Captivating Travel Experiences
            </h2>

            <p className="text-gray-600 mt-5 leading-8">
              From bustling cities to tropical escapes and mountain adventures,
              discover destinations crafted for unforgettable journeys.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto scrollbar-hide">
            <div className="flex md:justify-center gap-4 min-w-max pb-2">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveFilter(item)}
                  className={`relative px-10 py-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 hover:bg-[#0EA5E9] hover:text-white hover:border-transparent
                ${
                  activeFilter === item
                    ? "text-white"
                    : "border border-gray-300 text-[#0F172A]"
                }`}
                >
                  {activeFilter === item && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-[#0EA5E9] rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10">{item}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cards */}

          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredData.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{
                    opacity: 0,
                    scale: 0.8,
                    y: 60,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    y: -50,
                  }}
                  transition={{
                    duration: 0.5,
                  }}
                  className="group relative overflow-hidden rounded-[30px] h-[450px] cursor-pointer"
                >
                  {/* Image */}

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                  {/* Tag */}

                  <div className="absolute top-5 right-5">
                    <span className="bg-[#0EA5E9] text-white text-xs px-4 py-2 rounded-full uppercase font-semibold">
                      {item.tag}
                    </span>
                  </div>

                  {/* Hover Glow */}

                  <div className="absolute inset-0 bg-[#0EA5E9]/20 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                  {/* Content */}

                  <div className="absolute bottom-0 left-0 p-6 w-full z-10">
                    <h3 className="text-3xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="text-white/80 mt-3 text-sm leading-6">
                      Explore breathtaking landscapes and unforgettable
                      experiences.
                    </p>

                    <div className="flex items-center justify-between mt-5">
                      <span className="text-white/80">{item.tours}</span>

                      <span className="font-bold text-xl text-[#0EA5E9]">
                        From {item.price}
                      </span>
                    </div>

                    <div className="h-[3px] bg-[#0EA5E9] w-0 group-hover:w-full transition-all duration-700 mt-5"></div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="pb-10 pt-5 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-0">
          <div
            data-aos="zoom-in"
            className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] px-6 md:px-12 py-16 md:py-20"
          >

            <div className="absolute top-0 left-0 w-52 h-52 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

            <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>

            <div className="absolute top-10 right-20 w-24 h-24 border border-white/20 rounded-full animate-bounce"></div>


            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <span className="inline-block px-6 py-3 rounded-full bg-white/20 backdrop-blur-md text-white font-semibold tracking-wider uppercase text-sm">
                Personalized Travel Planning
              </span>

              <h2 className="text-2xl md:text-6xl font-black text-white mt-8 leading-tight">
                Let Our Team Help Curate
                <span className="block text-[#FDE68A]">
                  Your Perfect Expedition
                </span>
              </h2>

              <p className="text-white/90 text-lg leading-8 mt-4 max-w-3xl mx-auto">
                Unsure which destination aligns with your travel aspirations?
                Our experienced travel advisors are ready to create a
                personalized itinerary tailored to your interests, budget, and
                dream experiences.
              </p>


              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-12">
                <button className="group bg-white text-[#0EA5E9] font-bold px-6 py-4 rounded-full hover:scale-105 transition-all duration-500 shadow-xl">
                  Receive Complimentary Consultation
                </button>

                <button className="group border-2 border-white text-white font-bold px-6 py-4 rounded-full hover:bg-white hover:text-[#0EA5E9] transition-all duration-500">
                  Explore All Available Tours
                </button>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Destinations;
