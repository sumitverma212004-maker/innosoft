import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiLayers,
  FiMonitor,
  FiShield,
  FiSmartphone,
  FiStar,
  FiUsers,
  FiZap,
} from "react-icons/fi";

const features = [
  {
    icon: FiUsers,
    title: "Multiplayer Experience",
    text: "Create engaging multiplayer poker experiences with smooth tables and player interactions.",
  },
  {
    icon: FiZap,
    title: "Real-Time Gameplay",
    text: "Deliver responsive gameplay with quick actions and seamless table interactions.",
  },
  {
    icon: FiShield,
    title: "Secure Architecture",
    text: "Build a reliable poker environment with controlled access and secure platform infrastructure.",
  },
  {
    icon: FiLayers,
    title: "Flexible Game Modes",
    text: "Support different poker formats and configurable gameplay options based on your platform.",
  },
  {
    icon: FiStar,
    title: "Modern Interface",
    text: "Give players a clean and intuitive interface designed for an enjoyable gaming experience.",
  },
  {
    icon: FiCheckCircle,
    title: "Admin Management",
    text: "Manage tables, players, game settings and platform activity from a centralized dashboard.",
  },
];

const pokerFeatures = [
  "Multiplayer poker tables",
  "Private tables",
  "Tournament support",
  "Player profiles",
  "Table management",
  "Game rooms",
  "Real-time actions",
  "Game history",
  "Leaderboards",
  "Player statistics",
  "Admin controls",
  "Responsive interface",
];

const pokerVariants = [
  "Texas Hold'em",
  "Omaha",
  "Seven Card Stud",
  "Tournament Poker",
  "Cash Games",
  "Private Tables",
];

function PokerGameDevelopment() {
  return (
    <main className="bg-white text-[#151515]">

      {/* ===================================================== */}
      {/* HERO */}
      {/* ===================================================== */}

      <section className="relative min-h-[690px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1541278107931-e006523892df?auto=format&fit=crop&w=2400&q=90"
          alt="Poker game development"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e] via-[#07150e]/90 to-[#07150e]/30" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#07150e] via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[690px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            {/* Breadcrumb */}

            <div className="mb-7 flex flex-wrap items-center gap-2 text-sm text-white/40">

              <span>Industries</span>

              <FiChevronRight size={14} />

              <span>Casino Game</span>

              <FiChevronRight size={14} />

              <span className="text-[#50c681]">
                Poker Game Development
              </span>

            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Poker Game Development
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">

              Build

              <br />

              Next-Gen

              <br />

              <span className="text-[#50c681]">
                Poker Games
              </span>

            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Develop modern poker gaming experiences with
              multiplayer functionality, engaging interfaces and
              scalable platform architecture.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Build Your Poker Game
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


      {/* ===================================================== */}
      {/* INTRO */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Poker Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              A Complete

              <br />

              <span className="text-[#36a96a]">
                Poker Gaming Experience
              </span>

            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Build poker platforms that bring players together
              through intuitive tables, responsive gameplay and
              engaging multiplayer experiences.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              From player management and private tables to
              tournaments and game statistics, create a poker
              ecosystem tailored to your business requirements.
            </p>

          </div>

        </div>

      </section>


      {/* ===================================================== */}
      {/* FEATURES */}
      {/* ===================================================== */}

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

              Everything Needed

              <br />

              For A Modern Poker Platform

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Create a complete poker environment with flexible
              features designed around players and operators.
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


      {/* ===================================================== */}
      {/* POKER EXPERIENCE */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1518544889289-5a9c2c9a7e0f?auto=format&fit=crop&w=2000&q=90"
              alt="Poker table"
              className="h-[560px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Multiplayer Gaming
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Bring Players Together
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Player Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Designed For

              <br />

              Competitive

              <br />

              <span className="text-[#36a96a]">
                Gameplay
              </span>

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Create a table experience where players can easily
              understand the game, interact with other players and
              enjoy smooth gameplay.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Clean poker table interface",
                "Quick player actions",
                "Player profiles",
                "Game history",
                "Private game rooms",
                "Tournament experience",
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


      {/* ===================================================== */}
      {/* POKER VARIANTS */}
      {/* ===================================================== */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Poker Formats
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              Build Different

              <br />

              <span className="text-[#50c681]">
                Poker Experiences
              </span>

            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Support multiple poker formats and create experiences
              that fit your platform and audience.
            </p>

          </div>


          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {pokerVariants.map((variant, index) => (

              <div
                key={variant}
                className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:border-[#50c681]/50 hover:bg-white/10"
              >

                <div className="flex items-center justify-between">

                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#50c681]/10 text-[#50c681]">
                    0{index + 1}
                  </span>

                  <FiArrowUpRight
                    className="text-white/30 transition group-hover:text-[#50c681]"
                  />

                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {variant}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/40">
                  Flexible gameplay configuration for your poker
                  platform.
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================== */}
      {/* PLATFORM COMPONENTS */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Platform Components
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Built For

              <br />

              <span className="text-[#36a96a]">
                Players & Operators
              </span>

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Give players a seamless experience while giving
              operators the tools they need to manage the platform.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {pokerFeatures.map((feature) => (

              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#f8faf9] p-4"
              >

                <FiCheckCircle
                  className="shrink-0 text-[#36a96a]"
                />

                <span className="text-sm text-gray-600">
                  {feature}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================== */}
      {/* MULTI DEVICE */}
      {/* ===================================================== */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Cross-Platform
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Poker On

              <br />

              Every

              <br />

              <span className="text-[#36a96a]">
                Device
              </span>

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Deliver a consistent poker experience across desktop,
              tablet and mobile devices.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <div className="flex items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-sm">

                <FiMonitor className="text-[#36a96a]" />

                <span className="font-semibold">
                  Desktop
                </span>

              </div>

              <div className="flex items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-sm">

                <FiSmartphone className="text-[#36a96a]" />

                <span className="font-semibold">
                  Mobile
                </span>

              </div>

            </div>

          </div>


          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1518544889289-5a9c2c9a7e0f?auto=format&fit=crop&w=2000&q=90"
              alt="Poker gaming"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

              <p className="text-3xl font-bold text-[#50c681]">
                Real-Time
              </p>

              <p className="mt-1 text-sm text-white/50">
                Multiplayer
                <br />
                Experience
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ===================================================== */}
      {/* CTA */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#10291d]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-24">

            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#43bd76]/10 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Poker Game Development
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">

                Ready To Build Your

                <br />

                <span className="text-[#50c681]">
                  Poker Platform?
                </span>

              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Turn your poker game concept into a modern,
                scalable and engaging digital experience.
              </p>

              <a
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-8 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Start Your Project
                <FiArrowUpRight />
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default PokerGameDevelopment;