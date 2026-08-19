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
    title: "Fast Match Experience",
    text: "Deliver a smooth and responsive soccer platform built for high engagement across devices.",
  },
  {
    icon: FiTrendingUp,
    title: "Live Match Updates",
    text: "Keep users connected with live scores, match events and real-time game information.",
  },
  {
    icon: FiClock,
    title: "Match Schedules",
    text: "Present upcoming fixtures, competitions and tournaments through an intuitive interface.",
  },
  {
    icon: FiShield,
    title: "Secure Platform",
    text: "Build your platform on a reliable technology foundation designed for secure operations.",
  },
  {
    icon: FiUsers,
    title: "User Management",
    text: "Manage accounts, activity, limits, bonuses and customer interactions efficiently.",
  },
  {
    icon: FiGlobe,
    title: "Global Soccer",
    text: "Support football leagues, tournaments and competitions from different regions.",
  },
];

const platformFeatures = [
  "Pre-match markets",
  "Live match markets",
  "Football fixtures",
  "Live scores",
  "Team information",
  "Player statistics",
  "League coverage",
  "Tournament coverage",
  "Market management",
  "Odds management",
  "User management",
  "Reports & analytics",
];

const competitions = [
  "Premier League",
  "Champions League",
  "La Liga",
  "Serie A",
  "Bundesliga",
  "Ligue 1",
  "International Football",
  "Domestic Leagues",
];

function SoccerBetting() {
  return (
    <main className="bg-white text-[#151515]">

      {/* HERO */}

      <section className="relative min-h-[680px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=2400&q=90"
          alt="Soccer stadium"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e] via-[#07150e]/90 to-[#07150e]/25" />

        <div className="relative mx-auto flex min-h-[680px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/40">
              <span>Industries</span>
              <FiChevronRight size={14} />
              <span>Sports Betting</span>
              <FiChevronRight size={14} />
              <span className="text-[#50c681]">
                Soccer Betting
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Soccer Betting
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">
              Powering
              <br />
              Modern
              <br />
              <span className="text-[#50c681]">
                Soccer Platforms
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Build a powerful soccer-focused platform with live match
              information, global competitions, powerful management tools
              and a modern user experience.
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
              Soccer Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              A Complete
              <br />
              Soccer
              <br />
              <span className="text-[#36a96a]">
                Betting Experience
              </span>
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Create a dedicated soccer platform where users can explore
              fixtures, teams, players, leagues and tournaments through a
              fast and intuitive interface.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              From domestic competitions to international tournaments,
              create a flexible platform around your business and
              technology requirements.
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
              Soccer Platform Needs
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Powerful functionality for managing matches, users,
              competitions and the complete soccer experience.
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


      {/* LIVE SOCCER */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=2000&q=90"
              alt="Soccer match"
              className="h-[550px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Live Soccer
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
              Deliver relevant match information through a clean,
              responsive interface designed for live sporting events.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Live match scores",
                "Upcoming fixtures",
                "Team information",
                "Player statistics",
                "League information",
                "Real-time match events",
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


      {/* PLATFORM */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Complete Solution
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Built For
              <br />
              Modern Soccer
              <br />
              <span className="text-[#50c681]">
                Operators
              </span>
            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Build a scalable soccer platform with powerful tools for
              customers, administrators and operations teams.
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


      {/* COMPETITIONS */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Global Coverage
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Cover The World's
              <br />
              <span className="text-[#36a96a]">
                Biggest Competitions
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              Create a flexible soccer platform capable of supporting
              leagues, tournaments and international competitions.
            </p>

          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">

            {competitions.map((competition) => (

              <div
                key={competition}
                className="group flex h-32 items-center justify-center rounded-2xl border border-gray-100 bg-white px-3 shadow-sm transition hover:-translate-y-2 hover:border-[#36a96a] hover:shadow-xl"
              >

                <div className="text-center">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f6ed] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                    <FiGlobe size={21} />
                  </div>

                  <p className="mt-3 text-sm font-bold">
                    {competition}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* WEB + MOBILE */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Multi-Device
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Soccer
              <br />
              Everywhere,
              <br />
              <span className="text-[#36a96a]">
                Anytime
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Deliver a consistent soccer experience across desktop,
              tablet and mobile devices.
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
                  Rich match information and a complete desktop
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
                  Responsive design for users on smartphones and tablets.
                </p>

              </div>

            </div>

          </div>


          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=2000&q=90"
              alt="Soccer player"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

              <p className="text-3xl font-bold text-[#50c681]">
                360°
              </p>

              <p className="mt-1 text-sm text-white/50">
                Soccer
                <br />
                Experience
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#10291d]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-24">

            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Build Your Soccer Platform
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Ready To Build A
                <br />
                <span className="text-[#50c681]">
                  Soccer Betting Platform?
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Talk to our technology experts about your soccer platform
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

export default SoccerBetting;

