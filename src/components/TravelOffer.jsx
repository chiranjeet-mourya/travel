import React from "react";
import {
  FaMapMarkerAlt,
  FaAward,
  FaHeart,
  FaEnvelopeOpenText,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import travelImg from "../assets/showcase-3.webp";

const TravelOffer = () => {
  return (
    <section className="py-20 bg-[#f2f8f9] overflow-hidden">
      <div className="container mx-auto px-4 lg:px-0">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div data-aos="fade-right">
            <span className="inline-block bg-[#0EA5E9] text-white px-5 py-2 rounded-full text-sm font-semibold">
              LIMITED TIME OFFER
            </span>

            <h2 className="text-4xl md:text-6xl font-bold text-[#0F172A] mt-6 leading-tight">
              Discover Your Next Adventure
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-8 max-w-xl">
              Unlock incredible destinations with our specially curated travel
              packages. From exotic beaches to mountain peaks, your perfect
              getaway awaits.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <button className="button !text-[#0EA5E9] hover:!text-white">
                Explore Now
              </button>

              <button className="button !text-[#0EA5E9] hover:!text-white">
                View Deals
              </button>
            </div>

            <div className="bg-white shadow-md rounded-2xl p-5 mt-8 max-w-lg border-l-4 border-[#0EA5E9]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-gray-500">Need help choosing?</span>

                <Link to="tel:9999999999" className="flex items-center gap-2 text-[#0EA5E9] font-semibold">
                  <FaPhoneAlt />
                  +91 9999999999
                </Link>
              </div>
            </div>
          </div>


          <div
            data-aos="fade-left"
            className="relative overflow-hidden rounded-[30px] group"
          >
            <img
              src={travelImg}
              alt=""
              className="w-full h-[550px] object-cover group-hover:scale-110 transition-all duration-700"
            />

            <div className="absolute inset-0 bg-black/20"></div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <div>
                <h3 className="text-4xl font-bold text-white">500+</h3>
                <p className="text-white">Destinations</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-white">10K+</h3>
                <p className="text-white">Happy Travelers</p>
              </div>
            </div>
          </div>
        </div>

        <div
          data-aos="zoom-in"
          className="bg-white rounded-[35px] p-8 md:p-12 shadow mt-20"
        >
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-3xl bg-[#0EA5E9] flex items-center justify-center text-white text-3xl">
                <FaEnvelopeOpenText />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#0F172A]">
                  Stay in the Loop
                </h3>

                <p className="text-gray-600 mt-2">
                  Get exclusive travel deals delivered to your inbox.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto mt-10">
            <div className="flex overflow-hidden rounded-full border border-gray-200">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-5 outline-none"
              />

              <button className="bg-[#0EA5E9] text-white px-8 hover:bg-sky-600 transition-all">
                <FaArrowRight />
              </button>
            </div>

            <p className="text-center text-gray-500 text-sm mt-4">
              We protect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Features */}

        <div className="text-center mt-24">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A]">
            Why Choose Our Adventures
          </h2>

          <p className="text-gray-600 mt-4">
            Experience the difference with our premium travel services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: <FaMapMarkerAlt />,
              title: "Handpicked Destinations",
              desc: "Every destination is carefully selected by travel experts for unforgettable experiences.",
            },
            {
              icon: <FaAward />,
              title: "Award Winning Service",
              desc: "Trusted by thousands of travelers with exceptional service and support.",
            },
            {
              icon: <FaHeart />,
              title: "Personalized Care",
              desc: "Customized travel plans designed around your interests and preferences.",
            },
          ].map((item, index) => (
            <div
              key={index}
              data-aos="zoom-in-up"
              data-aos-delay={index * 150}
              className="group relative overflow-hidden rounded-[30px] bg-white p-8 shadow transition-all duration-700 hover:-translate-y-5"
            >

              <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#0EA5E9] to-[#F59E0B] transition-all duration-700 group-hover:w-full"></div>

              {/* Background Circle */}

              <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-[#0EA5E9]/10 scale-0 group-hover:scale-100 transition-all duration-700"></div>

              {/* Icon */}

              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto rounded-[25px] bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center text-white text-4xl shadow-xl transition-all duration-700 group-hover:rotate-[360deg] group-hover:scale-110">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold text-[#0F172A] text-center mt-8 group-hover:text-[#0EA5E9] transition-all duration-500">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-center leading-7 mt-4">
                  {item.desc}
                </p>

                {/* Hover Button */}

                <div className="mt-6 flex justify-center">
                  <button className="translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 bg-[#0EA5E9] text-white px-6 py-3 rounded-full">
                    Explore More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelOffer;
