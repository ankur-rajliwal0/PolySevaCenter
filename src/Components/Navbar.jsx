import { useState } from "react";

import {
  FaBars,
  FaTimes,
  FaHandsHelping,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const phoneNumber = "919687703337";

  const navLinks = [
    {
      name: "Home",
      link: "#home",
    },
    {
      name: "About",
      link: "#about",
    },
    {
      name: "Services",
      link: "#services",
    },
    {
      name: "Process",
      link: "#process",
    },
    {
      name: "Contact",
      link: "#contact",
    },
  ];

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#08091c]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-xl shadow-lg shadow-pink-500/20">
            <FaHandsHelping />
          </div>

          <div>
            <h1 className="text-lg font-black tracking-wide">
              POLY SEVA
            </h1>

            <p className="text-[10px] font-semibold tracking-[0.2em] text-pink-300">
              CENTER
            </p>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="text-sm font-medium text-white/75 transition hover:text-pink-400"
            >
              {item.name}
            </a>
          ))}

          <a
            href={`tel:+${phoneNumber}`}
            className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-bold shadow-lg shadow-pink-500/20 transition hover:scale-105"
          >
            Call Now
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl lg:hidden"
        >
          {menuOpen ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0b0c22] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="text-sm font-semibold text-white/75"
              >
                {item.name}
              </a>
            ))}

            <a
              href={`tel:+${phoneNumber}`}
              className="rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-center font-bold"
            >
              Call Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;