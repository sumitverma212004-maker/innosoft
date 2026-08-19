import React from "react";
import {
  FiArrowUpRight,
  FiSearch,
  FiCalendar,
  FiChevronRight,
} from "react-icons/fi";

const blogs = [
  {
    category: "Software Development",
    title:
      "How to Develop Hockey Betting Software: Key Features, Tech Stack, and Costs",
    date: "August 18, 2026",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=90",
  },
  {
    category: "Uncategorized",
    title:
      "What Are Prop Bets and Why Are They Important in Sports Betting Software?",
    date: "August 13, 2026",
    image:
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1400&q=90",
  },
  {
    category: "Sports Betting",
    title:
      "NBA Betting Software Development: Guide for Businesses and Startups",
    date: "August 8, 2026",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=90",
  },
  {
    category: "iGaming",
    title:
      "How to Choose the Right iGaming Software Development Company",
    date: "August 4, 2026",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=90",
  },
  {
    category: "Casino Software",
    title:
      "Live Casino Software Development: Features, Benefits and Technology",
    date: "July 29, 2026",
    image:
      "https://images.unsplash.com/photo-1605870445919-838d190e8e1b?auto=format&fit=crop&w=1400&q=90",
  },
  {
    category: "Technology",
    title:
      "How Modern Technology Is Transforming the iGaming Industry",
    date: "July 23, 2026",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=90",
  },
];

const categories = [
  "All",
  "iGaming",
  "Sports Betting",
  "Casino",
  "Software Development",
  "Technology",
];

function Blog() {
  return (
    <main className="bg-white text-[#151515]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#08150f]">

        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=90"
            alt="Blog"
            className="h-full w-full object-cover opacity-20"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#08150f] via-[#08150f]/95 to-[#08150f]/60" />
        </div>

        <div className="relative mx-auto max-w-[1350px] px-5 py-28 md:px-8 lg:py-36">

          <div className="max-w-4xl">

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Insights & Knowledge
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.05] text-white md:text-6xl lg:text-8xl">
              Our
              <span className="text-[#50c681]"> Blog</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Stay updated with the latest trends, technologies, insights
              and innovations shaping the iGaming and software development
              industry.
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
            Blog
          </span>

        </div>

      </div>


      {/* =====================================================
          FEATURED BLOG
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto max-w-[1350px]">

          <div className="mb-12">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Featured Insight
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Latest From Our Experts
            </h2>

          </div>


          <article className="group grid overflow-hidden rounded-3xl bg-[#f4f7f5] lg:grid-cols-2">

            <div className="relative min-h-[350px] overflow-hidden lg:min-h-[520px]">

              <img
                src={blogs[0].image}
                alt={blogs[0].title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute left-6 top-6 rounded-full bg-[#43bd76] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white">
                {blogs[0].category}
              </div>

            </div>


            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">

              <div className="flex items-center gap-2 text-sm text-gray-400">

                <FiCalendar />

                {blogs[0].date}

              </div>


              <h3 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">
                {blogs[0].title}
              </h3>


              <p className="mt-6 leading-8 text-gray-500">
                Explore the latest strategies, technologies and development
                practices that help modern businesses build powerful,
                scalable and engaging betting platforms.
              </p>


              <a
                href="#"
                className="mt-8 flex w-fit items-center gap-3 rounded-full bg-[#10291d] px-7 py-4 font-semibold text-white transition hover:bg-[#36a96a]"
              >
                Read Article

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                  <FiArrowUpRight />
                </span>

              </a>

            </div>

          </article>

        </div>

      </section>


      {/* =====================================================
          BLOG LIST
      ===================================================== */}

      <section className="bg-[#f5f7f6] px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto max-w-[1350px]">

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
                Latest Articles
              </p>

              <h2 className="mt-4 text-4xl font-bold md:text-5xl">
                Explore Our Blogs
              </h2>

            </div>


            {/* Search */}

            <div className="relative w-full lg:w-[320px]">

              <FiSearch
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <input
                type="text"
                placeholder="Search articles..."
                className="w-full rounded-full border border-gray-200 bg-white py-4 pl-12 pr-5 outline-none transition focus:border-[#36a96a]"
              />

            </div>

          </div>


          {/* Categories */}

          <div className="mt-10 flex gap-3 overflow-x-auto pb-2">

            {categories.map((category, index) => (

              <button
                key={category}
                className={`whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition ${
                  index === 0
                    ? "bg-[#10291d] text-white"
                    : "bg-white text-gray-500 hover:bg-[#43bd76] hover:text-white"
                }`}
              >
                {category}
              </button>

            ))}

          </div>


          {/* Cards */}

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {blogs.map((blog, index) => (

              <article
                key={blog.title}
                className="group overflow-hidden rounded-2xl bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                {/* Image */}

                <div className="relative h-[250px] overflow-hidden">

                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition group-hover:opacity-100" />

                  <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#36a96a]">
                    {blog.category}
                  </span>

                </div>


                {/* Content */}

                <div className="p-7">

                  <div className="flex items-center gap-2 text-xs text-gray-400">

                    <FiCalendar />

                    {blog.date}

                  </div>


                  <h3 className="mt-5 min-h-[85px] text-xl font-bold leading-8 transition group-hover:text-[#36a96a]">
                    {blog.title}
                  </h3>


                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    Discover useful insights, development strategies and
                    industry knowledge from our experienced team.
                  </p>


                  <div className="mt-7 border-t border-gray-100 pt-5">

                    <a
                      href="#"
                      className="flex items-center justify-between font-semibold"
                    >

                      <span>Read More</span>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf7ef] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                        <FiArrowUpRight />
                      </span>

                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>


          {/* Pagination */}

          <div className="mt-16 flex items-center justify-center gap-2">

            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-[#10291d] text-sm font-semibold text-white">
              1
            </button>

            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-semibold text-gray-500 hover:bg-[#43bd76] hover:text-white">
              2
            </button>

            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-semibold text-gray-500 hover:bg-[#43bd76] hover:text-white">
              3
            </button>

            <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-500 hover:bg-[#43bd76] hover:text-white">
              <FiChevronRight />
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          NEWSLETTER CTA
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="relative mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#0b2418]">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#43bd76]/20 blur-3xl" />

          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#43bd76]/10 blur-3xl" />


          <div className="relative grid items-center gap-10 p-8 md:p-14 lg:grid-cols-2 lg:p-20">

            <div>

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Stay Updated
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
                Get the Latest
                <br />
                iGaming Insights
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-white/55">
                Subscribe to receive the latest technology trends,
                development insights and industry updates directly in
                your inbox.
              </p>

            </div>


            <div>

              <div className="flex flex-col gap-3 sm:flex-row">

                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-full bg-white px-6 py-4 outline-none"
                />

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#43bd76] px-7 py-4 font-semibold text-white transition hover:bg-[#35a966]"
                >
                  Subscribe
                  <FiArrowUpRight />
                </button>

              </div>

              <p className="mt-4 text-xs text-white/35">
                We respect your privacy. No spam, ever.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="bg-[#f5f7f6] px-5 py-24 text-center md:px-8">

        <div className="mx-auto max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
            Let's Build Together
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
            Have an Idea?
            <br />
            <span className="text-[#36a96a]">
              Let's Make It Happen.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
            Talk to our experts and turn your next iGaming idea into a
            scalable digital product.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#10291d] px-8 py-4 font-semibold text-white transition hover:bg-[#36a96a]"
          >
            Start a Conversation
            <FiArrowUpRight />
          </a>

        </div>

      </section>

    </main>
  );
}

export default Blog;