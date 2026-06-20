import React from "react";
import {
  FaMapMarkerAlt,
  FaStar,
  FaArrowRight,
  FaSuitcase,
} from "react-icons/fa";

import featuredImg from "../assets/destinations/destination-3.webp";
import nepalImg from "../assets/destinations/destination-2.webp";
import peruImg from "../assets/destinations/destination-4.webp";
import kenyaImg from "../assets/destinations/destination-5.webp";

const Destination = () => {
  const destinations = [
    {
      image: nepalImg,
      title: "Mountain Adventure",
      country: "Nepal",
      tours: "16 Tours",
      rating: "4.8",
      price: "$1,420",
      badge: "Best Value",
      description:
        "Breathtaking Himalayan peaks and unforgettable trekking adventures.",
    },
    {
      image: peruImg,
      title: "Cultural Heritage",
      country: "Peru",
      tours: "9 Expeditions",
      rating: "4.7",
      price: "$980",
      badge: "",
      description:
        "Discover ancient civilizations, colorful traditions and landmarks.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-0">
        <div
          data-aos="fade-up"
          className="max-w-4xl mx-auto text-center mb-10"
        >
          <span className="inline-block bg-sky-100 text-[#0EA5E9] px-6 py-2 rounded-full font-semibold">
            FEATURED DESTINATIONS
          </span>

          <h2 className="mt-6 text-2xl md:text-5xl font-bold text-[#0F172A] leading-tight">
            Explore The World's
            <span className="text-[#0EA5E9]"> Hidden Gems</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div
            data-aos="fade-right"
            className="lg:col-span-7"
          >
            <div className="group relative h-[650px] rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src={featuredImg}
                alt=""
                className="w-full h-full object-cover group-hover:scale-110 duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

              <div className="absolute top-0 left-0 w-72 h-72 bg-[#0EA5E9]/20 blur-[120px]"></div>

              <div className="absolute top-8 left-8">
                <span className="bg-[#0EA5E9] text-white px-6 py-3 rounded-full font-semibold">
                  Popular Choice
                </span>
              </div>

              <div className="absolute bottom-10 left-10 right-10 text-white">
                <h3 className="text-4xl md:text-6xl font-bold">
                  Tropical Paradise
                </h3>

                <div className="flex items-center gap-2 mt-4 text-lg">
                  <FaMapMarkerAlt />
                  Maldives
                </div>

                <p className="mt-6 text-gray-200 max-w-xl leading-8">
                  Crystal-clear waters, luxury resorts and unforgettable
                  sunsets await in this tropical dream destination.
                </p>

                <div className="flex flex-wrap gap-4 mt-8">
                  <div className="bg-white/10 backdrop-blur-lg px-5 py-3 rounded-2xl border border-white/20">
                    <span>22 Packages</span>
                  </div>

                  <div className="bg-white/10 backdrop-blur-lg px-5 py-3 rounded-2xl border border-white/20">
                    ⭐ 4.9 (412)
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-gray-300 uppercase text-sm">
                    Starting From
                  </p>

                  <h4 className="text-5xl font-bold text-[#0EA5E9] mt-2">
                    $2,150
                  </h4>
                </div>

                <button className="button !w-[200px] !flex items-center gap-3 mt-6">
                  Explore Now
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </div>

          <div
            data-aos="fade-left"
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {destinations.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="relative overflow-hidden">
                    {item.badge && (
                      <span className="absolute top-4 left-4 z-10 bg-[#F59E0B] text-white text-xs font-bold px-4 py-2 rounded-full">
                        {item.badge}
                      </span>
                    )}

                    <img
                      src={item.image}
                      alt=""
                      className="w-full md:w-[220px] h-[310px] object-cover group-hover:scale-110 duration-700"
                    />
                  </div>

                  <div className="p-6 flex-1">
                    <h3 className="text-2xl font-bold text-[#0F172A]">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-2 text-gray-500">
                      <FaMapMarkerAlt className="text-[#0EA5E9]" />
                      {item.country}
                    </div>

                    <p className="mt-4 text-gray-600 leading-7">
                      {item.description}
                    </p>

                    <div className="flex justify-between items-center mt-6">
                      <div className="flex items-center gap-2">
                        <FaSuitcase className="text-[#0EA5E9]" />
                        <span>{item.tours}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaStar className="text-[#F59E0B]" />
                        {item.rating}
                      </div>

                      <span className="text-[#0EA5E9] font-bold text-xl">
                        {item.price}
                      </span>
                    </div>

                    <button className="mt-6 text-[#0EA5E9] font-semibold flex items-center gap-2 hover:gap-4 duration-300">
                      View Details
                      <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Destination;
