import React from "react";
import {
  FaUsers,
  FaShieldAlt,
  FaMoneyBillWave,
  FaHeadset,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaUsers />,
      title: "Local Experts",
      desc: "Our experienced local guides help you discover hidden gems and authentic travel experiences.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Safe & Secure",
      desc: "Travel confidently with trusted bookings, secure payments, and dedicated assistance.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Best Prices",
      desc: "Get the most competitive prices and exclusive deals for your dream vacations.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      desc: "Our support team is available around the clock to assist you whenever needed.",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Global Destinations",
      desc: "Explore hundreds of breathtaking destinations across the world with ease.",
    },
    {
      icon: <FaStar />,
      title: "Premium Experience",
      desc: "Enjoy luxury accommodations, personalized itineraries, and unforgettable memories.",
    },
  ];

  return (
    <section className="pb-16 bg-gradient-to-b from-white via-sky-50 to-white">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div data-aos="fade-up" className="text-center max-w-3xl mx-auto mb-10 lg:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A]">
           Why Choose Us for Your Next Adventure
          </h2>
          <p className="mt-3 lg:mt-5 text-gray-600 text-lg">
            Premium travel experiences designed with safety, comfort and adventure in mind.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {features.map((item, index) => (
            <div
              key={index}
              data-aos="zoom-in-up"
              data-aos-delay={index * 80}
              className="group relative p-[2px] rounded-3xl bg-gradient-to-r from-[#0EA5E9] via-transparent to-[#F59E0B] hover:scale-[1.05] transition-all duration-500"
            >
              {/* Card */}
              <div className="relative h-full bg-white rounded-3xl p-10 overflow-hidden shadow-md">

                {/* Glow effect blob */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-sky-200 blur-3xl opacity-40 group-hover:opacity-70 transition"></div>

                {/* Floating icon container */}
                <div className="w-20 h-20 mx-auto flex items-center justify-center text-3xl rounded-2xl bg-sky-100 text-[#0EA5E9] group-hover:bg-[#0EA5E9] group-hover:text-white transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 shadow-lg">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold text-[#0F172A] group-hover:text-[#0EA5E9] transition">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-gray-600 leading-7">
                  {item.desc}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Features;