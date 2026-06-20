import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaChevronRight,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Destinations", path: "/destinations" },
    { name: "Tour Packages", path: "/packages" },
    { name: "Contact", path: "/contact" },
  ];

  const services = [
    {
      name: "Adventure Tours",
      path: "/adventure-tours",
    },
    {
      name: "Luxury Travel",
      path: "/luxury-travel",
    },
    {
      name: "Cruise Trips",
      path: "/cruise-trips",
    },
    {
      name: "Family Vacations",
      path: "/family-vacations",
    },
    {
      name: "Honeymoon Tours",
      path: "/honeymoon-tours",
    },
  ];

  return (
    <footer className="bg-[#0F172A] text-white">
      <div data-aos="fade-up" className="border-b border-white/10">
        <div className="container mx-auto px-4 lg:px-0 py-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-2xl md:text-4xl font-bold block mb-4">
              Join Our Newsletter
            </span>

            <p className="text-gray-300 mb-10 text-lg">
              Subscribe to our newsletter and receive the latest travel news,
              destination guides, exclusive deals, and updates.
            </p>

            <div className="relative max-w-3xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full h-14 md:h-20 rounded-full bg-white/10 backdrop-blur-lg border border-white/10 px-8 pr-40 outline-none text-white placeholder:text-gray-400"
              />

              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0EA5E9] hover:bg-[#0284C7] transition-all duration-300 px-8 md:px-12 h-12 md:h-16 rounded-full font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-0 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div data-aos="fade-up" data-aos-delay="100">
            <Link to="/">
              <h3 className="text-4xl font-bold mb-8">
                Travel<span className="text-[#F59E0B]">Go</span>
              </h3>
            </Link>

            <p className="text-gray-300 leading-8">
              A108 Adam Street
              <br />
              New York, NY 535022
            </p>

            <div className="mt-8 space-y-3">
              <Link to="tel:+1 5589 55488 55">
                <span className="font-bold">Phone:</span> +1 5589 55488 55
              </Link>
              <br />
              <Link to="milto:info@travelgo.com">
                <span className="font-bold">Email:</span> info@travelgo.com
              </Link>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-2xl font-bold mb-8">Useful Links</h3>

            <ul className="space-y-5">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-3 text-gray-300 hover:text-[#0EA5E9] transition-all duration-300"
                  >
                    <FaChevronRight className="text-[#0EA5E9] group-hover:translate-x-2 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-all duration-300">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-2xl font-bold mb-8">Our Services</h3>

            <ul className="space-y-5">
              {services.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-3 text-gray-300 hover:text-[#0EA5E9] transition-all duration-300"
                  >
                    <FaChevronRight className="text-[#0EA5E9] group-hover:translate-x-2 transition-all duration-300" />

                    <span className="group-hover:translate-x-1 transition-all duration-300">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="400">
            <h3 className="text-2xl font-bold mb-8">Follow Us</h3>

            <p className="text-gray-300 leading-8 mb-8">
              Follow our social channels for travel inspiration, destination
              updates, and exclusive offers.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#0EA5E9] hover:border-[#0EA5E9] transition-all duration-300"
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#0EA5E9] hover:border-[#0EA5E9] transition-all duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#0EA5E9] hover:border-[#0EA5E9] transition-all duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#0EA5E9] hover:border-[#0EA5E9] transition-all duration-300"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-white">TravelGo</span>. All Rights
            Reserved. Designed with ❤️{" "}
            <span className="text-[#0EA5E9]">Chiranjeet Mourya</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
