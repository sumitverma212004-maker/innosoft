import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiGrid,
  FiLayers,
  FiMonitor,
  FiSmartphone,
  FiStar,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";

const features = [
  {
    icon: FiZap,
    title: "High-Performance Games",
    text: "Create smooth and responsive slot experiences with engaging gameplay and fast interactions.",
  },
  {
    icon: FiGrid,
    title: "Multiple Game Formats",
    text: "Develop different slot formats with unique themes, mechanics and player experiences.",
  },
  {
    icon: FiStar,
    title: "Engaging Visuals",
    text: "Build visually appealing interfaces with immersive themes, animations and interactive elements.",
  },
  {
    icon: FiLayers,
    title: "Flexible Game Mechanics",
    text: "Support different paylines, reels, bonus rounds, free spins and other configurable mechanics.",
  },
  {
    icon: FiTrendingUp,
    title: "Analytics Ready",
    text: "Track important game and player metrics to understand performance and improve engagement.",
  },
  {
    icon: FiCheckCircle,
    title: "Platform Integration",
    text: "Integrate games into an existing casino platform through a flexible technical architecture.",
  },
];

const gameFeatures = [
  "Multiple reel configurations",
  "Custom paylines",
  "Wild symbols",
  "Scatter symbols",
  "Free spin rounds",
  "Bonus rounds",
  "Jackpot mechanics",
  "Game animations",
  "Sound effects",
  "Responsive gameplay",
  "Game statistics",
  "Admin controls",
];

function SlotGameDevelopment() {
  return (
    <main className="bg-white text-[#151515]">

      {/* ===================================================== */}
      {/* HERO */}
      {/* ===================================================== */}

      <section className="relative min-h-[690px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=2400&q=90"
          alt="Slot game development"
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
                Slot Game Development
              </span>

            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Slot Game Development
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">

              Create

              <br />

              Engaging

              <br />

              <span className="text-[#50c681]">
                Slot Games
              </span>

            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Develop modern slot game experiences with immersive
              themes, engaging mechanics and responsive gameplay
              designed for today's digital casino platforms.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Discuss Your Game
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

              Turn Ideas Into

              <br />

              <span className="text-[#36a96a]">
                Interactive Slot Games
              </span>

            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Create slot games that combine attractive visuals,
              engaging gameplay and a smooth user experience.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Whether you need a standalone game or a complete
              collection for your casino platform, the experience
              can be designed around your target audience and
              business requirements.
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
              Game Development
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              Build Slot Games

              <br />

              With Powerful Features

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Create flexible slot experiences with configurable
              gameplay mechanics and modern interfaces.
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
              src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=2000&q=90"
              alt="Gaming experience"
              className="h-[560px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Slot Experience
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Designed To Keep Players Engaged
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Game Mechanics
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Create More Than

              <br />

              Just A Game

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give every game its own identity through flexible
              mechanics, visual themes and interactive gameplay.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Custom themes and artwork",
                "Interactive reel animations",
                "Bonus gameplay",
                "Free spin features",
                "Customizable game elements",
                "Responsive player interface",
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
      {/* GAME COMPONENTS */}
      {/* ===================================================== */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Game Components
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Flexible

              <br />

              Gameplay

              <br />

              <span className="text-[#50c681]">
                Components
              </span>

            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Build games with configurable components that can be
              adapted to different concepts and themes.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {gameFeatures.map((feature) => (

              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
              >

                <FiCheckCircle
                  className="shrink-0 text-[#50c681]"
                />

                <span className="text-sm text-white/70">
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

              Slot Games

              <br />

              Built For

              <br />

              <span className="text-[#36a96a]">
                Every Screen
              </span>

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Make your games accessible across desktop, mobile and
              tablet devices with responsive gameplay interfaces.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiMonitor
                  size={27}
                  className="text-[#36a96a]"
                />

                <h3 className="mt-4 font-bold">
                  Desktop
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Rich gaming experience for larger displays.
                </p>

              </div>


              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiSmartphone
                  size={27}
                  className="text-[#36a96a]"
                />

                <h3 className="mt-4 font-bold">
                  Mobile
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Smooth gameplay for smartphones and tablets.
                </p>

              </div>

            </div>

          </div>


          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=2000&q=90"
              alt="Slot gaming"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

              <p className="text-3xl font-bold text-[#50c681]">
                Multi
              </p>

              <p className="mt-1 text-sm text-white/50">
                Device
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
                Slot Game Development
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">

                Have A Slot Game

                <br />

                <span className="text-[#50c681]">
                  Idea In Mind?
                </span>

              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Let's transform your concept into a modern and
                engaging slot game experience.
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

export default SlotGameDevelopment;
