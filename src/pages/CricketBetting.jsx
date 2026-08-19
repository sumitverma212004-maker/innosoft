import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiClock,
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
    title: "Fast Cricket Experience",
    text: "Create a smooth and responsive cricket platform designed for an engaging user experience.",
  },
  {
    icon: FiTrendingUp,
    title: "Live Match Updates",
    text: "Keep users updated with real-time match information, scores and event updates.",
  },
  {
    icon: FiClock,
    title: "Match Schedules",
    text: "Present upcoming matches, tournaments and competitions through an intuitive interface.",
  },
  {
    icon: FiShield,
    title: "Secure Platform",
    text: "A reliable technology foundation designed around platform security and operational stability.",
  },
  {
    icon: FiUsers,
    title: "User Management",
    text: "Manage customer accounts, activity, limits, bonuses and platform interactions.",
  },
  {
    icon: FiGlobe,
    title: "Global Cricket",
    text: "Support cricket events and competitions across different regions and markets.",
  },
];

const platformFeatures = [
  "Pre-match markets",
  "Live match markets",
  "Cricket match schedules",
  "Live scores",
  "Team information",
  "Player statistics",
  "Tournament coverage",
  "Market management",
  "Odds management",
  "User management",
  "Bonus management",
  "Reports & analytics",
];

const cricketFormats = [
  "Test Cricket",
  "ODI",
  "T20",
  "T20 Leagues",
  "International Cricket",
  "Domestic Cricket",
  "Women's Cricket",
  "Youth Cricket",
];

function CricketBetting() {
  return (
    <main className="bg-white text-[#151515]">

      {/* ================= HERO ================= */}

      <section className="relative min-h-[680px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=2400&q=90"
          alt="Cricket stadium"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e] via-[#07150e]/90 to-[#07150e]/30" />

        <div className="relative mx-auto flex min-h-[680px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/40">
              <span>Industries</span>
              <FiChevronRight size={14} />
              <span>Sports Betting</span>
              <FiChevronRight size={14} />
              <span className="text-[#50c681]">
                Cricket Betting
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Cricket Betting
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">
              Building
              <br />
              Next-Gen
              <br />
              <span className="text-[#50c681]">
                Cricket Platforms
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Build a modern cricket platform with live match information,
              powerful sports technology and an engaging experience across
              web and mobile devices.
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


      {/* ================= INTRO ================= */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Cricket Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              A Complete
              <br />
              Cricket
              <br />
              <span className="text-[#36a96a]">
                Betting Experience
              </span>
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Create a dedicated cricket platform where users can explore
              matches, teams, players, tournaments and real-time match
              information through a modern interface.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              From international cricket to domestic competitions, the
              platform can be designed around the sports coverage and
              business requirements of your operation.
            </p>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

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
              Powerful Cricket
              <br />
              Platform Features
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Everything needed to create a rich cricket-focused digital
              experience for users and operators.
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

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ================= LIVE CRICKET ================= */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=2000&q=90"
              alt="Cricket match"
              className="h-[550px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Live Cricket
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Real-Time Match Experience
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Live Match Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Keep Users
              <br />
              Connected To
              <br />
              <span className="text-[#36a96a]">
                Every Match
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give users access to relevant match information through a
              fast and intuitive interface designed for live sporting
              events.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Live match scores",
                "Match schedules",
                "Team information",
                "Player statistics",
                "Tournament information",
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


      {/* ================= PLATFORM FEATURES ================= */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Complete Solution
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Built For
              <br />
              Modern Cricket
              <br />
              <span className="text-[#50c681]">
                Operators
              </span>
            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Build a scalable cricket platform with powerful tools for
              users, administrators and operations teams.
            </p>

          </div>

          <div className="grid gap-3 sm:grid-cols-2">

            {platformFeatures.map((feature) => (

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


      {/* ================= CRICKET FORMATS ================= */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Cricket Coverage
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Cover Every
              <br />
              <span className="text-[#36a96a]">
                Cricket Format
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              Build a flexible platform that can support different cricket
              formats, competitions and audiences.
            </p>

          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">

            {cricketFormats.map((format) => (

              <div
                key={format}
                className="group flex h-32 items-center justify-center rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-2 hover:border-[#36a96a] hover:shadow-xl"
              >

                <div className="text-center">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f6ed] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                    <FiTrendingUp size={21} />
                  </div>

                  <p className="mt-3 font-bold">
                    {format}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= MOBILE + WEB ================= */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Multi-Device
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Cricket
              <br />
              Everywhere,
              <br />
              <span className="text-[#36a96a]">
                Anytime
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Deliver a responsive experience across desktop, tablet and
              mobile devices so users can stay connected to their favourite
              cricket events.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiMonitor
                  size={26}
                  className="text-[#36a96a]"
                />

                <h3 className="mt-4 font-bold">
                  Web Platform
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Detailed cricket information and a rich desktop
                  experience.
                </p>

              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiSmartphone
                  size={26}
                  className="text-[#36a96a]"
                />

                <h3 className="mt-4 font-bold">
                  Mobile Experience
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  A responsive experience optimized for mobile users.
                </p>

              </div>

            </div>

          </div>


          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&w=2000&q=90"
              alt="Cricket player"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

              <p className="text-3xl font-bold text-[#50c681]">
                360°
              </p>

              <p className="mt-1 text-sm text-white/50">
                Cricket
                <br />
                Experience
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#10291d]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-24">

            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Build Your Cricket Platform
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Ready To Build A
                <br />
                <span className="text-[#50c681]">
                  Cricket Betting Platform?
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Talk to our technology experts about your cricket platform
                requirements and create a solution around your business
                goals.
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

export default CricketBetting;