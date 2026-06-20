import React, { useState } from "react";
import {
  FaChevronDown,
  FaMountain,
  FaGem,
  FaUsers,
  FaUmbrellaBeach,
  FaCity,
  FaGlobeAsia,
  FaStar,
} from "react-icons/fa";
import bannerImg from "../assets/banner.webp";
import { motion, AnimatePresence } from "framer-motion";
import { FaClock } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

import img1 from "../assets/pages/tour/tour-1.webp";
import img2 from "../assets/pages/tour/tour-2.webp";
import img3 from "../assets/pages/tour/tour-3.webp";
import img4 from "../assets/pages/tour/tour-4.webp";
import img5 from "../assets/pages/tour/tour-5.webp";
import img6 from "../assets/pages/tour/tour-6.webp";
import img7 from "../assets/pages/tour/tour-7.webp";
import img8 from "../assets/pages/tour/tour-8.webp";

import tour1 from "../assets/pages/tour/tour-img-1.webp";
import tour2 from "../assets/pages/tour/tour-img-2.webp";
import tour3 from "../assets/pages/tour/tour-img-3.webp";
import tour4 from "../assets/pages/tour/tour-img-4.webp";
import tour5 from "../assets/pages/tour/tour-img-5.webp";
import tour6 from "../assets/pages/tour/tour-img-6.webp";

const tours = [
  {
    id: 1,
    title: "Costa Rica Eco Adventure",
    image: img1,
    badge: "Adventure",
    days: "6 Days",
    price: "$749",
  },
  {
    id: 2,
    title: "Greek Islands Hopping",
    image: img2,
    badge: "Summer Special",
    days: "11 Days",
    price: "$1399",
  },
  {
    id: 3,
    title: "Patagonia Wilderness Trek",
    image: img3,
    badge: "Extreme",
    days: "12 Days",
    price: "$2299",
  },
  {
    id: 4,
    title: "Swiss Alps Escape",
    image: img4,
    badge: "Luxury",
    days: "8 Days",
    price: "$1899",
  },
  {
    id: 5,
    title: "Dubai Luxury Tour",
    image: img5,
    badge: "Premium",
    days: "5 Days",
    price: "$999",
  },
  {
    id: 6,
    title: "Thailand Explorer",
    image: img6,
    badge: "Popular",
    days: "9 Days",
    price: "$1199",
  },
  {
    id: 7,
    title: "Singapore Discovery",
    image: img7,
    badge: "Family",
    days: "7 Days",
    price: "$1299",
  },
  {
    id: 8,
    title: "Nepal Himalayas Trek",
    image: img8,
    badge: "Trending",
    days: "10 Days",
    price: "$1599",
  },
];

const categories = [
  {
    name: "Adventure",
    icon: <FaMountain />,
  },
  {
    name: "Luxury",
    icon: <FaGem />,
  },
  {
    name: "Family",
    icon: <FaUsers />,
  },
  {
    name: "Beach",
    icon: <FaUmbrellaBeach />,
  },
  {
    name: "City",
    icon: <FaCity />,
  },
  {
    name: "Cultural",
    icon: <FaGlobeAsia />,
  },
];

const Alltours = [
  {
    id: 1,
    category: "Adventure",
    title: "Swiss Alps Escape",
    image: tour1,
    price: "$749",
    rating: "4.9",
    days: "6 Days",
  },
  {
    id: 2,
    category: "Luxury",
    title: "Dubai Royal Tour",
    image: tour2,
    price: "$1299",
    rating: "4.8",
    days: "8 Days",
  },
  {
    id: 3,
    category: "Family",
    title: "Singapore Family Fun",
    image: tour3,
    price: "$999",
    rating: "4.7",
    days: "7 Days",
  },
  {
    id: 4,
    category: "Beach",
    title: "Maldives Paradise",
    image: tour4,
    price: "$1599",
    rating: "5.0",
    days: "5 Days",
  },
  {
    id: 5,
    category: "City",
    title: "Paris Discovery",
    image: tour5,
    price: "$1199",
    rating: "4.9",
    days: "9 Days",
  },
  {
    id: 6,
    category: "Cultural",
    title: "Thailand Heritage",
    image: tour6,
    price: "$899",
    rating: "4.8",
    days: "10 Days",
  },
];

const Tour = () => {
  const [active, setActive] = useState("All");

  const filteredTours =
    active === "All" ? Alltours : Alltours.filter((item) => item.category === active);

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
            Tours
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

            <span className="text-white font-medium">Tours</span>
          </div>
        </div>
      </section>
      <section className="py-10">
        <div className="container mx-auto px-4 lg:px-0">
          <div data-aos="fade-up" className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#0F172A]">
              Find Your Perfect Tour
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8 max-w-4xl mx-auto">
              Discover unforgettable travel experiences with our curated
              collection of tours. Explore by destination, travel style, or date
              to find the adventure that's perfect for you.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="200"
            className="bg-white rounded-[35px] shadow-xl p-6 md:p-10 mt-16"
          >
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
              <div className="group relative">
                <select className="w-full h-[60px] rounded-2xl border border-gray-300 bg-white px-6 text-xl font-medium text-[#0F172A] appearance-none outline-none focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#0EA5E9]/20 transition-all duration-300">
                  <option>Select Destination</option>
                  <option>Maldives</option>
                  <option>Dubai</option>
                  <option>Thailand</option>
                  <option>Switzerland</option>
                </select>

                <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>

              <div className="group relative">
                <select className="w-full h-[60px] rounded-2xl border border-gray-300 bg-white px-6 text-xl font-medium text-[#0F172A] appearance-none outline-none focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#0EA5E9]/20 transition-all duration-300">
                  <option>Tour Type</option>
                  <option>Adventure</option>
                  <option>Luxury</option>
                  <option>Family</option>
                  <option>Honeymoon</option>
                </select>

                <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>

              <div className="group relative">
                <select className="w-full h-[60px] rounded-2xl border border-gray-300 bg-white px-6 text-xl font-medium text-[#0F172A] appearance-none outline-none focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#0EA5E9]/20 transition-all duration-300">
                  <option>Duration</option>
                  <option>1-3 Days</option>
                  <option>4-7 Days</option>
                  <option>8-15 Days</option>
                  <option>15+ Days</option>
                </select>

                <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>

              <div className="group relative">
                <select className="w-full h-[60px] rounded-2xl border border-gray-300 focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#0EA5E9]/20 bg-white px-6 text-xl font-medium text-[#0F172A] appearance-none outline-none transition-all duration-300">
                  <option>Price Range</option>
                  <option>$500 - $1000</option>
                  <option>$1000 - $2000</option>
                  <option>$2000 - $5000</option>
                  <option>$5000+</option>
                </select>

                <FaChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <button className="button mt-5 !flex !items-center !justify-center mx-auto !text-[#0EA5E9] hover:!text-white">
              Search Tours
            </button>
          </div>
        </div>
      </section>
      <section className="py-16 overflow-hidden bg-white">
        <div className="container mx-auto px-4 lg:px-0">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="bg-[#0EA5E9]/10 text-[#0EA5E9] px-5 py-2 rounded-full font-semibold">
              Featured Tours
            </span>

            <h2 className="text-3xl md:text-5xl font-semibold text-[#0F172A] mt-6">
              Explore Amazing Destinations
            </h2>

            <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
              Discover handpicked journeys crafted to create unforgettable
              memories around the globe.
            </p>
          </motion.div>

          {/* Slider */}
          <Swiper
            modules={[Autoplay, Pagination, EffectCoverflow]}
            effect="coverflow"
            centeredSlides={true}
            grabCursor={true}
            loop={true}
            speed={1200}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            coverflowEffect={{
              rotate: 15,
              stretch: 0,
              depth: 180,
              modifier: 1,
              scale: 0.9,
              slideShadows: false,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1.1,
              },
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
            className="featuredSwiper"
          >
            {tours.map((tour) => (
              <SwiperSlide key={tour.id}>
                <motion.div
                  whileHover={{
                    y: -15,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  className="group overflow-hidden rounded-[35px]"
                >
                  <div className="relative h-[550px] overflow-hidden">
                    {/* Image */}
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-125"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

                    {/* Badge */}
                    <div className="absolute top-6 left-6 bg-[#F59E0B] text-white px-5 py-2 rounded-full font-semibold animate-bounce">
                      {tour.badge}
                    </div>

                    {/* Floating Circle */}
                    <div className="absolute top-8 right-8 w-16 h-16 rounded-full bg-white/20 backdrop-blur-lg"></div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 w-full p-8">
                      <h3 className="text-white text-3xl font-black">
                        {tour.title}
                      </h3>

                      <p className="text-white/80 mt-4 leading-7">
                        Explore breathtaking landscapes, unforgettable
                        adventures and cultural experiences.
                      </p>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center gap-2 text-white">
                          <FaClock />
                          <span>{tour.days}</span>
                        </div>

                        <h4 className="text-[#F59E0B] text-3xl font-black">
                          {tour.price}
                        </h4>
                      </div>

                      <button className="w-full mt-6 py-4 rounded-full bg-white text-[#0F172A] font-bold text-lg hover:bg-[#0EA5E9] hover:text-white transition-all duration-500">
                        Explore Tour
                      </button>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      <section className="pb-16 pt-5 overflow-hidden bg-gradient-to-b from-white to-sky-50">
        <div className="container mx-auto px-4 lg:px-0">
          <div className="text-center max-w-4xl mx-auto">
            <span className="px-6 py-2 rounded-full bg-[#0EA5E9]/10 text-[#0EA5E9] font-semibold">
              Discover Experiences
            </span>

            <h2 className="text-3xl lg:text-5xl font-semibold text-[#0F172A] mt-6">
              Browse Tours By Category
            </h2>

            <p className="text-gray-600 mt-6 text-lg leading-8">
              Discover handpicked journeys crafted for explorers, adventurers,
              families and luxury travelers.
            </p>
          </div>

          <div className="grid grid-cols-7 gap-4 mt-14 pb-4 scrollbar-hide overflow-x-auto">
            <button
              onClick={() => setActive("All")}
              className={`flex-shrink-0 px-8 py-4 font-medium transition-all duration-300 ${
                active === "All"
                  ? "bg-[#0EA5E9] text-white"
                  : "hover:text-white hover:bg-[#0EA5E9] bg-[#0EA5E9]/10"
              }`}
            >
              All Tours
            </button>

            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActive(cat.name)}
                className={`flex-shrink-0 flex flex-col items-center gap-3 px-8 py-10 font-medium transition-all duration-300 ${
                  active === cat.name
                    ? "bg-[#0EA5E9] text-white shadow-xl"
                    : "hover:text-white hover:bg-[#0EA5E9] bg-[#0EA5E9]/10"
                }`}
              >
                <span className="text-[30px]">{cat.icon}</span>
                <span className="text-[20px]">{cat.name}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-14"
            >
              {filteredTours.map((tour, index) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -15,
                  }}
                  className="group relative rounded-[25px] overflow-hidden"
                >
                  <div className="relative h-[500px] overflow-hidden">
                    <img
                      src={tour.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-110 duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                    <div className="absolute top-6 right-6 bg-[#F59E0B] text-white px-5 py-3 rounded-full font-bold">
                      {tour.price}
                    </div>

                    <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md text-white px-5 py-2 rounded-full">
                      {tour.category}
                    </div>

                    <div className="absolute bottom-0 p-8 text-white">
                      <h3 className="text-3xl font-black">{tour.title}</h3>

                      <p className="text-white/80 mt-3">
                        Explore unforgettable moments and breathtaking
                        destinations.
                      </p>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center gap-2">
                          <FaClock />
                          {tour.days}
                        </div>

                        <div className="flex items-center gap-2">
                          <FaStar className="text-yellow-400" />
                          {tour.rating}
                        </div>
                      </div>

                      <button className="mt-8 button w-full">
                        Explore Tour
                      </button>
                    </div>
                  </div>

                  <div className="absolute inset-0 rounded-[35px] border border-white/20 pointer-events-none" />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default Tour;
