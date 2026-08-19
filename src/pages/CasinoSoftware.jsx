import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiGlobe,
  FiLayers,
  FiMonitor,
  FiShield,
  FiSmartphone,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi";

const casinoFeatures = [
  {
    icon: FiLayers,
    title: "Complete Casino Platform",
    text: "Build a feature-rich casino platform with an intuitive interface and powerful management capabilities.",
  },
  {
    icon: FiZap,
    title: "Fast & Responsive",
    text: "Deliver a smooth gaming experience with fast-loading interfaces across desktop, tablet and mobile.",
  },
  {
    icon: FiShield,
    title: "Secure Infrastructure",
    text: "Create a reliable platform with strong security architecture and controlled access.",
  },
  {
    icon: FiGlobe,
    title: "Global Gaming",
    text: "Support multiple markets, languages and currencies for a wider international audience.",
  },
  {
    icon: FiUsers,
    title: "Player Management",
    text: "Manage player accounts, activity, preferences, limits and platform interactions efficiently.",
  },
  {
    icon: FiTrendingUp,
    title: "Analytics & Reports",
    text: "Monitor platform performance with useful reports and business insights.",
  },
];

const platformModules = [
  "Casino lobby",
  "Game categories",
  "Game search",
  "Player accounts",
  "Bonus management",
  "Promotional campaigns",
  "Payment integration",
  "Transaction management",
  "Admin dashboard",
  "Reports & analytics",
  "Multi-language support",
  "Multi-currency support",
];

const gameTypes = [
  "Slots",
  "Table Games",
  "Roulette",
  "Blackjack",
  "Baccarat",
  "Poker",
  "Live Casino",
  "Jackpot Games",
];

function CasinoSoftware() {
  return (
    <main className="bg-white text-[#151515]">

      {/* ===================================================== */}
      {/* HERO */}
      {/* ===================================================== */}

      <section className="relative min-h-[690px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1518893883800-45cd0954574b?auto=format&fit=crop&w=2400&q=90"
          alt="Casino"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e] via-[#07150e]/90 to-[#07150e]/35" />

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
                Casino Software
              </span>

            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Casino Software
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">

              Build A

              <br />

              Modern

              <br />

              <span className="text-[#50c681]">
                Casino Platform
              </span>

            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Create a powerful and engaging online casino platform
              designed around your business goals, players and gaming
              experience.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Talk To Our Experts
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


      {/* ===================================================== */}
      {/* INTRO */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Casino Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Everything You Need

              <br />

              To Launch A

              <br />

              <span className="text-[#36a96a]">
                Casino Business
              </span>

            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Build a complete casino ecosystem where players can
              discover games, manage their accounts and enjoy a
              seamless gaming experience.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              From casino lobby design and player management to
              promotions, payments and analytics, create a platform
              tailored to your operational requirements.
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
              Platform Capabilities
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              Powerful Casino

              <br />

              Platform Features

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Build a flexible casino platform with the tools required
              to manage players, games and day-to-day operations.
            </p>

          </div>


          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {casinoFeatures.map((feature) => {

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
      {/* CASINO EXPERIENCE */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=2000&q=90"
              alt="Casino gaming experience"
              className="h-[560px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Gaming Experience
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Designed For Player Engagement
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Player Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Create A Casino

              <br />

              Experience Players

              <br />

              <span className="text-[#36a96a]">
                Love To Use
              </span>

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give players an intuitive way to explore games,
              categories and promotions through a clean and modern
              interface.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Modern casino lobby",
                "Easy game discovery",
                "Responsive interface",
                "Personalized player experience",
                "Promotional sections",
                "Fast navigation",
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
      {/* PLATFORM MODULES */}
      {/* ===================================================== */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Complete Solution
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              One Platform.

              <br />

              Multiple

              <br />

              <span className="text-[#50c681]">
                Possibilities.
              </span>

            </h2>

            <p className="mt-6 leading-8 text-white/50">
              A flexible architecture designed to support your
              casino operations and future growth.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {platformModules.map((feature) => (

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
      {/* GAME TYPES */}
      {/* ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Gaming Categories
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              Bring Multiple

              <br />

              <span className="text-[#36a96a]">
                Casino Games Together
              </span>

            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              Organize different gaming categories inside one
              seamless casino environment.
            </p>

          </div>


          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">

            {gameTypes.map((game) => (

              <div
                key={game}
                className="group flex h-32 items-center justify-center rounded-2xl border border-gray-100 bg-white px-3 shadow-sm transition hover:-translate-y-2 hover:border-[#36a96a] hover:shadow-xl"
              >

                <div className="text-center">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f6ed] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">

                    <FiZap size={21} />

                  </div>

                  <p className="mt-3 text-sm font-bold">
                    {game}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ===================================================== */}
      {/* WEB + MOBILE */}
      {/* ===================================================== */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Multi-Device Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Your Casino

              <br />

              On Every

              <br />

              <span className="text-[#36a96a]">
                Screen
              </span>

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Deliver a consistent gaming experience across
              desktop, tablet and mobile devices.
            </p>


            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiMonitor
                  size={27}
                  className="text-[#36a96a]"
                />

                <h3 className="mt-4 font-bold">
                  Web Platform
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  A rich casino experience designed for desktop
                  users.
                </p>

              </div>


              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <FiSmartphone
                  size={27}
                  className="text-[#36a96a]"
                />

                <h3 className="mt-4 font-bold">
                  Mobile Experience
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Responsive interfaces for smartphones and tablets.
                </p>

              </div>

            </div>

          </div>


          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1605870445919-838d190e8e1b?auto=format&fit=crop&w=2000&q=90"
              alt="Casino platform"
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
                Build Your Casino Platform
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">

                Ready To Build Your

                <br />

                <span className="text-[#50c681]">
                  Casino Platform?
                </span>

              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Connect with our technology experts and discuss your
                casino platform requirements.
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

export default CasinoSoftware;