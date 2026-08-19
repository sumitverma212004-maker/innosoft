import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiChevronDown,
  FiMenu,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // ================= SPORTS BETTING =================

  const sportsBettingLinks = [
    {
      name: "White Label Sportsbook",
      path: "/white-label-sportsbook",
    },
    {
      name: "Sportsbook Software",
      path: "/sportsbook-software",
    },
    {
      name: "Sports Prediction Software",
      path: "/sports-prediction-software",
    },
    {
      name: "Horse Racing Betting",
      path: "/horse-racing-betting",
    },
    {
      name: "Cricket Betting",
      path: "/cricket-betting",
    },
    {
      name: "Soccer Betting",
      path: "/soccer-betting",
    },
  ];

  // ================= CASINO =================

  const casinoLinks = [
    {
      name: "Casino Software",
      path: "/casino-software",
    },
    {
      name: "Slot Game Development",
      path: "/slot-game-development",
    },
    {
      name: "Poker Game Development",
      path: "/poker-game-development",
    },
    {
      name: "Crypto Casino",
      path: "/crypto-casino",
    },
    {
      name: "Aviator Game Development",
      path: "/aviator-game-development",
    },
  ];

  // ================= BLOCKCHAIN =================

  const blockchainLinks = [
    {
      name: "Ethereum",
      path: "/ethereum",
    },
    {
      name: "Polygon",
      path: "/polygon",
    },
    {
      name: "Solana",
      path: "/solana",
    },
    {
      name: "Cryptocurrency",
      path: "/cryptocurrency",
    },
    {
      name: "NFT Marketplace",
      path: "/nft-marketplace",
    },
    {
      name: "Blockchain Development",
      path: "/blockchain-development",
    },
  ];

  // ================= SERVICES =================

  const developmentServices = [
    "Web App Development",
    "React JS Development",
    "Mobile App Development",
    "Android App Development",
    "Flutter Development",
  ];

  const backendServices = [
    "Backend Development",
    "API Development",
    "Node JS Development",
    "Native Java Development",
    "Betting API",
  ];

  const marketingServices = [
    "Web3 Marketing",
    "Discord Marketing",
    "Sports Betting Marketing",
    "Online Poker Marketing",
  ];

  // ================= CLOSE MENUS =================

  const closeMenus = () => {
    setMobileOpen(false);
    setIndustriesOpen(false);
    setServicesOpen(false);
  };

  // ================= GO TOP =================

  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    closeMenus();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">

      <nav className="bg-white border-b border-gray-100">

        {/* ================= MAIN NAV ================= */}

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">

          <div className="h-[88px] flex items-center justify-between">

            {/* ================= LOGO ================= */}

            <Link
              to="/"
              onClick={goTop}
              className="flex items-center gap-3 shrink-0"
            >

              <div className="w-11 h-11 rounded-full bg-[#1F8F5F] flex items-center justify-center">

                <span className="text-white text-xl font-bold">
                  I
                </span>

              </div>

              <div className="leading-none">

                <h1 className="text-[22px] font-bold tracking-tight text-[#151515]">
                  INNOSOFT
                </h1>

                <p className="text-[8px] tracking-[4px] text-gray-400 mt-1">
                  GROUP
                </p>

              </div>

            </Link>


            {/* ================= DESKTOP NAV ================= */}

            <div className="hidden xl:flex items-center gap-8">

              {/* ================================================= */}
              {/* INDUSTRIES */}
              {/* ================================================= */}

              <div className="relative">

                <button
                  type="button"
                  onClick={() => {
                    setIndustriesOpen(!industriesOpen);
                    setServicesOpen(false);
                  }}
                  className={`flex items-center gap-1.5 text-[14px] font-medium transition ${
                    industriesOpen
                      ? "text-[#1F8F5F]"
                      : "text-[#222] hover:text-[#1F8F5F]"
                  }`}
                >

                  Industries

                  <FiChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      industriesOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>


                {/* ================= INDUSTRIES DROPDOWN ================= */}

                {industriesOpen && (

                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                    onMouseDown={(e) => e.stopPropagation()}
                  >

                    <div className="w-[820px] max-h-[calc(100vh-110px)] overflow-y-auto bg-white border border-gray-100 shadow-[0_20px_60px_rgba(0,0,0,0.12)] rounded-2xl p-7">

                      <div className="grid grid-cols-3 gap-8">

                        {/* ================= SPORTS ================= */}

                        <div>

                          <h3 className="font-bold text-[#171717] mb-4">
                            Sports Betting
                          </h3>

                          <div className="space-y-2">

                            {sportsBettingLinks.map((item) => (

                              <Link
                                key={item.name}
                                to={item.path}
                                onClick={goTop}
                                className="group flex items-center justify-between gap-2 text-sm text-gray-500 hover:text-[#1F8F5F] transition"
                              >

                                <span>
                                  {item.name}
                                </span>

                                <FiArrowUpRight
                                  size={14}
                                  className="opacity-0 group-hover:opacity-100 transition"
                                />

                              </Link>

                            ))}

                          </div>

                        </div>


                        {/* ================= CASINO ================= */}

                        <div>

                          <h3 className="font-bold text-[#171717] mb-4">
                            Casino Game
                          </h3>

                          <div className="space-y-2">

                            {casinoLinks.map((item) => (

                              <Link
                                key={item.name}
                                to={item.path}
                                onClick={goTop}
                                className="group flex items-center justify-between gap-2 text-sm text-gray-500 hover:text-[#1F8F5F] transition"
                              >

                                <span>
                                  {item.name}
                                </span>

                                <FiArrowUpRight
                                  size={14}
                                  className="opacity-0 group-hover:opacity-100 transition"
                                />

                              </Link>

                            ))}

                          </div>

                        </div>


                        {/* ================= BLOCKCHAIN ================= */}

                        <div>

                          <h3 className="font-bold text-[#171717] mb-4">
                            Blockchain
                          </h3>

                          <div className="space-y-2">

                            {blockchainLinks.map((item) => (

                              <Link
                                key={item.name}
                                to={item.path}
                                onClick={goTop}
                                className="group flex items-center justify-between gap-2 text-sm text-gray-500 hover:text-[#1F8F5F] transition"
                              >

                                <span>
                                  {item.name}
                                </span>

                                <FiArrowUpRight
                                  size={14}
                                  className="opacity-0 group-hover:opacity-100 transition"
                                />

                              </Link>

                            ))}

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                )}

              </div>


              {/* ================================================= */}
              {/* SERVICES */}
              {/* ================================================= */}

              <div className="relative">

                <button
                  type="button"
                  onClick={() => {
                    setServicesOpen(!servicesOpen);
                    setIndustriesOpen(false);
                  }}
                  className={`flex items-center gap-1.5 text-[14px] font-medium transition ${
                    servicesOpen
                      ? "text-[#1F8F5F]"
                      : "text-[#222] hover:text-[#1F8F5F]"
                  }`}
                >

                  Services

                  <FiChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>


                {/* ================= SERVICES DROPDOWN ================= */}

                {servicesOpen && (

                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4">

                    <div className="w-[700px] bg-white border border-gray-100 shadow-[0_20px_60px_rgba(0,0,0,0.12)] rounded-2xl p-7">

                      <div className="grid grid-cols-3 gap-7">

                        {/* DEVELOPMENT */}

                        <div>

                          <h3 className="font-bold mb-4 text-[#171717]">
                            Development
                          </h3>

                          <div className="space-y-2">

                            {developmentServices.map((item) => (

                              <Link
                                key={item}
                                to="/services"
                                onClick={goTop}
                                className="block text-sm text-gray-500 hover:text-[#1F8F5F] transition"
                              >
                                {item}
                              </Link>

                            ))}

                          </div>

                        </div>


                        {/* BACKEND */}

                        <div>

                          <h3 className="font-bold mb-4 text-[#171717]">
                            Backend
                          </h3>

                          <div className="space-y-2">

                            {backendServices.map((item) => (

                              <Link
                                key={item}
                                to="/services"
                                onClick={goTop}
                                className="block text-sm text-gray-500 hover:text-[#1F8F5F] transition"
                              >
                                {item}
                              </Link>

                            ))}

                          </div>

                        </div>


                        {/* MARKETING */}

                        <div>

                          <h3 className="font-bold mb-4 text-[#171717]">
                            Marketing
                          </h3>

                          <div className="space-y-2">

                            {marketingServices.map((item) => (

                              <Link
                                key={item}
                                to="/services"
                                onClick={goTop}
                                className="block text-sm text-gray-500 hover:text-[#1F8F5F] transition"
                              >
                                {item}
                              </Link>

                            ))}

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                )}

              </div>


              {/* ================= NORMAL LINKS ================= */}

              <Link
                to="/blog"
                onClick={goTop}
                className="text-[14px] font-medium text-[#222] hover:text-[#1F8F5F] transition"
              >
                Blog
              </Link>

              <Link
                to="/about"
                onClick={goTop}
                className="text-[14px] font-medium text-[#222] hover:text-[#1F8F5F] transition"
              >
                About Us
              </Link>

              <Link
                to="/portfolio"
                onClick={goTop}
                className="text-[14px] font-medium text-[#222] hover:text-[#1F8F5F] transition"
              >
                Portfolio
              </Link>

              <Link
                to="/contact"
                onClick={goTop}
                className="text-[14px] font-medium text-[#222] hover:text-[#1F8F5F] transition"
              >
                Contact Us
              </Link>

            </div>


            {/* ================= CTA ================= */}

            <Link
              to="/contact"
              onClick={goTop}
              className="hidden lg:flex items-center gap-2 bg-[#1F8F5F] hover:bg-[#17764D] text-white px-6 py-3 rounded-full text-sm font-semibold transition"
            >

              Talk to Us

              <FiArrowUpRight size={17} />

            </Link>


            {/* ================= MOBILE ================= */}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-gray-100"
            >

              {mobileOpen ? (
                <FiX size={23} />
              ) : (
                <FiMenu size={23} />
              )}

            </button>

          </div>

        </div>


        {/* ================================================= */}
        {/* MOBILE MENU */}
        {/* ================================================= */}

        {mobileOpen && (

          <div className="xl:hidden bg-white border-t border-gray-100 shadow-lg max-h-[calc(100vh-88px)] overflow-y-auto">

            <div className="px-6 py-6 space-y-1">

              <Link
                to="/"
                onClick={goTop}
                className="block px-4 py-3 rounded-lg font-medium hover:bg-gray-50 hover:text-[#1F8F5F]"
              >
                Home
              </Link>

              <Link
                to="/about"
                onClick={goTop}
                className="block px-4 py-3 rounded-lg font-medium hover:bg-gray-50 hover:text-[#1F8F5F]"
              >
                About Us
              </Link>


              {/* MOBILE INDUSTRIES */}

              <div>

                <button
                  type="button"
                  onClick={() => {
                    setIndustriesOpen(!industriesOpen);
                    setServicesOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium hover:bg-gray-50"
                >

                  <span>
                    Industries
                  </span>

                  <FiChevronDown
                    className={`transition ${
                      industriesOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>


                {industriesOpen && (

                  <div className="ml-4 mt-1 space-y-4 border-l border-gray-200 pl-3">

                    {/* SPORTS */}

                    <div>

                      <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Sports Betting
                      </p>

                      {sportsBettingLinks.map((item) => (

                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={goTop}
                          className="block px-3 py-2 text-sm text-gray-500 hover:text-[#1F8F5F]"
                        >
                          {item.name}
                        </Link>

                      ))}

                    </div>


                    {/* CASINO */}

                    <div>

                      <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Casino Game
                      </p>

                      {casinoLinks.map((item) => (

                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={goTop}
                          className="block px-3 py-2 text-sm text-gray-500 hover:text-[#1F8F5F]"
                        >
                          {item.name}
                        </Link>

                      ))}

                    </div>


                    {/* BLOCKCHAIN */}

                    <div>

                      <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Blockchain
                      </p>

                      {blockchainLinks.map((item) => (

                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={goTop}
                          className="block px-3 py-2 text-sm text-gray-500 hover:text-[#1F8F5F]"
                        >
                          {item.name}
                        </Link>

                      ))}

                    </div>

                  </div>

                )}

              </div>


              {/* SERVICES */}

              <div>

                <button
                  type="button"
                  onClick={() => {
                    setServicesOpen(!servicesOpen);
                    setIndustriesOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-medium hover:bg-gray-50"
                >

                  <span>
                    Services
                  </span>

                  <FiChevronDown
                    className={`transition ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>


                {servicesOpen && (

                  <div className="ml-4 mt-1 space-y-4 border-l border-gray-200 pl-3">

                    <div>

                      <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Development
                      </p>

                      {developmentServices.map((item) => (

                        <Link
                          key={item}
                          to="/services"
                          onClick={goTop}
                          className="block px-3 py-2 text-sm text-gray-500 hover:text-[#1F8F5F]"
                        >
                          {item}
                        </Link>

                      ))}

                    </div>

                    <div>

                      <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Backend
                      </p>

                      {backendServices.map((item) => (

                        <Link
                          key={item}
                          to="/services"
                          onClick={goTop}
                          className="block px-3 py-2 text-sm text-gray-500 hover:text-[#1F8F5F]"
                        >
                          {item}
                        </Link>

                      ))}

                    </div>

                    <div>

                      <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Marketing
                      </p>

                      {marketingServices.map((item) => (

                        <Link
                          key={item}
                          to="/services"
                          onClick={goTop}
                          className="block px-3 py-2 text-sm text-gray-500 hover:text-[#1F8F5F]"
                        >
                          {item}
                        </Link>

                      ))}

                    </div>

                  </div>

                )}

              </div>


              <Link
                to="/portfolio"
                onClick={goTop}
                className="block px-4 py-3 rounded-lg font-medium hover:bg-gray-50 hover:text-[#1F8F5F]"
              >
                Portfolio
              </Link>

              <Link
                to="/blog"
                onClick={goTop}
                className="block px-4 py-3 rounded-lg font-medium hover:bg-gray-50 hover:text-[#1F8F5F]"
              >
                Blog
              </Link>

              <Link
                to="/contact"
                onClick={goTop}
                className="block mt-4 text-center bg-[#1F8F5F] text-white px-5 py-3 rounded-full font-semibold"
              >
                Talk to Us
              </Link>

            </div>

          </div>

        )}

      </nav>

    </header>
  );
}

export default Navbar;