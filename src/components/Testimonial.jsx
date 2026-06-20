import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

import user1 from "../assets/testimonial/testi-1.webp";
import user2 from "../assets/testimonial/testi-2.webp";
import user3 from "../assets/testimonial/testi-3.webp";
import user4 from "../assets/testimonial/testi-4.webp";

const Testimonial = () => {
  const testimonials = [
    {
      image: user1,
      name: "Matt Brandon",
      role: "Traveler",
      review:
        "Our trip was absolutely amazing. Everything was perfectly organized and the destinations were breathtaking.",
    },
    {
      image: user2,
      name: "John Larson",
      role: "Adventure Explorer",
      review:
        "Excellent service, professional guides, and unforgettable memories. Highly recommended!",
    },
    {
      image: user3,
      name: "Saul Goodman",
      role: "Photographer",
      review:
        "The best travel experience I've ever had. Every detail was handled professionally.",
    },
    {
      image: user4,
      name: "Emma Watson",
      role: "Travel Blogger",
      review:
        "From booking to the final destination, everything was smooth and stress-free.",
    },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-0">

        <div
          data-aos="fade-up"
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-sky-100 text-[#0EA5E9] font-semibold">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-5">
            What Our Customers{" "}
            <span className="text-[#0EA5E9]">
              Are Saying
            </span>
          </h2>
        </div>

        {/* Slider */}

        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div
                data-aos="zoom-in"
                className="group mb-14"
              >
                {/* Review Box */}

                <div className="relative bg-slate-50 rounded-3xl p-8 text-center shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <FaQuoteLeft className="text-4xl text-[#0EA5E9]/40 mx-auto mb-5" />

                  <p className="text-gray-600 leading-8 italic">
                    {item.review}
                  </p>

                  {/* Triangle */}

                  <div className="absolute left-1/2 -bottom-5 -translate-x-1/2 w-10 h-10 bg-slate-50 rotate-45"></div>
                </div>

                {/* User */}

                <div className="text-center mt-12">
                  <img
                    src={item.image}
                    alt=""
                    className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow-lg group-hover:scale-110 transition-all duration-500"
                  />

                  <h3 className="text-2xl font-bold text-[#0F172A] mt-5">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonial;