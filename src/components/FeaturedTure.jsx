import React from "react";
import { FaClock, FaUsers, FaStar, FaArrowRight } from "react-icons/fa";
import img1 from "../assets/tour_img/tour-1.webp";
import img2 from "../assets/tour_img/tour-2.webp";
import img3 from "../assets/tour_img/tour-3.webp";
import img4 from "../assets/tour_img/tour-4.webp";
import img5 from "../assets/tour_img/tour-5.webp";
import img6 from "../assets/tour_img/tour-6.webp";

const FeaturedTure = () => {
  const TourData = [
    {
      image: img1,
      title: "Serene Beach Retreat",
      days: "8 Days",
      people: "Max 6",
      price: "$2,150",
      rating: "4.8",
      reviews: "95",
      badge: "Top Rated",
      tags: ["Maldives", "Seychelles", "Bora Bora"],
    },
    {
      image: img2,
      title: "Arctic Wilderness Expedition",
      days: "10 Days",
      people: "Max 8",
      price: "$5,700",
      rating: "4.9",
      reviews: "55",
      badge: "Only 3 Spots",
      tags: ["Greenland", "Iceland", "Norway"],
    },
    {
      image: img3,
      title: "Sahara Desert Discovery",
      days: "5 Days",
      people: "Max 10",
      price: "$1,400",
      rating: "4.9",
      reviews: "72",
      badge: "New Added",
      tags: ["Morocco", "Egypt", "Dubai"],
    },
    {
      image: img4,
      title: "Mediterranean Cruise",
      days: "9 Days",
      people: "Max 15",
      price: "$1,980",
      rating: "4.7",
      reviews: "110",
      badge: "Popular Choice",
      tags: ["Greece", "Croatia", "Italy"],
    },
    {
      image: img5,
      title: "Amazon Rainforest Trek",
      days: "12 Days",
      people: "Max 10",
      price: "$2,650",
      rating: "4.5",
      reviews: "88",
      badge: "Eco Friendly",
      tags: ["Brazil", "Ecuador", "Peru"],
    },
    {
      image: img6,
      title: "Patagonian Adventure",
      days: "14 Days",
      people: "Max 10",
      price: "$3,950",
      rating: "4.9",
      reviews: "60",
      badge: "Adventure",
      tags: ["Argentina", "Chile", "Ushuaia"],
    },
  ];

  return (
    <>
      <section className="pb-15 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-0">

          <div
            data-aos="fade-up"
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <span className="bg-sky-100 text-[#0EA5E9] px-5 py-2 rounded-full font-semibold">
              Featured Tours
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-6">
              Check Our Featured Tours
            </h2>

            <p className="mt-5 text-gray-600 text-lg">
              Discover hand-picked adventures and unforgettable destinations
              across the globe.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {TourData.map((tour, index) => (
              <div
                key={index}
                data-aos="zoom-in-up"
                data-aos-delay={index * 100}
                className="group bg-white rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-4"
              >

                <div className="relative overflow-hidden h-[280px]">
                  <img
                    src={tour.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <span className="absolute left-4 top-4 bg-[#0EA5E9] text-white text-xs px-4 py-2 rounded-full font-semibold">
                    {tour.badge}
                  </span>

                  <span className="absolute right-4 top-4 bg-[#0F172A] text-white px-4 py-2 rounded-xl font-bold">
                    {tour.price}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#0EA5E9] transition-all">
                    {tour.title}
                  </h3>

                  <div className="flex gap-5 mt-4 text-gray-500">
                    <span className="flex items-center gap-2">
                      <FaClock className="text-[#0EA5E9]" />
                      {tour.days}
                    </span>

                    <span className="flex items-center gap-2">
                      <FaUsers className="text-[#0EA5E9]" />
                      {tour.people}
                    </span>
                  </div>

                  <p className="mt-5 text-gray-600 leading-7">
                    Explore breathtaking landscapes and create unforgettable
                    memories on this journey.
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {tour.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-sky-100 text-[#0EA5E9] text-xs px-3 py-2 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-8">
                    <button className="button !text-[#0EA5E9] hover:!text-white !flex items-center gap-2">
                      Book Now
                      <FaArrowRight className="group-hover/btn translate-x-1 transition-all" />
                    </button>

                    <div className="flex items-center gap-1">
                      <FaStar className="text-[#F59E0B]" />
                      <FaStar className="text-[#F59E0B]" />
                      <FaStar className="text-[#F59E0B]" />
                      <FaStar className="text-[#F59E0B]" />
                      <FaStar className="text-[#F59E0B]" />

                      <span className="ml-2 text-gray-600">
                        {tour.rating} ({tour.reviews})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}

          <div data-aos="fade-up" className="text-center mt-16">
            <button className="button !text-[#0EA5E9] hover:!text-white">
              View All Tours
            </button>
          </div>
        </div>
      </section>{" "}
    </>
  );
};

export default FeaturedTure;
