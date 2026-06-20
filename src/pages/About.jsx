import React from "react";
import {
  FaGlobeAsia,
  FaCompass,
  FaAward,
  FaUsers,
  FaHeartbeat,
  FaRecycle,
  FaSlidersH,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";
import aboutImg from "../assets/about.webp";
import bannerImg from "../assets/banner.webp";
import StatsCounter from "../components/StatsCounter";

const About = () => {
  const data = [
    {
      icon: <FaUsers />,
      title: "Local Partnerships",
      desc: "Direct collaboration with indigenous communities.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Safety First",
      desc: "Comprehensive safety protocols and emergency support.",
    },
    {
      icon: <FaRecycle />,
      title: "Carbon Conscious",
      desc: "Offsetting 150% of travel emissions worldwide.",
    },
    {
      icon: <FaSlidersH />,
      title: "Tailored Itineraries",
      desc: "Adventures designed around your interests.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Flexible Policies",
      desc: "Life happens, we understand and support you.",
    },
    {
      icon: <FaStar />,
      title: "Lifetime Memories",
      desc: "Experiences that transform perspectives forever.",
    },
  ];

  const milestones = [
    {
      year: "2014",
      title: "The Beginning",
      desc: "Three university friends turned their passion for exploration into a mission to share hidden wonders.",
    },
    {
      year: "2017",
      title: "Global Expansion",
      desc: "Established partnerships with local guides across Asia and South America.",
    },
    {
      year: "2020",
      title: "Community Impact",
      desc: "Launched sustainable tourism initiatives supporting local communities.",
    },
    {
      year: "2024",
      title: "Future Forward",
      desc: "Committed to becoming one of the world's most sustainable travel companies.",
    },
  ];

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
            About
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

            <span className="text-white font-medium">About</span>
          </div>
        </div>
      </section>
      <section className="py-10 bg-gradient-to-b from-white to-sky-50 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-0">
          <div
            data-aos="fade-up"
            className="max-w-4xl mx-auto text-center mb-10"
          >
            <span className="px-6 py-2 rounded-full bg-[#0EA5E9]/10 text-[#0EA5E9] font-semibold">
              About Us
            </span>

            <h2 className="text-3xl lg:text-5xl font-black text-[#0F172A] mt-4 leading-tight">
              One Journey At A Time
            </h2>

            <p className="text-[#0F172A] text-xl mt-2 leading-9">
              Creating unforgettable adventures, connecting cultures, and
              inspiring travelers worldwide.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div data-aos="fade-right" className="relative">
              <div className="relative overflow-hidden rounded-[40px]">
                <img
                  src={aboutImg}
                  alt=""
                  className="w-full h-[650px] object-cover hover:scale-110 transition-all duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent"></div>
              </div>

              <div className="absolute top-8 -left-6 bg-white rounded-3xl p-6 shadow-2xl">
                <h3 className="text-5xl font-black text-[#0EA5E9]">50+</h3>
                <p className="text-gray-600">Countries Covered</p>
              </div>

              <div className="absolute bottom-8 -right-6 bg-white rounded-3xl p-6 shadow-2xl">
                <h3 className="text-5xl font-black text-[#F59E0B]">15K+</h3>
                <p className="text-gray-600">Happy Travelers</p>
              </div>
            </div>

            <div data-aos="fade-left">
              <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0EA5E9]/10 text-[#0EA5E9] font-semibold">
                <FaCompass />
                Our Story
              </span>

              <h3 className="text-4xl font-black text-[#0F172A] mt-6 leading-tight">
                Where Passion Meets
                <span className="text-[#0EA5E9]"> Adventure</span>
              </h3>

              <p className="text-gray-600 text-lg leading-9 mt-3">
                What began as a passion for exploration evolved into a global
                travel community dedicated to creating extraordinary
                experiences.
              </p>

              <p className="text-gray-600 text-lg leading-9 mt-3">
                We believe travel is more than visiting destinations — it's
                about discovering cultures, building memories, and finding
                inspiration in every corner of the world.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mt-6">
                <div className="bg-white rounded-3xl p-6 shadow-lg hover:-translate-y-3 transition-all duration-500">
                  <FaGlobeAsia className="text-4xl text-[#0EA5E9]" />
                  <h4 className="font-bold text-xl mt-4">Global Reach</h4>
                  <p className="text-gray-600 mt-2">
                    Explore destinations across continents.
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-lg hover:-translate-y-3 transition-all duration-500">
                  <FaUsers className="text-4xl text-[#F59E0B]" />
                  <h4 className="font-bold text-xl mt-4">Trusted Community</h4>
                  <p className="text-gray-600 mt-2">
                    Thousands of happy travelers worldwide.
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-white rounded-[30px] p-8 shadow-xl border-l-[6px] border-[#0EA5E9]">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#0EA5E9] flex items-center justify-center">
                    <FaAward className="text-white text-2xl" />
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold text-[#0F172A]">
                      Our Vision
                    </h4>

                    <p className="italic text-gray-600 mt-3 text-lg leading-8">
                      "To inspire meaningful journeys that connect people,
                      cultures, and unforgettable memories."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-[#F8FAFC] overflow-hidden">
        <div className="container mx-auto px-4 lg:px-0">
          <div data-aos="fade-up" className="text-center max-w-3xl mx-auto">
            <span className="px-6 py-2 bg-[#0EA5E9]/10 rounded-full text-[#0EA5E9] font-semibold">
              Why Choose Us
            </span>

            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mt-6">
              What Makes Us Different
            </h2>

            <p className="text-gray-600 mt-4 text-lg">
              Six pillars that define every adventure we create.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {data.map((item, index) => (
              <div
                key={index}
                className="group h-[300px] [perspective:1000px]"
                data-aos="zoom-in-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  <div className="absolute inset-0 bg-white rounded-[30px] shadow-lg border border-gray-100 flex flex-col justify-center items-center text-center px-8 [backface-visibility:hidden]">
                    <div className="w-24 h-24 rounded-[25px] bg-[#0EA5E9]/10 flex items-center justify-center text-[#0EA5E9] text-4xl mb-8">
                      {item.icon}
                    </div>

                    <h3 className="text-2xl font-bold text-[#0EA5E9]">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 mt-4 leading-7">{item.desc}</p>
                  </div>

                  <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] text-white flex flex-col justify-center items-center text-center px-8 [transform:rotateY(180deg)] [backface-visibility:hidden] overflow-hidden">
                    <div className="absolute w-56 h-56 bg-white/10 rounded-full -top-10 -right-10 animate-pulse"></div>
                    <div className="absolute w-40 h-40 bg-white/10 rounded-full -bottom-8 -left-8 animate-pulse"></div>

                    <div className="text-6xl mb-6">{item.icon}</div>

                    <h3 className="text-3xl font-bold">{item.title}</h3>

                    <p className="mt-4 leading-8 text-white/90">{item.desc}</p>

                    <button className="button mt-4 !border-white hover:!border-[#0EA5E9]">
                      Explore More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-[#F8FAFC] overflow-hidden">
        <div className="container mx-auto px-4 lg:px-0">
          <div className="text-center mb-20" data-aos="fade-up">
            <span className="px-6 py-2 rounded-full bg-[#0EA5E9]/10 text-[#0EA5E9] font-semibold">
              Our Journey
            </span>

            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mt-5">
              Milestones In Our Adventure
            </h2>

            <p className="text-gray-600 mt-4 text-lg">
              Key moments that shaped who we are today
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#0EA5E9] to-[#0F172A] hidden md:block"></div>

            {milestones.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-20 ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
                data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              >
                <div
                  className={`w-full md:w-[42%] bg-white rounded-[30px] p-8 shadow-lg border border-gray-100 group hover:-translate-y-3 hover:shadow-2xl transition-all duration-500`}
                >
                  <h3 className="text-3xl font-bold text-[#0F172A] group-hover:text-[#0EA5E9] transition-all duration-300">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mt-4 leading-8">{item.desc}</p>

                  <div className="mt-6 w-16 h-1 bg-[#0EA5E9] rounded-full group-hover:w-28 transition-all duration-500"></div>
                </div>

                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#0EA5E9] rounded-full animate-ping opacity-30"></div>

                    <div className="relative w-[100px] h-[100px] rounded-full bg-[#0EA5E9] text-white font-bold text-xl flex items-center justify-center shadow-xl ">
                      {item.year}
                    </div>
                  </div>
                </div>

                <div className="md:hidden absolute -top-10 left-0 bg-[#0EA5E9] text-white px-5 py-2 rounded-full font-semibold">
                  {item.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-20 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-0">
          <div
            data-aos="zoom-in"
            className="relative bg-gradient-to-r from-[#0F172A] via-[#0b2940] to-[#0EA5E9] rounded-[40px] py-16 px-6 md:px-12 overflow-hidden"
          >
            <div className="absolute top-10 left-10 w-28 h-28 bg-white/10 rounded-full animate-bounce"></div>

            <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full animate-pulse"></div>

            <div className="absolute top-1/2 left-1/3 w-20 h-20 border-2 border-white/20 rotate-45 animate-spin-slow"></div>

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <span className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-white font-semibold mb-6">
                ✈️ Limited Time Travel Deals
              </span>

              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                Your Next Adventure Awaits
              </h2>

              <p className="text-white/80 text-lg mt-6 max-w-2xl mx-auto leading-8">
                Join thousands of explorers who trust us to create unforgettable
                journeys, hidden experiences, and memories that last forever.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">
                <button className="px-8 py-4 bg-white text-[#0EA5E9] font-bold rounded-full hover:scale-110 transition-all duration-500 shadow-xl">
                  Explore Destinations
                </button>

                <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-[#0EA5E9] transition-all duration-500">
                  Chat with an Expert
                </button>
              </div>

            <StatsCounter/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
