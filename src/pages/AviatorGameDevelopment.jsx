import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiClock,
  FiLayers,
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
    title: "Fast-Paced Gameplay",
    text: "Create a responsive game experience with smooth interactions and quick gameplay actions.",
  },
  {
    icon: FiTrendingUp,
    title: "Multiplier Experience",
    text: "Build an engaging multiplier-based interface with dynamic visual feedback.",
  },
  {
    icon: FiClock,
    title: "Real-Time Interface",
    text: "Design a live gameplay interface that keeps users updated throughout each round.",
  },
  {
    icon: FiShield,
    title: "Secure Architecture",
    text: "Develop the platform with a structured and reliable technical architecture.",
  },
  {
    icon: FiUsers,
    title: "Player Management",
    text: "Manage player accounts, activity and game-related information from a centralized system.",
  },
  {
    icon: FiLayers,
    title: "Scalable Platform",
    text: "Create a flexible foundation that can grow with your gaming platform and user base.",
  },
];

const platformFeatures = [
  "Real-time game interface",
  "Multiplier display",
  "Round management",
  "Game history",
  "Player dashboard",
  "Responsive gameplay",
  "Game statistics",
  "Admin controls",
  "Player management",
  "Platform analytics",
  "Mobile optimization",
  "Multi-device support",
];

function AviatorGameDevelopment() {
  return (
    <main className="bg-white text-[#151515]">

      {/* ===================================================== */}
      {/* HERO */}
      {/* ===================================================== */}

      <section className="relative min-h-[700px] overflow-hidden bg-[#06130c]">

        <img
          src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=2400&q=90"
          alt="Aviator game development"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#06130c] via-[#06130c]/90 to-[#06130c]/25" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#06130c] via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[700px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <div className="mb-7 flex flex-wrap items-center gap-2 text-sm text-white/40">
              <span>Industries</span>

              <FiChevronRight size={14} />

              <span>Casino Game</span>

              <FiChevronRight size={14} />

              <span className="text-[#50c681]">
                Aviator Game Development
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Aviator Game Development
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">

              Build

              <br />

              Real-Time

              <br />

              <span className="text-[#50c681]">
                Crash Games
              </span>

            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Develop modern multiplier-based gaming experiences
              with dynamic interfaces, real-time gameplay and a
              responsive experience across devices.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Build Your Game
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
              Next-Generation Gaming
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Create Fast,

              <br />

              <span className="text-[#36a96a]">
                Interactive Game Experiences
              </span>

            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Build a modern crash-style gaming experience around
              dynamic gameplay, real-time updates and a visually
              engaging interface.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Create a complete platform with player management,
              game history, analytics and responsive interfaces
              designed for desktop and mobile users.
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
              Game Features
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              Powerful Features

              <br />

              For Dynamic Gameplay

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Build an engaging gaming interface with flexible
              features for players and platform operators.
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
      {/* GAME EXPERIENCE */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=2000&q=90"
              alt="Real time gaming"
              className="h-[560px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Real-Time Gaming
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Dynamic Gameplay Experience
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Player Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Designed Around

              <br />

              Fast Gameplay

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give players a clear and responsive interface where
              game information and actions are easy to understand.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Live multiplier display",
                "Dynamic game animations",
                "Clear game status",
                "Round history",
                "Player activity",
                "Responsive controls",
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
      {/* GAME FLOW */}
      {/* ===================================================== */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Game Flow
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              Simple.

              <br />

              Fast.

              <br />

              <span className="text-[#50c681]">
                Interactive.
              </span>

            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Create a straightforward gameplay flow that keeps
              the interface easy to understand.
            </p>

          </div>


          <div className="mt-14 grid gap-4 md:grid-cols-3">

            {[
              {
                number: "01",
                title: "Join Round",
                text: "Players enter an active game round through the gaming interface.",
              },
              {
                number: "02",
                title: "Follow Gameplay",
                text: "The multiplier and game state update dynamically throughout the round.",
              },
              {
                number: "03",
                title: "Round Complete",
                text: "The round ends and the platform records the relevant game information.",
              },
            ].map((item) => (

              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/5 p-8"
              >

                <span className="text-4xl font-bold text-[#50c681]">
                  {item.number}
                </span>

                <h3 className="mt-7 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/40">
                  {item.text}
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

              Complete

              <br />

              <span className="text-[#36a96a]">
                Game Infrastructure
              </span>

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Build the player experience and management
              infrastructure together in one scalable platform.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {platformFeatures.map((feature) => (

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

              Play Across

              <br />

              <span className="text-[#36a96a]">
                Every Device
              </span>

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Create a responsive experience that works smoothly
              across desktop, tablet and mobile devices.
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
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=2000&q=90"
              alt="Gaming device"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

              <p className="text-3xl font-bold text-[#50c681]">
                24/7
              </p>

              <p className="mt-1 text-sm text-white/50">
                Digital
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
                Aviator Game Development
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">

                Ready To Build Your

                <br />

                <span className="text-[#50c681]">
                  Next Game?
                </span>

              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Turn your game concept into a modern, responsive
                and engaging digital gaming experience.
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

export default AviatorGameDevelopment;