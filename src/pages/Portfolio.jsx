import React, { useState } from "react";
import {
  FiArrowUpRight,
  FiChevronRight,
  FiCheckCircle,
} from "react-icons/fi";

const projects = [
  {
    title: "Stock Games",
    category: "iGaming",
    description:
      "A modern gaming platform designed to deliver an engaging and seamless user experience with powerful backend technology.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1800&q=90",
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Baazigar 7",
    category: "Sports Betting",
    description:
      "A feature-rich sports betting solution with an intuitive interface, real-time data and scalable architecture.",
    image:
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1800&q=90",
    technologies: ["Angular", "Node.js", "MySQL"],
  },
  {
    title: "NandiGold",
    category: "Gaming",
    description:
      "A visually engaging gaming platform built with performance, security and scalability at its core.",
    image:
      "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=1800&q=90",
    technologies: ["PHP", "MySQL", "JavaScript"],
  },
  {
    title: "Silver Coin Lotto",
    category: "Lottery",
    description:
      "A scalable lottery management platform with secure ticketing, automated processes and real-time reporting.",
    image:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=1800&q=90",
    technologies: ["PHP", "MySQL", "Angular"],
  },
  {
    title: "Poker Platform",
    category: "Poker",
    description:
      "A high-performance poker environment designed for real-time gameplay, tournaments and player engagement.",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1800&q=90",
    technologies: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Casino Platform",
    category: "Casino",
    description:
      "An immersive casino platform combining modern UI, secure transactions and a scalable gaming ecosystem.",
    image:
      "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=1800&q=90",
    technologies: ["React", "Java", "MySQL"],
  },
];

const categories = [
  "All",
  "iGaming",
  "Sports Betting",
  "Casino",
  "Poker",
  "Lottery",
  "Gaming",
];

const technologies = [
  "React",
  "Angular",
  "Node.js",
  "PHP",
  "Java",
  "MongoDB",
  "MySQL",
  "JavaScript",
];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="bg-white text-[#151515]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[620px] overflow-hidden bg-[#08150f]">

        <img
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=90"
          alt="Our portfolio"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#08150f] via-[#08150f]/95 to-[#08150f]/50" />

        <div className="relative mx-auto flex min-h-[620px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Our Portfolio
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.05] text-white md:text-6xl lg:text-8xl">
              Ideas
              <br />
              <span className="text-[#50c681]">
                Into Reality
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Explore some of the digital products and platforms we've
              designed and developed for businesses across the iGaming,
              sports betting and gaming industries.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          BREADCRUMB
      ===================================================== */}

      <div className="border-b border-gray-100">

        <div className="mx-auto flex max-w-[1350px] items-center gap-2 px-5 py-5 text-sm text-gray-400 md:px-8">

          <span>Home</span>

          <FiChevronRight size={14} />

          <span className="font-medium text-[#36a96a]">
            Portfolio
          </span>

        </div>

      </div>


      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto grid max-w-[1350px] items-center gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              What We Build
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Creating Digital
              <br />
              Products That
              <br />
              <span className="text-[#36a96a]">
                Make an Impact
              </span>
            </h2>

          </div>

          <div>

            <p className="leading-8 text-gray-500">
              Every project starts with a business challenge and ends with
              a solution designed around real-world requirements. Our team
              works across strategy, UI/UX, development, testing and
              deployment to create complete digital experiences.
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              From high-performance betting platforms to engaging casino,
              poker and lottery solutions, we build technology that is
              secure, scalable and ready for growth.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURED PROJECT
      ===================================================== */}

      <section className="px-5 pb-20 md:px-8 lg:pb-28">

        <div className="mx-auto max-w-[1350px]">

          <div className="mb-10">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Featured Project
            </p>

          </div>

          <article className="group grid overflow-hidden rounded-3xl bg-[#10291d] lg:grid-cols-2">

            <div className="relative min-h-[400px] overflow-hidden lg:min-h-[560px]">

              <img
                src={projects[0].image}
                alt={projects[0].title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            </div>

            <div className="flex flex-col justify-center p-8 text-white md:p-14 lg:p-16">

              <span className="w-fit rounded-full bg-[#43bd76] px-5 py-2 text-xs font-bold uppercase tracking-wider">
                {projects[0].category}
              </span>

              <h2 className="mt-7 text-4xl font-bold md:text-5xl">
                {projects[0].title}
              </h2>

              <p className="mt-6 leading-8 text-white/55">
                {projects[0].description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">

                {projects[0].technologies.map((technology) => (

                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60"
                  >
                    {technology}
                  </span>

                ))}

              </div>

              <a
                href="#projects"
                className="mt-9 flex w-fit items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-[#10291d]"
              >
                View Project
                <FiArrowUpRight />
              </a>

            </div>

          </article>

        </div>

      </section>


      {/* =====================================================
          PROJECT FILTER
      ===================================================== */}

      <section
        id="projects"
        className="bg-[#f4f7f5] px-5 py-20 md:px-8 lg:py-28"
      >

        <div className="mx-auto max-w-[1350px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Selected Work
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Our Projects
            </h2>

          </div>


          {/* FILTER BUTTONS */}

          <div className="mt-10 flex gap-3 overflow-x-auto pb-3 justify-start md:justify-center">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#10291d] text-white"
                    : "bg-white text-gray-500 hover:bg-[#43bd76] hover:text-white"
                }`}
              >
                {category}
              </button>

            ))}

          </div>


          {/* PROJECT GRID */}

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {filteredProjects.map((project) => (

              <article
                key={project.title}
                className="group overflow-hidden rounded-2xl bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                {/* IMAGE */}

                <div className="relative h-[280px] overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#36a96a]">
                    {project.category}
                  </span>

                  <div className="absolute bottom-5 left-5 right-5 flex translate-y-3 items-center justify-between opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">

                    <span className="text-sm font-semibold text-white">
                      View Case Study
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#43bd76] text-white">
                      <FiArrowUpRight />
                    </span>

                  </div>

                </div>


                {/* CONTENT */}

                <div className="p-7">

                  <h3 className="text-2xl font-bold transition group-hover:text-[#36a96a]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {project.description}
                  </p>


                  <div className="mt-6 flex flex-wrap gap-2">

                    {project.technologies.map((technology) => (

                      <span
                        key={technology}
                        className="rounded-full bg-[#f0f5f2] px-3 py-1.5 text-xs font-medium text-gray-500"
                      >
                        {technology}
                      </span>

                    ))}

                  </div>


                  <div className="mt-7 border-t border-gray-100 pt-5">

                    <a
                      href="#"
                      className="flex items-center justify-between font-semibold"
                    >

                      <span>
                        Explore Project
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f6ed] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                        <FiArrowUpRight />
                      </span>

                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          TECHNOLOGIES
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1200px]">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Technology Stack
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Built With Modern Technology
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
              We select the right technology stack according to the
              requirements, performance goals and scalability needs of
              every project.
            </p>

          </div>


          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">

            {technologies.map((technology) => (

              <div
                key={technology}
                className="flex h-28 items-center justify-center rounded-2xl border border-gray-100 bg-white text-lg font-bold text-gray-500 shadow-sm transition hover:-translate-y-1 hover:border-[#36a96a] hover:text-[#36a96a] hover:shadow-lg"
              >
                {technology}
              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY OUR PROJECTS
      ===================================================== */}

      <section className="bg-[#0b2116] px-5 py-24 text-white md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-14 lg:grid-cols-2">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Our Approach
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Why Businesses
              <br />
              Choose Our
              <br />
              <span className="text-[#50c681]">
                Solutions
              </span>
            </h2>

          </div>


          <div className="grid gap-4 sm:grid-cols-2">

            {[
              "Business-focused product strategy",
              "Clean and intuitive UI/UX",
              "Secure architecture",
              "High-performance development",
              "Scalable infrastructure",
              "Long-term technical support",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
              >

                <FiCheckCircle className="shrink-0 text-[#50c681]" />

                <span className="text-sm text-white/70">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#10291d]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-20">

            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Start Your Project
              </p>

              <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Your Next Big Idea
                <br />
                <span className="text-[#50c681]">
                  Starts Here.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Let's discuss your requirements and build a digital
                solution designed for your business.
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

export default Portfolio;