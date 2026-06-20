import React from "react";
import { motion } from "framer-motion";
import AboutImg from "../assets/showcase-8.webp";

const About = () => {
  const stats = [
    {
      number: "1200",
      title: "Happy Travelers",
    },
    {
      number: "85",
      title: "Countries Covered",
    },
    {
      number: "15",
      title: "Years Experience",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-0">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            data-aos="fade-right"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="!text-[#0F172A] text-3xl lg:text-4xl font-bold leading-tight">
              Explore the World with Confidence
            </h2>

            <p className="mt-8 text-gray-600 text-lg leading-relaxed">
              Discover unforgettable destinations, curated travel experiences,
              and personalized journeys designed for every explorer. We help
              travelers create lifelong memories through seamless adventures
              around the globe.
            </p>

            <p className="mt-8 text-gray-600 text-lg leading-relaxed">
              Whether you're seeking luxury escapes, cultural discoveries,
              adventure tours, or family vacations, our travel experts ensure
              every trip is extraordinary from start to finish.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-14">

              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="text-center md:text-left"
                >
                  <h3 className="text-5xl font-bold text-[#0EA5E9]">
                    {item.number}
                  </h3>

                  <p className="mt-2 text-gray-600 font-medium">
                    {item.title}
                  </p>
                </motion.div>
              ))}

            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            data-aos="fade-left"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src={AboutImg}
              alt="Travel"
              className="w-full h-[300px] md:h-[450px] lg:h-[520px] object-cover rounded-[30px] shadow-2xl"
            />

            {/* Experience Card */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute bottom-6 left-6 md:bottom-8 md:left-8 bg-[#0EA5E9] text-white rounded-3xl px-8 py-8 shadow-2xl"
            >
              <h3 className="text-4xl md:text-5xl font-bold">
                15+
              </h3>

              <p className="mt-2 text-lg font-medium">
                Years of Excellence
              </p>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;