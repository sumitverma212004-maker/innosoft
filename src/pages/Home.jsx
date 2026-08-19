import React from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiCheck,
  FiShield,
  FiCode,
  FiClock,
  FiLock,
} from "react-icons/fi";

const solutions = [
  {
    title: "Sports Betting Software Solutions",
    text: "Deliver seamless real-time action with tailored sports betting engines, live odds, and market depth. We support traditional and crypto payments.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1600&q=90",
  },
  {
    title: "Live Casino Software",
    text: "Bring the thrill of a real casino online with live-streamed tables, interactive chat, and fair play technology.",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=90",
  },
  {
    title: "Scalable Lottery Management Software",
    text: "Launch nationwide or niche lotteries with secure ticketing, random draw engines, real-time reporting and compliance-ready architecture.",
    image:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=1600&q=90",
  },
  {
    title: "Next-Gen Poker Game Development",
    text: "From Texas Hold'em to custom variants, our poker software supports real-time play, tournaments, chat and leaderboards.",
    image:
      "https://images.unsplash.com/photo-1518544889287-1c9c2b0a0c2e?auto=format&fit=crop&w=1600&q=90",
  },
  {
    title: "High-Performance Slot Game Development",
    text: "Vibrant and dynamic slot titles optimized for mobile and desktop with smart jackpots and engaging bonus features.",
    image:
      "https://images.unsplash.com/photo-1518894781321-630e638d0742?auto=format&fit=crop&w=1600&q=90",
  },
];

const offerings = [
  "iGaming Platform Development",
  "Sports Betting Software",
  "Casino Game Development",
  "iGaming Platform Modernization",
  "Slot Game Development",
  "Sweepstakes Casino Software",
  "Poker Game Development",
  "Sports Betting / Casino APIs",
  "Lottery Management Software",
  "Sports Prediction Software",
  "Crypto Payment Integration",
  "White Label Solutions",
  "Turnkey iGaming Solutions",
  "iGaming Retail Solutions",
  "Gaming Licenses",
  "iGaming Marketing Solutions",
];

const process = [
  {
    number: "01",
    title: "Idea Discussion",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "02",
    title: "Innosoft Architects and Specialists",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "03",
    title: "Research, Analysis & Blueprint",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "04",
    title: "System and Prototype Design",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "05",
    title: "Implementation, Testing & Debugging",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "06",
    title: "Launch and Marketing",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=90",
  },
];

const advantages = [
  {
    icon: FiCheck,
    title: "No Revenue Share - 100% Yours",
  },
  {
    icon: FiCode,
    title: "Complete Ownership of Source Code",
  },
  {
    icon: FiShield,
    title: "Tailored Crypto-Ready Platforms",
  },
  {
    icon: FiClock,
    title: "Fast Time-to-Market",
  },
  {
    icon: FiLock,
    title: "Robust Security & Compliance",
  },
];

const technologies = [
  "PHP",
  "Swift",
  "Angular",
  "Java",
  "MongoDB",
  "MySQL",
  "Node.js",
];

const blogs = [
  {
    category: "Software Development",
    title:
      "How to Develop Hockey Betting Software: Key Features, Tech Stack, and Costs",
    date: "August 18, 2026",
  },
  {
    category: "Uncategorized",
    title:
      "What Are Prop Bets and Why Are They Important in Sports Betting Software?",
    date: "August 13, 2026",
  },
  {
    category: "Sports Betting",
    title:
      "NBA Betting Software Development: Guide for Businesses and Startups",
    date: "August 8, 2026",
  },
];

function Home() {
  return (
    <main className="bg-white text-[#171717]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[720px] overflow-hidden bg-[#07140f]">

        <img
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=2200&q=90"
          alt="iGaming technology"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#07140f] via-[#07140f]/90 to-[#07140f]/30" />

        <div className="relative mx-auto flex min-h-[720px] max-w-[1400px] items-center px-6 py-32 lg:px-10">

          <div className="max-w-4xl">

            <p className="mb-6 text-sm font-semibold uppercase tracking-[3px] text-[#5cc98a]">
              iGaming Software Solutions
            </p>

            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-8xl">
              Build, Launch,
              <br />
              and Scale with
              <br />
              <span className="text-[#52c783]">
                Elite iGaming
              </span>{" "}
              Solutions
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
              From casino platforms to betting systems, our full-stack
              iGaming software is built for speed, scalability, and
              compliance. We combine best-in-class UI with intelligent
              back-ends to keep players engaged and operators ahead.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#solutions"
                className="group flex items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
              >
                Read More

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-1">
                  <FiArrowRight />
                </span>
              </a>

              <a
                href="#contact"
                className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-[#43bd76]"
              >
                Talk to Our Experts
                <FiArrowUpRight />
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SOLUTIONS
      ===================================================== */}

      <section
        id="solutions"
        className="px-5 py-20 md:px-8 lg:py-28"
      >

        <div className="mx-auto max-w-[1350px]">

          <div className="mb-14 text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Our Expertise
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Complete iGaming Solutions
            </h2>

          </div>


          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {solutions.map((item, index) => (

              <article
                key={item.title}
                className={`group overflow-hidden rounded-2xl bg-[#f5f7f6] ${
                  index === 3 ? "lg:col-span-1" : ""
                }`}
              >

                <div className="relative h-[270px] overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                </div>

                <div className="p-7">

                  <h3 className="text-xl font-bold leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {item.text}
                  </p>

                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#29985c]"
                  >
                    Read More
                    <FiArrowUpRight />
                  </a>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="px-5 py-10 md:px-8">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#0b2418]">

          <div className="flex flex-col items-center justify-between gap-8 px-8 py-14 text-center md:flex-row md:px-14 md:text-left">

            <div>

              <p className="text-sm uppercase tracking-[2px] text-[#55c985]">
                Ready to Build?
              </p>

              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Shape Your Idea Into a New-Age,
                <br />
                Profitable Solution
              </h2>

            </div>

            <a
              href="#contact"
              className="flex shrink-0 items-center gap-3 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white hover:bg-[#35a966]"
            >
              Connect With Us Now
              <FiArrowUpRight />
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          OFFERINGS
      ===================================================== */}

      <section className="py-24 lg:py-32">

        <div className="mx-auto max-w-[1350px] px-5 md:px-8">

          <div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
                Our Services
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
                Explore Our
                <br />
                Complete Suite of
                <br />
                <span className="text-[#36a96a]">
                  iGaming Offerings
                </span>
              </h2>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#10291d] px-7 py-4 font-semibold text-white"
              >
                Talk to Our Experts
                <FiArrowUpRight />
              </a>

            </div>


            <div className="grid gap-3 sm:grid-cols-2">

              {offerings.map((item, index) => (

                <a
                  key={item}
                  href="#contact"
                  className="group flex items-center justify-between border-b border-gray-200 py-5"
                >

                  <div className="flex gap-4">

                    <span className="text-xs font-bold text-[#36a96a]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="font-medium">
                      {item}
                    </span>

                  </div>

                  <FiArrowUpRight className="text-gray-300 transition group-hover:text-[#36a96a]" />

                </a>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          ABOUT
      ===================================================== */}

      <section className="bg-[#f4f7f5] py-24 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 px-5 md:px-8 lg:grid-cols-2">

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=90"
              alt="Innosoft team"
              className="h-[550px] w-full rounded-3xl object-cover"
            />

          </div>


          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              About Us
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Your Strategic Partner
              <br />
              in{" "}
              <span className="text-[#36a96a]">
                iGaming
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              At Innosoft, we're more than just an iGaming software
              provider. We're your strategic partner in building engaging,
              next-level gaming experiences.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              With years of industry expertise, we specialize in developing
              innovative, future-ready solutions across sports betting,
              live casino, slots, poker, and lottery platforms.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Our team blends creative design, advanced technology, and a
              deep understanding of player behavior to deliver software
              that meets market demands.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#10291d] px-7 py-4 font-semibold text-white"
            >
              Launch Your Platform
              <FiArrowUpRight />
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROCESS
      ===================================================== */}

      <section className="py-24 lg:py-32">

        <div className="mx-auto max-w-[1350px] px-5 md:px-8">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
                Our Process
              </p>

              <h2 className="mt-4 text-4xl font-bold md:text-5xl">
                Our Proven Process to Build
                <br />
                <span className="text-[#36a96a]">
                  Winning Platforms
                </span>
              </h2>

            </div>

            <a
              href="#contact"
              className="flex w-fit items-center gap-2 rounded-full border border-gray-200 px-6 py-3 font-semibold"
            >
              Request a Quote
              <FiArrowUpRight />
            </a>

          </div>


          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {process.map((item) => (

              <div
                key={item.number}
                className="group overflow-hidden rounded-2xl bg-[#f5f7f6]"
              >

                <div className="relative h-52 overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white font-bold text-[#36a96a]">
                    {item.number}
                  </span>

                </div>

                <div className="p-6">

                  <h3 className="font-bold">
                    {item.title}
                  </h3>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          INDUSTRY SLIDER STYLE
      ===================================================== */}

      <section className="bg-[#0c2117] py-8">

        <div className="mx-auto flex max-w-[1350px] items-center justify-between gap-5 overflow-hidden px-5 md:px-8">

          <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
            <FiChevronLeft />
          </button>

          <div className="flex flex-1 justify-around gap-8 overflow-hidden text-center text-sm font-semibold uppercase tracking-[2px] text-white/70">

            <span className="whitespace-nowrap text-[#54c985]">
              Sports Betting
            </span>

            <span className="whitespace-nowrap">
              Game Development
            </span>

            <span className="whitespace-nowrap">
              Fantasy Sports
            </span>

            <span className="whitespace-nowrap">
              Social
            </span>

          </div>

          <button className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
            <FiChevronRight />
          </button>

        </div>

      </section>


      {/* =====================================================
          WHY INNOSOFT
      ===================================================== */}

      <section className="py-24 lg:py-32">

        <div className="mx-auto max-w-[1350px] px-5 md:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Why Choose Us
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              What Sets Innosoft Group Apart
              <br />
              in iGaming Development?
            </h2>

            <p className="mt-6 leading-7 text-gray-500">
              We combine technology, security, ownership and speed to
              create powerful platforms for ambitious businesses.
            </p>

          </div>


          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">

            {advantages.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-100 p-7 text-center transition hover:-translate-y-2 hover:shadow-xl"
                >

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f6ed] text-[#36a96a]">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-6 text-sm font-bold leading-6">
                    {item.title}
                  </h3>

                </div>
              );
            })}

          </div>


          <div className="mt-12 text-center">

            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#10291d] px-8 py-4 font-semibold text-white"
            >
              Contact Us
              <FiArrowUpRight />
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          TRUSTED / CLIENTS
      ===================================================== */}

      <section className="bg-[#f5f7f6] py-24">

        <div className="mx-auto max-w-[1350px] px-5 md:px-8">

          <p className="text-center text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
            Trusted By
          </p>

          <h2 className="mt-4 text-center text-3xl font-bold md:text-4xl">
            Our Clients & Partners
          </h2>


          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">

            {[
              "Silver Coin Lotto",
              "Adda52",
              "MG Poker",
              "GameRoom",
              "Poker Game",
              "New Project",
              "Gaming Partner",
              "Data Partner",
            ].map((client) => (

              <div
                key={client}
                className="flex h-28 items-center justify-center rounded-xl bg-white text-center text-sm font-bold text-gray-400 shadow-sm"
              >
                {client}
              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          TECHNOLOGIES
      ===================================================== */}

      <section className="py-24">

        <div className="mx-auto max-w-[1200px] px-5 md:px-8">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Technology
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Technologies We Serve
            </h2>

          </div>


          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">

            {technologies.map((tech) => (

              <div
                key={tech}
                className="flex h-28 items-center justify-center rounded-2xl border border-gray-100 bg-white font-bold text-gray-500 shadow-sm transition hover:border-[#36a96a] hover:text-[#36a96a]"
              >
                {tech}
              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          PORTFOLIO
      ===================================================== */}

      <section className="bg-[#f5f7f6] py-24 lg:py-32">

        <div className="mx-auto max-w-[1350px] px-5 md:px-8">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
                Portfolio
              </p>

              <h2 className="mt-4 text-4xl font-bold md:text-5xl">
                Our Successful Projects
              </h2>

            </div>

            <a
              href="#contact"
              className="flex w-fit items-center gap-2 font-semibold text-[#36a96a]"
            >
              View Portfolio
              <FiArrowUpRight />
            </a>

          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {[
              {
                name: "Stock Games",
                image:
                  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1500&q=90",
              },
              {
                name: "Baazigar 7",
                image:
                  "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=1500&q=90",
              },
              {
                name: "NandiGold",
                image:
                  "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=1500&q=90",
              },
            ].map((project) => (

              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl bg-white"
              >

                <div className="h-72 overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                </div>

                <div className="flex items-center justify-between p-6">

                  <h3 className="font-bold">
                    {project.name}
                  </h3>

                  <FiArrowUpRight className="text-[#36a96a]" />

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          BLOGS
      ===================================================== */}

      <section className="py-24 lg:py-32">

        <div className="mx-auto max-w-[1350px] px-5 md:px-8">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Insights
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Our Blogs
            </h2>

          </div>


          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {blogs.map((blog) => (

              <article
                key={blog.title}
                className="rounded-2xl border border-gray-100 p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >

                <span className="text-xs font-bold uppercase tracking-[2px] text-[#36a96a]">
                  {blog.category}
                </span>

                <h3 className="mt-5 text-xl font-bold leading-8">
                  {blog.title}
                </h3>

                <p className="mt-5 text-sm text-gray-400">
                  {blog.date}
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 font-semibold"
                >
                  Read More
                  <FiArrowUpRight />
                </a>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section
        id="contact"
        className="bg-[#0b2116] py-24 lg:py-32"
      >

        <div className="mx-auto max-w-[1200px] px-5 md:px-8">

          <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2">

            <div className="bg-[#102d1f] p-8 text-white md:p-12 lg:p-16">

              <p className="text-sm uppercase tracking-[3px] text-[#55c985]">
                Contact Us
              </p>

              <h2 className="mt-5 text-4xl font-bold md:text-5xl">
                Let us hear
                <br />
                your thoughts
              </h2>

              <p className="mt-6 leading-8 text-white/60">
                If you have any questions about our consulting services,
                please contact us.
              </p>

            </div>


            <form className="space-y-5 p-8 md:p-12 lg:p-14">

              <input
                type="text"
                placeholder="How we should call you?"
                className="w-full rounded-lg border border-gray-200 px-5 py-4 outline-none focus:border-[#36a96a]"
              />

              <input
                type="email"
                placeholder="Enter a valid mail id"
                className="w-full rounded-lg border border-gray-200 px-5 py-4 outline-none focus:border-[#36a96a]"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                className="w-full rounded-lg border border-gray-200 px-5 py-4 outline-none focus:border-[#36a96a]"
              />

              <input
                type="text"
                placeholder="Skype / WhatsApp"
                className="w-full rounded-lg border border-gray-200 px-5 py-4 outline-none focus:border-[#36a96a]"
              />

              <select className="w-full rounded-lg border border-gray-200 bg-white px-5 py-4 outline-none focus:border-[#36a96a]">
                <option>Interested In</option>
                <option>Sports Betting</option>
                <option>Casino Game Development</option>
                <option>Poker Game Development</option>
                <option>Lottery Management</option>
                <option>Blockchain</option>
              </select>

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full resize-none rounded-lg border border-gray-200 px-5 py-4 outline-none focus:border-[#36a96a]"
              />

              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#102d1f] px-6 py-4 font-semibold text-white hover:bg-[#36a96a]"
              >
                Submit
                <FiArrowUpRight />
              </button>

            </form>

          </div>

        </div>

      </section>


    </main>
  );
}

export default Home;