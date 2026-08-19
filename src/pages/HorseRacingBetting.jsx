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
    title: "Fast Betting Experience",
    text: "Deliver a smooth and responsive horse racing betting experience across pre-race and live events.",
  },
  {
    icon: FiTrendingUp,
    title: "Live Racing",
    text: "Keep users engaged with live race information, changing markets and real-time event updates.",
  },
  {
    icon: FiClock,
    title: "Race Schedule",
    text: "Organize upcoming races, meetings and events in an easy-to-navigate betting interface.",
  },
  {
    icon: FiShield,
    title: "Secure Platform",
    text: "A reliable technology foundation designed to support secure users, transactions and operations.",
  },
  {
    icon: FiUsers,
    title: "Player Management",
    text: "Manage customer accounts, betting activity, limits, bonuses and transaction history.",
  },
  {
    icon: FiGlobe,
    title: "Global Coverage",
    text: "Support racing events and markets across different regions, currencies and jurisdictions.",
  },
];

const bettingFeatures = [
  "Pre-race betting",
  "Live racing",
  "Race cards",
  "Race schedules",
  "Horse information",
  "Jockey information",
  "Trainer information",
  "Betting markets",
  "Odds management",
  "Player management",
  "Bonus management",
  "Reports & analytics",
];

function HorseRacingBetting() {
  return (
    <main className="bg-white text-[#151515]">

      {/* HERO */}

      <section className="relative min-h-[680px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?auto=format&fit=crop&w=2400&q=90"
          alt="Horse racing betting"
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
                Horse Racing Betting
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Horse Racing Betting
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">
              Powering
              <br />
              Modern
              <br />
              <span className="text-[#50c681]">
                Horse Racing
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Create a modern horse racing betting platform with powerful
              race management, betting markets, real-time information and
              an engaging user experience.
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
              Racing Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              A Complete
              <br />
              Horse Racing
              <br />
              <span className="text-[#36a96a]">
                Betting Experience
              </span>
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Build a dedicated horse racing betting platform that brings
              race schedules, race cards, markets and betting functionality
              together in one seamless experience.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Give users easy access to upcoming races and detailed event
              information while providing operators with powerful tools to
              manage their betting ecosystem.
            </p>

          </div>

        </div>

      </section>


      {/* FEATURES */}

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
              Racing Platform Needs
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Powerful tools for managing races, customers, betting
              markets and the overall sportsbook experience.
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


      {/* RACE EXPERIENCE */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1534773728080-33d31da27ae5?auto=format&fit=crop&w=2000&q=90"
              alt="Horse racing event"
              className="h-[550px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Racing Experience
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Pre-Race & Live Betting
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Racing Markets
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Engage Users
              <br />
              Before & During
              <br />
              <span className="text-[#36a96a]">
                Every Race
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Create an engaging racing environment where users can
              explore race information, review participants and access
              available betting markets.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Upcoming race schedules",
                "Detailed race cards",
                "Horse information",
                "Jockey & trainer information",
                "Pre-race betting",
                "Live racing markets",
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


      {/* BETTING FEATURES */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Complete Solution
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Built For
              <br />
              Modern Racing
              <br />
              <span className="text-[#50c681]">
                Operators
              </span>
            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Give your business the technology and operational tools
              needed to manage a complete horse racing betting platform.
            </p>

          </div>

          <div className="grid gap-3 sm:grid-cols-2">

            {bettingFeatures.map((feature) => (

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


      {/* RACE MANAGEMENT */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Race Management
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Keep Every Race
              <br />
              Organized & Easy
              <br />
              <span className="text-[#36a96a]">
                To Discover
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Organize racing events through a structured interface that
              makes it simple for customers to discover upcoming races,
              review race details and explore available markets.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Race calendars",
                "Meeting management",
                "Race cards",
                "Participant information",
                "Event status",
                "Market management",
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
              src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=2000&q=90"
              alt="Horse racing"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute -bottom-6 -left-5 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl md:-left-8">

              <p className="text-3xl font-bold text-[#50c681]">
                Live
              </p>

              <p className="mt-1 text-sm text-white/50">
                Race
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
              Racing Betting
              <br />
              <span className="text-[#36a96a]">
                Everywhere
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              Give users a consistent betting experience across desktop,
              tablet and mobile devices.
            </p>

          </div>


          <div className="mt-14 grid gap-6 md:grid-cols-2">

            <div className="group overflow-hidden rounded-3xl bg-[#10291d] text-white">

              <div className="overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1800&q=90"
                  alt="Desktop betting"
                  className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105"
                />

              </div>

              <div className="p-8">

                <FiMonitor
                  size={27}
                  className="text-[#50c681]"
                />

                <h3 className="mt-5 text-2xl font-bold">
                  Web Platform
                </h3>

                <p className="mt-3 leading-7 text-white/50">
                  A rich desktop experience for exploring races, markets
                  and betting information.
                </p>

              </div>

            </div>


            <div className="group overflow-hidden rounded-3xl bg-[#10291d] text-white">

              <div className="overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1800&q=90"
                  alt="Mobile betting"
                  className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105"
                />

              </div>

              <div className="p-8">

                <FiSmartphone
                  size={27}
                  className="text-[#50c681]"
                />

                <h3 className="mt-5 text-2xl font-bold">
                  Mobile Experience
                </h3>

                <p className="mt-3 leading-7 text-white/50">
                  A responsive mobile experience for users who want to
                  follow races and access betting markets on the go.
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
                Build Your Racing Platform
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Ready To Build A
                <br />
                <span className="text-[#50c681]">
                  Horse Racing Platform?
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Discuss your horse racing betting requirements with our
                technology experts and create a platform built around
                your business goals.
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

export default HorseRacingBetting;