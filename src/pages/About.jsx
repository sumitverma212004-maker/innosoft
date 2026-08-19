import React from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiShield,
  FiUsers,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";

const values = [
  {
    icon: FiTarget,
    title: "Innovation",
    text: "We constantly explore new technologies and smarter ways to create powerful digital experiences.",
  },
  {
    icon: FiShield,
    title: "Security",
    text: "Security, reliability and compliance remain at the heart of every platform we build.",
  },
  {
    icon: FiUsers,
    title: "Expert Team",
    text: "Our experienced professionals combine technology expertise with deep industry knowledge.",
  },
  {
    icon: FiTrendingUp,
    title: "Scalability",
    text: "We build solutions that are ready to grow with your business and changing market demands.",
  },
];

const benefits = [
  "Experienced iGaming professionals",
  "Custom-built software solutions",
  "Advanced and scalable technology",
  "Security-focused architecture",
  "Fast time-to-market",
  "Long-term technical support",
];

function About() {
  return (
    <main className="bg-white text-[#151515]">

      {/* ================= HERO ================= */}

      <section className="relative min-h-[620px] overflow-hidden bg-[#08150f]">

        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=90"
          alt="Innosoft team"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#08150f] via-[#08150f]/90 to-[#08150f]/50" />

        <div className="relative mx-auto flex min-h-[620px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              About Innosoft
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.05] text-white md:text-6xl lg:text-8xl">
              Building
              <br />
              <span className="text-[#50c681]">
                Digital Possibilities
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              We are a technology-driven software development company
              focused on building innovative, scalable and future-ready
              digital solutions.
            </p>

          </div>

        </div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Who We Are
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Your Strategic Partner
              <br />
              in{" "}
              <span className="text-[#36a96a]">
                Digital Innovation
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              At Innosoft, we're more than just a software development
              company. We work as a strategic technology partner for
              businesses looking to transform ideas into powerful digital
              products.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Our expertise spans iGaming, sports betting, casino software,
              poker, lottery platforms and custom software development.
              We combine modern technology with practical business
              understanding to create solutions that deliver real value.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              From the first idea to launch and long-term growth, our team
              works closely with clients to create secure, scalable and
              engaging platforms.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#10291d] px-7 py-4 font-semibold text-white transition hover:bg-[#36a96a]"
            >
              Talk to Our Experts
              <FiArrowUpRight />
            </a>

          </div>


          <div className="relative">

            <div className="overflow-hidden rounded-3xl">

              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=90"
                alt="Team collaboration"
                className="h-[550px] w-full object-cover"
              />

            </div>

            <div className="absolute -bottom-7 -left-5 rounded-2xl bg-[#10291d] p-7 text-white shadow-2xl md:-left-8">

              <p className="text-4xl font-bold text-[#50c681]">
                10+
              </p>

              <p className="mt-1 text-sm text-white/60">
                Years of
                <br />
                Experience
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= MISSION / VISION ================= */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Our Purpose
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Driven by Ideas.
              <br />
              Powered by Technology.
            </h2>

          </div>


          <div className="mt-14 grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl bg-[#10291d] p-9 text-white md:p-12">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#43bd76]">
                <FiTarget size={24} />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Our Mission
              </h3>

              <p className="mt-5 leading-8 text-white/60">
                Our mission is to help businesses turn ambitious ideas
                into successful digital products through innovative
                technology, expert engineering and a customer-first
                approach.
              </p>

            </div>


            <div className="rounded-3xl bg-white p-9 shadow-sm md:p-12">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e5f6ec] text-[#36a96a]">
                <FiTrendingUp size={24} />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Our Vision
              </h3>

              <p className="mt-5 leading-8 text-gray-500">
                We aim to become a trusted global technology partner,
                creating future-ready software solutions that help
                businesses innovate, scale and compete in a rapidly
                changing digital world.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= VALUES ================= */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Our Values
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              What Drives Us
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              Our values guide the way we work, build products and create
              long-term relationships with our clients.
            </p>

          </div>


          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-gray-100 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e7f6ed] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {item.text}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ================= WHY US ================= */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Why Innosoft
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Technology That
              <br />
              Moves Your Business
              <br />
              <span className="text-[#50c681]">
                Forward
              </span>
            </h2>

            <p className="mt-7 max-w-xl leading-8 text-white/55">
              We bring together business strategy, product design and
              advanced engineering to deliver software that is built for
              today's requirements and tomorrow's growth.
            </p>

          </div>


          <div className="grid gap-4 sm:grid-cols-2">

            {benefits.map((benefit) => (

              <div
                key={benefit}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#43bd76] text-white">
                  <FiCheck />
                </span>

                <span className="text-sm font-medium text-white/80">
                  {benefit}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= STATS ================= */}

      <section className="px-5 py-20 md:px-8">

        <div className="mx-auto grid max-w-[1200px] overflow-hidden rounded-3xl bg-[#f4f7f5] sm:grid-cols-2 lg:grid-cols-4">

          <div className="border-b border-gray-200 p-8 text-center lg:border-b-0 lg:border-r">

            <p className="text-4xl font-bold text-[#36a96a]">
              10+
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Years Experience
            </p>

          </div>


          <div className="border-b border-gray-200 p-8 text-center sm:border-r lg:border-b-0">

            <p className="text-4xl font-bold text-[#36a96a]">
              100+
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Projects Delivered
            </p>

          </div>


          <div className="border-b border-gray-200 p-8 text-center lg:border-b-0 lg:border-r">

            <p className="text-4xl font-bold text-[#36a96a]">
              20+
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Countries Served
            </p>

          </div>


          <div className="p-8 text-center">

            <p className="text-4xl font-bold text-[#36a96a]">
              24/7
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Support
            </p>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#10291d]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-20">

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Let's Work Together
              </p>

              <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Have an Idea?
                <br />
                <span className="text-[#50c681]">
                  Let's Build It Together.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/55">
                Talk to our experts and discover how we can transform your
                idea into a scalable digital product.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-8 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Start a Conversation
                <FiArrowUpRight />
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;