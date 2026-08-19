import React from "react";
import {
  FiArrowUpRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";

const contactInfo = [
  {
    icon: FiMail,
    title: "Email Us",
    text: "info@innosoft-group.com",
    link: "mailto:info@innosoft-group.com",
  },
  {
    icon: FiPhone,
    title: "Call Us",
    text: "+1 000 000 0000",
    link: "tel:+10000000000",
  },
  {
    icon: FiMapPin,
    title: "Our Location",
    text: "United States",
    link: "#",
  },
  {
    icon: FiClock,
    title: "Working Hours",
    text: "Monday - Friday | 9:00 AM - 6:00 PM",
    link: "#",
  },
];

const services = [
  "iGaming Software",
  "Sports Betting Software",
  "Casino Game Development",
  "Poker Game Development",
  "Lottery Software",
  "Custom Software Development",
];

function Contact() {
  return (
    <main className="bg-white text-[#151515]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[580px] overflow-hidden bg-[#08150f]">

        <img
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2200&q=90"
          alt="Contact Innosoft"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#08150f] via-[#08150f]/95 to-[#08150f]/50" />

        <div className="relative mx-auto flex min-h-[580px] max-w-[1350px] items-center px-5 py-24 md:px-8">

          <div className="max-w-4xl">

            <p className="text-sm font-semibold uppercase tracking-[4px] text-[#50c681]">
              Get In Touch
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-[1.05] text-white md:text-6xl lg:text-8xl">
              Let's Talk
              <br />
              About Your
              <br />
              <span className="text-[#50c681]">
                Next Project
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Have an idea, a project or simply want to explore what's
              possible? Our experts are ready to help you turn your vision
              into a powerful digital solution.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT INFORMATION
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto max-w-[1350px]">

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {contactInfo.map((item) => {

              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.link}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e7f6ed] text-[#36a96a] transition group-hover:bg-[#36a96a] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.text}
                  </p>

                </a>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          FORM + INFO
      ===================================================== */}

      <section className="bg-[#f4f7f5] px-5 py-24 md:px-8 lg:py-32">

        <div className="mx-auto grid max-w-[1350px] gap-10 lg:grid-cols-[.8fr_1.2fr]">

          {/* LEFT */}

          <div className="rounded-3xl bg-[#10291d] p-8 text-white md:p-12 lg:p-14">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
              Start a Conversation
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
              Tell Us About
              <br />
              Your Project
            </h2>

            <p className="mt-6 leading-8 text-white/55">
              Whether you're launching a new platform, upgrading an
              existing system or exploring a new business idea, our team
              can help.
            </p>


            <div className="mt-10 space-y-5">

              {[
                "Free initial consultation",
                "Experienced technical team",
                "Custom solutions",
                "Transparent communication",
                "Long-term support",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <FiCheckCircle className="shrink-0 text-[#50c681]" />

                  <span className="text-sm text-white/70">
                    {item}
                  </span>

                </div>

              ))}

            </div>


            <div className="mt-12 border-t border-white/10 pt-8">

              <p className="text-xs uppercase tracking-[2px] text-white/30">
                Prefer direct communication?
              </p>

              <a
                href="mailto:info@innosoft-group.com"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-[#50c681]"
              >
                info@innosoft-group.com
                <FiArrowUpRight />
              </a>

            </div>

          </div>


          {/* RIGHT FORM */}

          <div className="rounded-3xl bg-white p-8 shadow-sm md:p-12 lg:p-14">

            <div className="mb-10">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
                Contact Form
              </p>

              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Let us hear your thoughts
              </h2>

            </div>


            <form className="space-y-5">

              {/* NAME */}

              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="How should we call you?"
                  className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none transition focus:border-[#36a96a] focus:ring-2 focus:ring-[#36a96a]/10"
                />

              </div>


              {/* EMAIL + PHONE */}

              <div className="grid gap-5 md:grid-cols-2">

                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none transition focus:border-[#36a96a] focus:ring-2 focus:ring-[#36a96a]/10"
                  />

                </div>


                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="Your phone number"
                    className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none transition focus:border-[#36a96a] focus:ring-2 focus:ring-[#36a96a]/10"
                  />

                </div>

              </div>


              {/* COMPANY */}

              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Company Name
                </label>

                <input
                  type="text"
                  placeholder="Your company name"
                  className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none transition focus:border-[#36a96a] focus:ring-2 focus:ring-[#36a96a]/10"
                />

              </div>


              {/* SERVICE */}

              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Interested In
                </label>

                <select
                  className="w-full rounded-xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-[#36a96a]"
                >

                  <option value="">
                    Select a service
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}

                </select>

              </div>


              {/* BUDGET */}

              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Project Budget
                </label>

                <select
                  className="w-full rounded-xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-[#36a96a]"
                >

                  <option value="">
                    Select your budget
                  </option>

                  <option>Under $10,000</option>
                  <option>$10,000 - $25,000</option>
                  <option>$25,000 - $50,000</option>
                  <option>$50,000 - $100,000</option>
                  <option>$100,000+</option>

                </select>

              </div>


              {/* MESSAGE */}

              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Your Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Tell us about your project..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-5 py-4 outline-none transition focus:border-[#36a96a] focus:ring-2 focus:ring-[#36a96a]/10"
                />

              </div>


              {/* BUTTON */}

              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#10291d] px-7 py-4 font-semibold text-white transition hover:bg-[#36a96a]"
              >
                Submit Your Inquiry
                <FiArrowUpRight />
              </button>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAP / LOCATION
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto max-w-[1350px]">

          <div className="mb-10 text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-[#36a96a]">
              Find Us
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Our Location
            </h2>

          </div>


          <div className="relative h-[450px] overflow-hidden rounded-3xl bg-[#e9eeeb]">

            <iframe
              title="Innosoft Location"
              src="https://www.google.com/maps?q=United%20States&output=embed"
              className="h-full w-full border-0 grayscale-[20%]"
              loading="lazy"
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="px-5 pb-24 md:px-8 lg:pb-32">

        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[#0b2418]">

          <div className="relative px-8 py-16 text-center md:px-16 md:py-20">

            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#43bd76]/20 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-semibold uppercase tracking-[3px] text-[#50c681]">
                Let's Build Together
              </p>

              <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Have an idea?
                <br />
                <span className="text-[#50c681]">
                  Let's make it happen.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/50">
                Connect with our experts and discover the right technology
                strategy for your next digital product.
              </p>

              <a
                href="mailto:info@innosoft-group.com"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#43bd76] px-8 py-4 font-semibold text-white transition hover:bg-[#35a966]"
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

export default Contact;