import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiInstagram,
  FiFacebook,
  FiTwitter,
} from "react-icons/fi";

function Footer() {
  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#0B1712] text-white">

      {/* ================= CTA SECTION ================= */}

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-20">

        <div className="relative overflow-hidden rounded-[30px] bg-[#1F8F5F] px-7 py-12 sm:px-10 lg:px-16 lg:py-16">

          {/* Decorative circles */}

          <div className="absolute -right-20 -top-24 w-[300px] h-[300px] rounded-full border-[45px] border-white/10" />

          <div className="absolute right-20 -bottom-48 w-[300px] h-[300px] rounded-full border-[45px] border-white/10" />

          <div className="relative z-10 max-w-3xl">

            <p className="text-sm uppercase tracking-[3px] font-semibold text-white/70">
              Let's Work Together
            </p>

            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Have a project
              <br />
              in mind?
            </h2>

            <p className="mt-6 max-w-xl text-white/80 text-base sm:text-lg leading-7">
              Let's turn your ideas into powerful digital experiences.
              Get in touch with our team and let's build something
              exceptional together.
            </p>

            <Link
              to="/contact"
              onClick={goTop}
              className="inline-flex items-center gap-3 mt-8 bg-white text-[#123B29] px-6 py-3.5 rounded-full font-semibold hover:bg-[#0B1712] hover:text-white transition-all duration-300"
            >
              Start a Conversation

              <span className="w-8 h-8 rounded-full bg-[#1F8F5F] text-white flex items-center justify-center">
                <FiArrowUpRight size={17} />
              </span>
            </Link>

          </div>

        </div>

      </section>


      {/* ================= MAIN FOOTER ================= */}

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 py-20 border-b border-white/10">


          {/* ================= BRAND ================= */}

          <div>

            <Link
              to="/"
              onClick={goTop}
              className="inline-flex items-center gap-3"
            >

              {/* Logo */}

              <div className="w-11 h-11 rounded-full bg-[#1F8F5F] flex items-center justify-center">
                <span className="text-white text-xl font-bold">
                  I
                </span>
              </div>

              <div className="leading-none">

                <h2 className="text-xl font-bold">
                  INNOSOFT
                </h2>

                <p className="text-[8px] tracking-[4px] text-gray-500 mt-1">
                  GROUP
                </p>

              </div>

            </Link>


            <p className="mt-7 text-gray-400 text-sm leading-7 max-w-sm">
              We create innovative digital solutions that help businesses
              grow, transform and stay ahead in the digital world.
            </p>


            {/* Social Icons */}

            <div className="flex items-center gap-3 mt-7">

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#1F8F5F] hover:text-white hover:border-[#1F8F5F] transition"
              >
                <FiLinkedin size={17} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#1F8F5F] hover:text-white hover:border-[#1F8F5F] transition"
              >
                <FiInstagram size={17} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#1F8F5F] hover:text-white hover:border-[#1F8F5F] transition"
              >
                <FiFacebook size={17} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#1F8F5F] hover:text-white hover:border-[#1F8F5F] transition"
              >
                <FiTwitter size={17} />
              </a>

            </div>

          </div>


          {/* ================= QUICK LINKS ================= */}

          <div>

            <h3 className="text-sm font-semibold uppercase tracking-[2px]">
              Quick Links
            </h3>

            <ul className="mt-7 space-y-4">

              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Services", "/services"],
                ["Portfolio", "/portfolio"],
                ["Blog", "/blog"],
                ["Contact Us", "/contact"],
              ].map(([name, path]) => (

                <li key={name}>

                  <Link
                    to={path}
                    onClick={goTop}
                    className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
                  >

                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#1F8F5F] transition-all duration-300" />

                    {name}

                  </Link>

                </li>

              ))}

            </ul>

          </div>


          {/* ================= SERVICES ================= */}

          <div>

            <h3 className="text-sm font-semibold uppercase tracking-[2px]">
              Services
            </h3>

            <ul className="mt-7 space-y-4">

              {[
                "Web Development",
                "Mobile App Development",
                "Software Development",
                "UI / UX Design",
                "Blockchain Development",
                "Digital Marketing",
              ].map((item) => (

                <li key={item}>

                  <Link
                    to="/services"
                    onClick={goTop}
                    className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition"
                  >

                    <span className="w-0 group-hover:w-3 h-[1px] bg-[#1F8F5F] transition-all duration-300" />

                    {item}

                  </Link>

                </li>

              ))}

            </ul>

          </div>


          {/* ================= CONTACT ================= */}

          <div>

            <h3 className="text-sm font-semibold uppercase tracking-[2px]">
              Contact Us
            </h3>


            <div className="mt-7 space-y-6">


              {/* EMAIL */}

              <a
                href="mailto:info@innosoft-group.com"
                className="flex items-start gap-4 group"
              >

                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center text-[#1F8F5F] group-hover:bg-[#1F8F5F] group-hover:text-white transition">
                  <FiMail size={17} />
                </div>

                <div>

                  <p className="text-xs text-gray-600 uppercase tracking-wider">
                    Email
                  </p>

                  <p className="text-sm text-gray-400 mt-1 group-hover:text-white transition">
                    info@innosoft-group.com
                  </p>

                </div>

              </a>


              {/* PHONE */}

              <a
                href="tel:+910000000000"
                className="flex items-start gap-4 group"
              >

                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center text-[#1F8F5F] group-hover:bg-[#1F8F5F] group-hover:text-white transition">
                  <FiPhone size={17} />
                </div>

                <div>

                  <p className="text-xs text-gray-600 uppercase tracking-wider">
                    Phone
                  </p>

                  <p className="text-sm text-gray-400 mt-1 group-hover:text-white transition">
                    +91 00000 00000
                  </p>

                </div>

              </a>


              {/* LOCATION */}

              <div className="flex items-start gap-4">

                <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center text-[#1F8F5F]">
                  <FiMapPin size={17} />
                </div>

                <div>

                  <p className="text-xs text-gray-600 uppercase tracking-wider">
                    Location
                  </p>

                  <p className="text-sm text-gray-400 mt-1 leading-6">
                    India
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* ================= BOTTOM BAR ================= */}

        <div className="py-7 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-xs text-gray-600">
            © 2026 Innosoft Group. All rights reserved.
          </p>


          <div className="flex items-center gap-6">

            <Link
              to="/privacy-policy"
              onClick={goTop}
              className="text-xs text-gray-600 hover:text-white transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              onClick={goTop}
              className="text-xs text-gray-600 hover:text-white transition"
            >
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;