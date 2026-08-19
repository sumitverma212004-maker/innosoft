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

const features = [
  {
    icon: FiZap,
    title: "Quick Launch",
    text: "Launch your sportsbook quickly with a ready-to-customize platform and proven technology.",
  },
  {
    icon: FiTrendingUp,
    title: "Live Betting",
    text: "Give players an engaging live betting experience with real-time markets and events.",
  },
  {
    icon: FiShield,
    title: "Secure Platform",
    text: "Built with security, stability and responsible gaming requirements in mind.",
  },
  {
    icon: FiGlobe,
    title: "Multiple Markets",
    text: "Support multiple sports, betting markets, currencies and geographical regions.",
  },
  {
    icon: FiUsers,
    title: "Player Management",
    text: "Manage players, accounts, transactions and activity through a powerful back office.",
  },
  {
    icon: FiMonitor,
    title: "Powerful Back Office",
    text: "Control your sportsbook operations from an intuitive and feature-rich administration panel.",
  },
];

const sportsbookFeatures = [
  "Pre-match betting",
  "Live / in-play betting",
  "Multiple sports",
  "Multiple betting markets",
  "Odds management",
  "Risk management",
  "Player management",
  "Bonus management",
  "Payment management",
  "Reports & analytics",
  "Multi-currency support",
  "Responsive web experience",
];

const benefits = [
  {
    number: "01",
    title: "Your Brand",
    text: "Create a sportsbook experience around your own brand identity, colors and business strategy.",
  },
  {
    number: "02",
    title: "Faster Time-to-Market",
    text: "Avoid building everything from scratch and get your sportsbook business moving faster.",
  },
  {
    number: "03",
    title: "Scalable Technology",
    text: "Use an architecture designed to support growing traffic, users and betting activity.",
  },
  {
    number: "04",
    title: "Ongoing Support",
    text: "Get technical assistance and continuous support as your sportsbook grows.",
  },
];

function WhiteLabelSportsbook() {
  return (
    <main className="bg-white text-[#151515]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[680px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=2400&q=90"
          alt="Sports betting"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e] via-[#07150e]/90 to-[#07150e]/40" />

        <div className="relative mx-auto flex min-h-[680px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <div className="mb-6 flex items-center gap-2 text-sm text-white/40">
              <span>Industries</span>
              <FiChevronRight size={14} />
              <span>Sports Betting</span>
              <FiChevronRight size={14} />
              <span className="text-[#50c681]">
                White Label Sportsbook
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              White Label Sportsbook
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">
              Launch Your
              <br />
              <span className="text-[#50c681]">
                Sportsbook
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Build and launch your own branded sportsbook with a powerful,
              scalable and customizable betting platform designed to help
              you enter the market faster.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Start Your Sportsbook
                <FiArrowUpRight />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#43bd76] hover:bg-[#43bd76]"
              >
                Explore Features
                <FiChevronRight />
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              White Label Solution
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Your Sportsbook.
              <br />
              <span className="text-[#36a96a]">
                Your Brand.
              </span>
              <br />
              Our Technology.
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              A white label sportsbook gives you the technology and
              infrastructure required to launch a professional betting
              business without having to develop every component from
              scratch.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Customize the experience around your brand while leveraging
              a powerful sportsbook platform built for performance,
              flexibility and scalability.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              From player registration and betting markets to payments,
              risk management and reporting, everything can be managed
              through one integrated ecosystem.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section
        id="features"
        className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32"
      >

        <div className="mx-auto max-w-[1350px]">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Platform Features
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Everything You Need
              <br />
              to Run a Sportsbook
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              A complete sportsbook ecosystem designed to help operators
              manage their business while providing players with a smooth
              and engaging betting experience.
            </p>

          </div>


          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {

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

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#36a96a]">
                    Learn More
                    <FiArrowUpRight />
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          PRE MATCH / LIVE BETTING
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=2000&q=90"
              alt="Live sports betting"
              className="h-[560px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#07150e]/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Real-Time Experience
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Pre-Match & Live Betting
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Betting Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Keep Players
              <br />
              Engaged Before
              <br />
              <span className="text-[#36a96a]">
                & During Events
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give your users access to a broad selection of pre-match and
              live betting opportunities across popular sports and
              competitions.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Pre-match betting markets",
                "Live / in-play betting",
                "Real-time event updates",
                "Multiple sports and competitions",
                "Flexible betting markets",
                "Responsive betting interface",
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


      {/* =====================================================
          SPORTSBOOK FEATURES LIST
      ===================================================== */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Complete Ecosystem
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Powerful Features.
              <br />
              <span className="text-[#50c681]">
                One Platform.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Manage the complete sportsbook operation from a single
              technology ecosystem designed around your business.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {sportsbookFeatures.map((item) => (

              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
              >

                <FiCheckCircle className="shrink-0 text-[#50c681]" />

                <span className="text-sm text-white/70">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          BENEFITS
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Why White Label
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Build Faster. Grow Smarter.
            </h2>

          </div>


          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {benefits.map((benefit) => (

              <div
                key={benefit.number}
                className="rounded-2xl border border-gray-100 p-8 transition hover:-translate-y-2 hover:shadow-xl"
              >

                <span className="text-5xl font-bold text-[#dcefe3]">
                  {benefit.number}
                </span>

                <h3 className="mt-7 text-xl font-bold">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {benefit.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          MOBILE + WEB
      ===================================================== */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Any Device. Anywhere.
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              A Seamless Betting
              <br />
              Experience Across
              <br />
              <span className="text-[#36a96a]">
                Every Screen
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give your customers a consistent experience across desktop,
              tablet and mobile devices with a responsive sportsbook
              interface.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiMonitor className="text-[#36a96a]" size={25} />

                <h3 className="mt-4 font-bold">
                  Web Platform
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Full-featured sportsbook experience for desktop users.
                </p>

              </div>


              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiSmartphone className="text-[#36a96a]" size={25} />

                <h3 className="mt-4 font-bold">
                  Mobile Experience
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Optimized experience for customers on mobile devices.
                </p>

              </div>

            </div>

          </div>


          <div className="relative flex justify-center">

            <div className="relative w-full max-w-[520px]">

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=90"
                alt="Sportsbook technology"
                className="h-[520px] w-full rounded-3xl object-cover"
              />

              <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

                <p className="text-3xl font-bold text-[#50c681]">
                  24/7
                </p>

                <p className="mt-1 text-sm text-white/50">
                  Digital
                  <br />
                  Availability
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#10291d]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-24">

            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#43bd76]/10 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Launch Your Sportsbook
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Ready to Build Your
                <br />
                <span className="text-[#50c681]">
                  Own Sportsbook?
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Talk to our experts about your sportsbook requirements and
                discover how a white label solution can help you launch
                faster.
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

export default WhiteLabelSportsbook;