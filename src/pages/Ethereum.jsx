import React from "react";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiShield,
  FiZap,
  FiLayers,
} from "react-icons/fi";

function Ethereum() {
  return (
    <main className="pt-[88px] bg-white text-[#151515]">

      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-[#f5faf7]">

        <div className="absolute -top-32 -right-32 w-[450px] h-[450px] bg-[#1F8F5F]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-[400px] h-[400px] bg-[#1F8F5F]/5 rounded-full blur-3xl" />

        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-24 lg:py-32">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}

            <div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-[#1F8F5F] text-sm font-semibold mb-7 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#1F8F5F]" />
                Blockchain Development
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
                Ethereum
                <span className="block text-[#1F8F5F]">
                  Development
              </span>
              </h1>

              <p className="mt-7 text-lg leading-8 text-gray-600 max-w-xl">
                Build secure, scalable and high-performance decentralized
                applications with powerful Ethereum blockchain technology.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <button className="inline-flex items-center gap-2 bg-[#1F8F5F] hover:bg-[#17764D] text-white px-7 py-4 rounded-full font-semibold transition">
                  Start Your Project
                  <FiArrowUpRight size={18} />
                </button>

                <button className="px-7 py-4 rounded-full border border-gray-300 hover:border-[#1F8F5F] hover:text-[#1F8F5F] font-semibold transition">
                  Explore Solutions
                </button>

              </div>

            </div>


            {/* RIGHT VISUAL */}

            <div className="relative">

              <div className="relative bg-[#151515] rounded-[32px] p-8 sm:p-10 shadow-2xl overflow-hidden">

                <div className="absolute top-0 right-0 w-52 h-52 bg-[#1F8F5F]/20 rounded-full blur-3xl" />

                <div className="relative">

                  <div className="flex items-center justify-between mb-10">

                    <span className="text-white/60 text-sm">
                      Ethereum Network
                    </span>

                    <span className="px-3 py-1 rounded-full bg-[#1F8F5F]/20 text-[#65d59b] text-xs font-semibold">
                      ACTIVE
                    </span>

                  </div>

                  <div className="w-28 h-28 mx-auto rounded-full border border-white/10 bg-white/5 flex items-center justify-center">

                    <div className="text-6xl text-white font-bold">
                      Ξ
                    </div>

                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-10">

                    <div className="bg-white/5 rounded-2xl p-5">
                      <p className="text-white/50 text-xs">
                        Smart Contracts
                      </p>
                      <p className="text-white text-xl font-bold mt-2">
                        Secure
                      </p>
                    </div>

                    <div className="bg-white/5 rounded-2xl p-5">
                      <p className="text-white/50 text-xs">
                        Infrastructure
                      </p>
                      <p className="text-white text-xl font-bold mt-2">
                        Scalable
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="max-w-[1200px] mx-auto px-6 py-24 text-center">

        <p className="text-[#1F8F5F] font-semibold uppercase tracking-[3px] text-sm">
          Ethereum Solutions
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold mt-4">
          Build the future on Ethereum
        </h2>

        <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-lg leading-8">
          From smart contracts and decentralized applications to complete
          blockchain ecosystems, our Ethereum development solutions help
          businesses turn innovative ideas into reliable products.
        </p>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="bg-[#f7f9f8] py-24">

        <div className="max-w-[1200px] mx-auto px-6">

          <div className="text-center mb-14">

            <p className="text-[#1F8F5F] font-semibold uppercase tracking-[3px] text-sm">
              What We Build
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold mt-4">
              Powerful Ethereum solutions
            </h2>

          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                icon: FiShield,
                title: "Smart Contracts",
                text: "Secure and reliable smart contracts designed for your business requirements.",
              },
              {
                icon: FiLayers,
                title: "DApps",
                text: "Decentralized applications with intuitive and modern user experiences.",
              },
              {
                icon: FiZap,
                title: "DeFi Solutions",
                text: "Build innovative decentralized finance products and ecosystems.",
              },
              {
                icon: FiCheckCircle,
                title: "Web3 Integration",
                text: "Connect your existing products with modern Web3 infrastructure.",
              },
            ].map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl p-7 border border-gray-100 hover:-translate-y-2 hover:shadow-xl transition duration-300"
                >

                  <div className="w-12 h-12 rounded-2xl bg-[#1F8F5F]/10 flex items-center justify-center text-[#1F8F5F]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-xl font-bold mt-6">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 mt-3 leading-7 text-sm">
                    {item.text}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ================= WHY US ================= */}

      <section className="max-w-[1200px] mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <p className="text-[#1F8F5F] font-semibold uppercase tracking-[3px] text-sm">
              Why InnoSoft
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold mt-4 leading-tight">
              Ethereum development
              <span className="text-[#1F8F5F]">
                {" "}built for scale.
              </span>
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              We combine blockchain expertise, modern development practices
              and product-focused thinking to create Ethereum solutions that
              are secure, scalable and ready for real-world users.
            </p>

          </div>


          <div className="space-y-4">

            {[
              "Experienced blockchain development team",
              "Secure smart contract architecture",
              "Scalable Web3 infrastructure",
              "Modern and responsive interfaces",
              "End-to-end product development",
            ].map((item) => (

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


      {/* ================= CTA ================= */}

      <section className="px-6 pb-24">

        <div className="max-w-[1200px] mx-auto bg-[#151515] rounded-[32px] px-8 sm:px-14 py-16 text-center relative overflow-hidden">

          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#1F8F5F]/30 rounded-full blur-3xl" />

          <div className="relative">

            <p className="text-[#65d59b] font-semibold">
              Ready to build?
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mt-4">
              Bring your Ethereum idea to life.
            </h2>

            <p className="text-white/60 max-w-2xl mx-auto mt-5 leading-7">
              Let's create a secure and scalable blockchain product that
              turns your idea into a real-world solution.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-8 bg-[#1F8F5F] hover:bg-[#17764D] text-white px-7 py-4 rounded-full font-semibold transition"
            >
              Talk to Us
              <FiArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Ethereum;
