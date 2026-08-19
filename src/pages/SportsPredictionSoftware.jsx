import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiCpu,
  FiDatabase,
  FiGlobe,
  FiMonitor,
  FiShield,
  FiSmartphone,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";

const features = [
  {
    icon: FiCpu,
    title: "Advanced Prediction Engine",
    text: "Build intelligent sports prediction experiences using powerful data-driven technology.",
  },
  {
    icon: FiDatabase,
    title: "Real-Time Sports Data",
    text: "Process live sports information and statistics to deliver timely prediction insights.",
  },
  {
    icon: FiTrendingUp,
    title: "Performance Analytics",
    text: "Analyze historical and current performance data to generate meaningful insights.",
  },
  {
    icon: FiZap,
    title: "Fast Predictions",
    text: "Deliver prediction results quickly through a high-performance and scalable platform.",
  },
  {
    icon: FiShield,
    title: "Secure Architecture",
    text: "A secure technology foundation designed to protect platform data and user information.",
  },
  {
    icon: FiGlobe,
    title: "Multiple Sports",
    text: "Support prediction experiences across multiple sports, leagues and competitions.",
  },
];

const predictionFeatures = [
  "Pre-match predictions",
  "Live match predictions",
  "Team performance analysis",
  "Player statistics",
  "Historical data analysis",
  "Match insights",
  "Prediction history",
  "Real-time updates",
  "Multiple sports",
  "Multiple competitions",
  "User management",
  "Reports & analytics",
];

const sports = [
  "Football",
  "Cricket",
  "Basketball",
  "Tennis",
  "Baseball",
  "Hockey",
  "Rugby",
  "Volleyball",
];

function SportsPredictionSoftware() {
  return (
    <main className="bg-white text-[#151515]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[680px] overflow-hidden bg-[#07150e]">

        <img
          src="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=2400&q=90"
          alt="Sports prediction software"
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
                Sports Prediction Software
              </span>
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Sports Prediction Software
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.03] text-white md:text-6xl lg:text-8xl">
              Turn Sports
              <br />
              Data Into
              <br />
              <span className="text-[#50c681]">
                Insights
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Create powerful sports prediction platforms that combine
              sports data, statistics and intelligent technology to deliver
              engaging prediction experiences.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Build Your Platform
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
              Data-Driven Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Smarter Sports
              <br />
              Predictions Through
              <br />
              <span className="text-[#36a96a]">
                Better Data
              </span>
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Sports prediction software combines sports statistics,
              historical performance and real-time information to create
              engaging prediction experiences for users.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Build a platform that allows users to explore upcoming
              matches, compare team and player performance and discover
              data-driven insights.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              The platform can be customized according to your business
              model, target audience and sports coverage.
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
              Powerful Tools For
              <br />
              Sports Predictions
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Create a complete sports prediction experience with
              intelligent technology, live data and powerful analytics.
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


      {/* =====================================================
          PREDICTION ENGINE
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div className="relative overflow-hidden rounded-3xl">

            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=90"
              alt="Sports analytics"
              className="h-[550px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#07150e]/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#50c681]">
                  Data Intelligence
                </p>

                <p className="mt-2 text-2xl font-bold text-white">
                  Sports Analytics & Predictions
                </p>

              </div>

            </div>

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Prediction Technology
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Transform Complex
              <br />
              Sports Data Into
              <br />
              <span className="text-[#36a96a]">
                Simple Insights
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Give users an intuitive way to explore sports information,
              statistics and prediction insights through a modern digital
              experience.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Team performance insights",
                "Player statistics",
                "Historical match data",
                "Upcoming match analysis",
                "Live event information",
                "Prediction history",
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
          PLATFORM FEATURES LIST
      ===================================================== */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-[.8fr_1.2fr]">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Complete Platform
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Everything You Need
              <br />
              For A
              <br />
              <span className="text-[#50c681]">
                Prediction Platform
              </span>
            </h2>

            <p className="mt-6 leading-8 text-white/50">
              Build a complete prediction ecosystem with the tools
              required for users and administrators.
            </p>

          </div>


          <div className="grid gap-3 sm:grid-cols-2">

            {predictionFeatures.map((feature) => (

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


      {/* =====================================================
          SPORTS
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Sports Coverage
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Predictions Across
              <br />
              <span className="text-[#36a96a]">
                Multiple Sports
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              Build a flexible prediction platform that can cover the
              sports and competitions that matter most to your audience.
            </p>

          </div>


          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">

            {sports.map((sport) => (

              <div
                key={sport}
                className="group flex h-32 items-center justify-center rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-2 hover:border-[#36a96a] hover:shadow-xl"
              >

                <div className="text-center">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e7f6ed] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                    <FiTrendingUp size={21} />
                  </div>

                  <p className="mt-3 font-bold">
                    {sport}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          WEB + MOBILE
      ===================================================== */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Multi-Device Experience
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Prediction Insights
              <br />
              On Every
              <br />
              <span className="text-[#36a96a]">
                Screen
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-500">
              Deliver a consistent and responsive experience across
              desktop, tablet and mobile devices so users can access
              prediction information wherever they are.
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
                  Rich prediction dashboards and detailed sports
                  information for desktop users.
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
                  Mobile-friendly prediction experience optimized for
                  smaller screens.
                </p>

              </div>

            </div>

          </div>


          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=90"
              alt="Sports prediction platform"
              className="h-[520px] w-full rounded-3xl object-cover"
            />

            <div className="absolute bottom-6 left-6 rounded-2xl bg-[#10291d] p-6 text-white shadow-2xl">

              <p className="text-3xl font-bold text-[#50c681]">
                Live
              </p>

              <p className="mt-1 text-sm text-white/50">
                Sports
                <br />
                Insights
              </p>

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

            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Build Your Platform
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Ready To Build A
                <br />
                <span className="text-[#50c681]">
                  Sports Prediction Platform?
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Discuss your idea with our technology experts and discover
                how we can help you create a powerful sports prediction
                solution.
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

export default SportsPredictionSoftware;