import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiZap,
  FiShield,
  FiLayers,
  FiGlobe,
} from "react-icons/fi";

function Polygon() {
  const solutions = [
    {
      icon: FiZap,
      title: "High Performance",
      text: "Build fast and responsive blockchain applications with Polygon's scalable infrastructure.",
    },
    {
      icon: FiShield,
      title: "Secure Ecosystem",
      text: "Develop reliable Web3 products with security-focused blockchain architecture.",
    },
    {
      icon: FiLayers,
      title: "DApp Development",
      text: "Create powerful decentralized applications tailored to your business goals.",
    },
    {
      icon: FiGlobe,
      title: "Web3 Integration",
      text: "Connect your existing digital products with Polygon-based Web3 solutions.",
    },
  ];

  const benefits = [
    "Scalable Polygon blockchain architecture",
    "Smart contract development and integration",
    "Decentralized application development",
    "Web3 wallet and payment integration",
    "Secure and optimized blockchain solutions",
    "End-to-end product development",
  ];

  return (
    <main className="pt-[88px] bg-white text-[#151515]">

      {/* ========================================================= */}
      {/* HERO */}
      {/* ========================================================= */}

      <section className="relative overflow-hidden bg-[#f5faf7]">

        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#1F8F5F]/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#1F8F5F]/5 blur-3xl" />

        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-24 lg:py-32">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}

            <div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-[#1F8F5F] text-sm font-semibold">

                <span className="w-2 h-2 rounded-full bg-[#1F8F5F]" />

                Blockchain Development

              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mt-7">

                Polygon

                <span className="block text-[#1F8F5F]">
                  Development
                </span>

              </h1>

              <p className="mt-7 text-lg leading-8 text-gray-600 max-w-xl">

                Build scalable, efficient and next-generation Web3 products
                using Polygon blockchain technology.

              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#1F8F5F] hover:bg-[#17764D] text-white px-7 py-4 rounded-full font-semibold transition"
                >
                  Start Your Project
                  <FiArrowUpRight size={18} />
                </Link>

                <a
                  href="#solutions"
                  className="px-7 py-4 rounded-full border border-gray-300 hover:border-[#1F8F5F] hover:text-[#1F8F5F] font-semibold transition"
                >
                  Explore Solutions
                </a>

              </div>

            </div>


            {/* RIGHT VISUAL */}

            <div className="relative">

              <div className="bg-[#151515] rounded-[32px] p-8 sm:p-10 shadow-2xl overflow-hidden relative">

                <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#8247E5]/20 rounded-full blur-3xl" />

                <div className="relative">

                  <div className="flex items-center justify-between">

                    <span className="text-white/60 text-sm">
                      Polygon Network
                    </span>

                    <span className="px-3 py-1 rounded-full bg-[#1F8F5F]/20 text-[#65d59b] text-xs font-semibold">
                      ACTIVE
                    </span>

                  </div>


                  {/* POLYGON ICON */}

                  <div className="w-32 h-32 mx-auto mt-10 rounded-[30px] bg-white/5 border border-white/10 flex items-center justify-center">

                    <div className="relative">

                      <div className="w-20 h-12 border-[7px] border-white rounded-[18px] rotate-[-18deg]" />

                      <div className="absolute -right-7 top-5 w-14 h-9 border-[7px] border-white rounded-[15px] rotate-[-18deg]" />

                    </div>

                  </div>


                  <h3 className="text-white text-center text-2xl font-bold mt-8">
                    Polygon Web3
                  </h3>

                  <p className="text-white/50 text-center text-sm mt-2">
                    Scalable • Fast • Efficient
                  </p>


                  <div className="grid grid-cols-3 gap-3 mt-10">

                    <div className="bg-white/5 rounded-2xl p-4 text-center">
                      <p className="text-white/40 text-xs">
                        Speed
                      </p>
                      <p className="text-white font-bold mt-1">
                        Fast
                      </p>
                    </div>

                    <div className="bg-white/5 rounded-2xl p-4 text-center">
                      <p className="text-white/40 text-xs">
                        Scale
                      </p>
                      <p className="text-white font-bold mt-1">
                        High
                      </p>
                    </div>

                    <div className="bg-white/5 rounded-2xl p-4 text-center">
                      <p className="text-white/40 text-xs">
                        Web3
                      </p>
                      <p className="text-white font-bold mt-1">
                        Ready
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* INTRO */}
      {/* ========================================================= */}

      <section className="max-w-[1200px] mx-auto px-6 py-24 text-center">

        <p className="text-[#1F8F5F] font-semibold uppercase tracking-[3px] text-sm">
          Polygon Solutions
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold mt-4">
          Build scalable Web3 products
        </h2>

        <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-lg leading-8">

          Polygon provides a powerful environment for building decentralized
          applications, digital assets and Web3 ecosystems. We help businesses
          turn blockchain concepts into production-ready solutions.

        </p>

      </section>


      {/* ========================================================= */}
      {/* SOLUTIONS */}
      {/* ========================================================= */}

      <section
        id="solutions"
        className="bg-[#f7f9f8] py-24"
      >

        <div className="max-w-[1200px] mx-auto px-6">

          <div className="text-center mb-14">

            <p className="text-[#1F8F5F] font-semibold uppercase tracking-[3px] text-sm">
              Our Expertise
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold mt-4">
              Polygon development solutions
            </h2>

          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {solutions.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl p-7 border border-gray-100 hover:-translate-y-2 hover:shadow-xl transition duration-300"
                >

                  <div className="w-12 h-12 rounded-2xl bg-[#1F8F5F]/10 flex items-center justify-center text-[#1F8F5F]">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-xl font-bold mt-6">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 mt-3 text-sm leading-7">
                    {item.text}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* WHY POLYGON */}
      {/* ========================================================= */}

      <section className="max-w-[1200px] mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div>

            <p className="text-[#1F8F5F] font-semibold uppercase tracking-[3px] text-sm">
              Why Choose Polygon
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold mt-4 leading-tight">

              Blockchain built for
              <span className="text-[#1F8F5F]">
                {" "}scale.
              </span>

            </h2>

            <p className="text-gray-600 mt-6 leading-8">

              Polygon enables businesses to create efficient blockchain
              applications while maintaining a flexible and scalable Web3
              infrastructure.

            </p>

          </div>


          {/* RIGHT */}

          <div className="space-y-4">

            {benefits.map((item) => (

              <div
                key={item}
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#f7f9f8] border border-gray-100"
              >

                <div className="w-9 h-9 rounded-full bg-[#1F8F5F] text-white flex items-center justify-center shrink-0">
                  <FiCheckCircle size={18} />
                </div>

                <span className="font-medium text-gray-700">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* PROCESS */}
      {/* ========================================================= */}

      <section className="bg-[#151515] py-24">

        <div className="max-w-[1200px] mx-auto px-6">

          <div className="text-center">

            <p className="text-[#65d59b] font-semibold uppercase tracking-[3px] text-sm">
              Our Process
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4">
              From idea to Web3 product
            </h2>

          </div>


          <div className="grid md:grid-cols-3 gap-6 mt-14">

            {[
              {
                number: "01",
                title: "Strategy",
                text: "We understand your business idea and define the right blockchain architecture.",
              },
              {
                number: "02",
                title: "Development",
                text: "Our team develops and integrates the required Polygon blockchain components.",
              },
              {
                number: "03",
                title: "Launch",
                text: "We test, optimize and prepare your product for a reliable production launch.",
              },
            ].map((step) => (

              <div
                key={step.number}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >

                <span className="text-[#65d59b] text-sm font-bold">
                  {step.number}
                </span>

                <h3 className="text-white text-2xl font-bold mt-5">
                  {step.title}
                </h3>

                <p className="text-white/50 leading-7 mt-4">
                  {step.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* CTA */}
      {/* ========================================================= */}

      <section className="px-6 py-24">

        <div className="max-w-[1200px] mx-auto rounded-[32px] bg-[#f5faf7] border border-[#1F8F5F]/10 px-8 sm:px-14 py-16 text-center">

          <p className="text-[#1F8F5F] font-semibold">
            Ready to build?
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mt-4">
            Start your Polygon project
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 mt-5 leading-7">
            Let's build a scalable and future-ready blockchain solution
            designed around your business.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-8 bg-[#1F8F5F] hover:bg-[#17764D] text-white px-7 py-4 rounded-full font-semibold transition"
          >
            Talk to Us
            <FiArrowUpRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Polygon;