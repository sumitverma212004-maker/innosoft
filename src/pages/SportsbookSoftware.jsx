import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiGlobe,
  FiMonitor,
  FiShield,
  FiSmartphone,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi";

const platformFeatures = [
  {
    icon: FiZap,
    title: "High Performance",
    text: "A fast and reliable sportsbook platform built to handle demanding traffic and betting activity.",
  },
  {
    icon: FiTrendingUp,
    title: "Live Betting",
    text: "Deliver real-time in-play betting experiences with dynamic events and markets.",
  },
  {
    icon: FiShield,
    title: "Secure & Reliable",
    text: "Security-focused architecture designed to protect users, transactions and platform operations.",
  },
  {
    icon: FiGlobe,
    title: "Multiple Sports",
    text: "Offer customers a broad selection of sports, competitions and betting opportunities.",
  },
  {
    icon: FiUsers,
    title: "Player Management",
    text: "Manage player accounts, activity, limits, bonuses and transactions from one platform.",
  },
  {
    icon: FiMonitor,
    title: "Advanced Back Office",
    text: "Powerful administration tools give operators complete control over their sportsbook.",
  },
];

const features = [
  "Pre-match betting",
  "Live / in-play betting",
  "Multiple sports",
  "Multiple competitions",
  "Betting markets",
  "Odds management",
  "Risk management",
  "Player management",
  "Bonus management",
  "Payment management",
  "Reports & analytics",
  "Multi-currency support",
];

function SportsbookSoftware() {
  return (
    <main className="bg-white text-[#151515]">

      {/* HERO */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=2400&q=90"
          alt="Sportsbook software"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e] via-[#07150e]/95 to-[#07150e]/40" />

        <div className="relative mx-auto flex min-h-[680px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/40">
              <span>Industries</span>
              <FiChevronRight size={14} />
              <span>Sports Betting</span>
              <FiChevronRight size={14} />
              <span className="text-[#50c681]">
                Sportsbook Software
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Sportsbook Software
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">
              Powerful
              <br />
              <span className="text-[#50c681]">
                Sportsbook
              </span>
              <br />
              Technology
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Build a powerful sports betting business with scalable
              sportsbook software designed for performance, flexibility,
              security and an exceptional player experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Talk to Our Experts
                <FiArrowUpRight />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#43bd76] hover:bg-[#43bd76]"
              >
                Explore Platform
                <FiChevronRight />
              </a>

            </div>

          </div>

        </div>
      </section>


      {/* INTRO */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Sportsbook Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Complete Software
              <br />
              For Modern
              <br />
              <span className="text-[#36a96a]">
                Sports Betting
              </span>
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Our sportsbook software provides the technology required to
              operate a modern online sports betting platform. It combines
              an intuitive betting interface with powerful administration,
              risk and player management capabilities.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              From pre-match markets to live betting, operators can manage
              their sportsbook through a centralized and scalable
              technology ecosystem.
            </p>

          </div>

        </div>

      </section>


      {/* PLATFORM FEATURES */}

      <section
        id="features"
        className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32"
      >

        <div className="mx-auto max-w-[1350px]">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Platform Capabilities
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Everything Your
              <br />
              Sportsbook Needs
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              From customer-facing betting tools to powerful back-office
              management, our sportsbook platform covers the complete
              betting lifecycle.
            </p>

          </div>


          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {platformFeatures.map((feature) => {

              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e6f6ec] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {feature.text}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* LIVE BETTING */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=2000&q=90"
              alt="Live sports"
              className="h-[550px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Real-Time Betting
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Pre-Match & Live Markets
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Betting Markets
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Keep Your Users
              <br />
              Engaged
              <br />
              <span className="text-[#36a96a]">
                In Every Event
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Provide a complete betting experience with pre-match and
              live markets across a wide range of sports and competitions.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Pre-match betting",
                "Live / in-play betting",
                "Multiple sports",
                "Multiple competitions",
                "Flexible betting markets",
                "Real-time event updates",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-4"
                >

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e7f6ed] text-[#36a96a]">
                    <FiCheck />
                  </span>

                  <span className="font-medium text-gray-700">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* FEATURES LIST */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Complete Platform
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Built For
              <br />
              <span className="text-[#50c681]">
                Serious Operators
              </span>
            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Powerful features give operators the flexibility and control
              required to manage a growing sportsbook business.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {features.map((feature) => (

              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
              >

                <FiCheckCircle className="shrink-0 text-[#50c681]" />

                <span className="text-sm text-white/70">
                  {feature}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ADMIN */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Back Office
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Complete Control
              <br />
              From One
              <br />
              <span className="text-[#36a96a]">
                Dashboard
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Manage players, betting activity, markets, transactions,
              bonuses, reports and operational settings from a centralized
              administration environment.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Player management",
                "Risk & odds management",
                "Transaction management",
                "Bonus management",
                "Reports & analytics",
                "Operational controls",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <FiCheckCircle className="text-[#36a96a]" />

                  <span className="font-medium text-gray-700">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>


          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=90"
              alt="Sportsbook analytics dashboard"
              className="h-[500px] w-full rounded-3xl object-cover"
            />

            <div className="absolute -bottom-6 -left-5 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl md:-left-8">

              <p className="text-3xl font-bold text-[#50c681]">
                360°
              </p>

              <p className="mt-1 text-sm text-white/50">
                Platform
                <br />
                Management
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* WEB + MOBILE */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Multi-Device
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              One Experience.
              <br />
              <span className="text-[#36a96a]">
                Every Device.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              Give your customers a consistent sportsbook experience
              across desktop, tablet and mobile devices.
            </p>

          </div>


          <div className="mt-14 grid gap-6 md:grid-cols-2">

            <div className="group overflow-hidden rounded-3xl bg-[#10291d] text-white">

              <div className="overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1800&q=90"
                  alt="Desktop sportsbook"
                  className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105"
                />

              </div>

              <div className="p-8">

                <FiMonitor size={27} className="text-[#50c681]" />

                <h3 className="mt-5 text-2xl font-bold">
                  Web Sportsbook
                </h3>

                <p className="mt-3 leading-7 text-white/50">
                  A complete desktop betting environment designed for
                  customers who want access to a wide range of markets and
                  information.
                </p>

              </div>

            </div>


            <div className="group overflow-hidden rounded-3xl bg-[#10291d] text-white">

              <div className="overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1800&q=90"
                  alt="Mobile sportsbook"
                  className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105"
                />

              </div>

              <div className="p-8">

                <FiSmartphone size={27} className="text-[#50c681]" />

                <h3 className="mt-5 text-2xl font-bold">
                  Mobile Sportsbook
                </h3>

                <p className="mt-3 leading-7 text-white/50">
                  A responsive mobile-first experience that allows users
                  to access their sportsbook wherever they are.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="px-5 pb-24 md:px-8 lg:pb-32">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#10291d]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-24">

            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Build Your Sportsbook
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Powerful Technology
                <br />
                <span className="text-[#50c681]">
                  Built For Growth
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Talk to our team about your sportsbook requirements and
                discover the right technology solution for your business.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-8 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Get Started
                <FiArrowUpRight />
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default SportsbookSoftware;