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

const features = [
  {
    icon: FiZap,
    title: "Fast Gaming Experience",
    text: "Create smooth casino experiences with responsive interfaces and fast interactions.",
  },
  {
    icon: FiShield,
    title: "Secure Platform",
    text: "Build a secure architecture designed to protect platform activity and user information.",
  },
  {
    icon: FiGlobe,
    title: "Global Accessibility",
    text: "Create casino platforms that can support users across different markets and devices.",
  },
  {
    icon: FiLayers,
    title: "Multiple Casino Games",
    text: "Bring different casino game experiences together through a unified platform.",
  },
  {
    icon: FiUsers,
    title: "Player Management",
    text: "Manage player profiles, activity and platform interactions through centralized controls.",
  },
  {
    icon: FiTrendingUp,
    title: "Business Analytics",
    text: "Monitor important platform metrics and understand user engagement through analytics.",
  },
];

const platformFeatures = [
  "Modern casino interface",
  "Player registration",
  "User profiles",
  "Game lobby",
  "Game categories",
  "Promotional management",
  "Player activity",
  "Transaction management",
  "Admin dashboard",
  "Platform analytics",
  "Responsive design",
  "Multi-device support",
];

const casinoTypes = [
  {
    title: "Live Casino",
    text: "Create immersive live casino experiences with modern interfaces.",
  },
  {
    title: "Online Casino",
    text: "Build a complete digital casino platform with multiple game categories.",
  },
  {
    title: "Crypto Gaming",
    text: "Create casino experiences designed around digital-asset ecosystems.",
  },
  {
    title: "White Label Casino",
    text: "Launch a customizable casino platform under your own brand.",
  },
];

function CryptoCasino() {
  return (
    <main className="bg-white text-[#151515]">

      {/* HERO */}

      <section className="relative min-h-[690px] overflow-hidden bg-[#06130c]">

        <img
          src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=2400&q=90"
          alt="Crypto casino"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#06130c] via-[#06130c]/90 to-[#06130c]/30" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#06130c] via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[690px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <div className="mb-7 flex flex-wrap items-center gap-2 text-sm text-white/40">
              <span>Industries</span>
              <FiChevronRight size={14} />
              <span>Casino Game</span>
              <FiChevronRight size={14} />
              <span className="text-[#50c681]">
                Crypto Casino
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Crypto Casino
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">

              Build The

              <br />

              Future Of

              <br />

              <span className="text-[#50c681]">
                Online Casino
              </span>

            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Develop modern crypto casino platforms with engaging
              gaming experiences, responsive interfaces and scalable
              technology built around your business requirements.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Build Your Casino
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
              Crypto Gaming Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              A Modern Casino

              <br />

              <span className="text-[#36a96a]">
                Built For Digital Gaming
              </span>

            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Create a complete online casino experience with
              modern gaming interfaces, player management and
              scalable platform architecture.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Build your platform around your brand, target market
              and business model while keeping the experience
              intuitive across desktop and mobile.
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
              Platform Features
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              Everything You Need

              <br />

              For A Modern Casino

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Build a flexible casino platform with features designed
              for players, operators and business growth.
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


      {/* CASINO EXPERIENCE */}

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
                  Casino Experience
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Designed For Modern Players
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Player Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              A Casino Experience

              <br />

              Players Will Enjoy

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Create a clean and engaging casino interface where
              players can discover games, manage their profiles and
              navigate the platform with ease.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Modern game lobby",
                "Simple navigation",
                "Game categories",
                "Player profiles",
                "Responsive gameplay",
                "Personalized experience",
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


      {/* CASINO TYPES */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="max-w-3xl">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Casino Solutions
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">

              One Platform.

              <br />

              <span className="text-[#50c681]">
                Multiple Possibilities.
              </span>

            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Build the type of casino experience that matches your
              business model and audience.
            </p>

          </div>


          <div className="mt-14 grid gap-5 md:grid-cols-2">

            {casinoTypes.map((item, index) => (

              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-1 hover:border-[#50c681]/50 hover:bg-white/10"
              >

                <div className="flex items-center justify-between">

                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#50c681]/10 text-sm font-bold text-[#50c681]">
                    0{index + 1}
                  </span>

                  <FiArrowUpRight
                    className="text-white/30 transition group-hover:text-[#50c681]"
                  />

                </div>

                <h3 className="mt-7 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-md leading-7 text-white/40">
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* PLATFORM COMPONENTS */}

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
                Casino Infrastructure
              </span>

            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Combine player-facing features with powerful
              management tools to create a complete platform.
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


      {/* RESPONSIVE */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Cross-Platform
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">

              Your Casino

              <br />

              Everywhere

            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give users a consistent experience across desktop,
              smartphones and tablets with a responsive interface.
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
              src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=2000&q=90"
              alt="Online casino"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

              <p className="text-3xl font-bold text-[#50c681]">
                Multi
              </p>

              <p className="mt-1 text-sm text-white/50">
                Device
                <br />
                Casino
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

            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#43bd76]/10 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Crypto Casino Development
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">

                Ready To Build Your

                <br />

                <span className="text-[#50c681]">
                  Casino Platform?
                </span>

              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Turn your casino concept into a modern digital
                gaming platform designed around your business.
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

export default CryptoCasino;