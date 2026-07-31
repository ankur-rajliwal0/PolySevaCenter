import { useState } from "react";

import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaCheckCircle,
  FaUserNurse,
  FaBaby,
  FaHouseUser,
  FaCar,
  FaUtensils,
  FaHandsHelping,
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const phoneNumber = "919687703337";
  const whatsappNumber = "919687703337";

  const services = [
    {
      icon: <FaUserNurse />,
      title: "Japa Care",
      description:
        "Mother and newborn ke liye trained aur caring support, ghar par comfortable care ke saath.",
    },
    {
      icon: <FaBaby />,
      title: "Mother Care",
      description:
        "New mothers ke daily care, support aur recovery ke liye reliable service.",
    },
    {
      icon: <FaHandsHelping />,
      title: "Father Care",
      description:
        "Elderly aur family members ke liye respectful aur dependable home assistance.",
    },
    {
      icon: <FaBaby />,
      title: "Child Care",
      description:
        "Children ke liye responsible aur caring attendants ki facility.",
    },
    {
      icon: <FaHouseUser />,
      title: "Home Servant",
      description:
        "Daily household work ke liye verified aur suitable domestic help.",
    },
    {
      icon: <FaCar />,
      title: "Driver Service",
      description:
        "Personal aur family requirements ke liye professional driver support.",
    },
    {
      icon: <FaUtensils />,
      title: "Cook Service",
      description:
        "Ghar ke liye experienced cook aur daily meal preparation assistance.",
    },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  return (
    <main className="overflow-x-hidden bg-[#08091c] text-white">
      {/* NAVBAR */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#08091c]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-xl shadow-lg shadow-pink-500/20">
              <FaHandsHelping />
            </div>

            <div className="text-left">
              <h1 className="text-lg font-black tracking-wide">
                POLY SEVA
              </h1>

              <p className="text-[10px] font-semibold tracking-[0.2em] text-pink-300">
                CENTER
              </p>
            </div>
          </button>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-7 lg:flex">
            <button
              onClick={() => scrollToSection("home")}
              className="text-sm font-medium text-white/75 transition hover:text-pink-400"
            >
              Home
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-white/75 transition hover:text-pink-400"
            >
              About
            </button>

            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-medium text-white/75 transition hover:text-pink-400"
            >
              Services
            </button>

            <button
              onClick={() => scrollToSection("process")}
              className="text-sm font-medium text-white/75 transition hover:text-pink-400"
            >
              Process
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-white/75 transition hover:text-pink-400"
            >
              Contact
            </button>

            <a
              href={`tel:+${phoneNumber}`}
              className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 text-sm font-bold shadow-lg shadow-pink-500/20 transition hover:scale-105"
            >
              Call Now
            </a>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl lg:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0b0c22] px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-4">
              {[
                ["Home", "home"],
                ["About", "about"],
                ["Services", "services"],
                ["Process", "process"],
                ["Contact", "contact"],
              ].map(([name, id]) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="text-left text-sm font-semibold text-white/75"
                >
                  {name}
                </button>
              ))}

              <a
                href={`tel:+${phoneNumber}`}
                className="mt-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-center font-bold"
              >
                Call Now
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center pt-24"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute left-[-150px] top-20 h-[400px] w-[400px] rounded-full bg-purple-600/25 blur-[120px]" />

          <div className="absolute right-[-100px] top-32 h-[350px] w-[350px] rounded-full bg-pink-500/20 blur-[120px]" />

          <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8">
          {/* Left */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-400/10 px-4 py-2 text-sm font-semibold text-pink-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-pink-400" />
              Trusted Home Care & Support
            </div>

            <h2 className="max-w-3xl text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
              Caring Support
              <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                For Every Home
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              Poly Seva Center provides reliable support for Japa care,
              mother care, child care, home servants, drivers and cooks.
              Your family’s comfort and care is our priority.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={`tel:+${phoneNumber}`}
                className="flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-7 py-4 font-bold shadow-xl shadow-pink-500/20 transition hover:-translate-y-1"
              >
                <FaPhoneAlt />
                Call For Service
              </a>

              <button
                onClick={() => scrollToSection("services")}
                className="flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 font-bold transition hover:bg-white/10"
              >
                Explore Services
                <FaArrowRight />
              </button>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-4">
              <div>
                <h3 className="text-2xl font-black text-pink-400">7+</h3>
                <p className="mt-1 text-xs text-white/50">
                  Care Services
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-black text-purple-400">
                  Trusted
                </h3>
                <p className="mt-1 text-xs text-white/50">
                  Support Team
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-black text-blue-400">
                  Jaipur
                </h3>
                <p className="mt-1 text-xs text-white/50">
                  Service Area
                </p>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-r from-pink-500/20 to-purple-600/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[35px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] p-7 backdrop-blur-xl sm:p-10">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-pink-500/10 blur-3xl" />

              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 text-4xl shadow-xl shadow-pink-500/20">
                  <FaHandsHelping />
                </div>

                <p className="mt-8 text-sm font-bold uppercase tracking-[0.25em] text-pink-300">
                  Poly Seva Center
                </p>

                <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                  Care You Can
                  <span className="block text-purple-300">Depend On</span>
                </h3>

                <div className="mt-8 space-y-4">
                  {[
                    "Reliable home support",
                    "Family-focused care",
                    "Services according to your needs",
                    "Easy contact and quick assistance",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/70"
                    >
                      <FaCheckCircle className="shrink-0 text-pink-400" />
                      {item}
                    </div>
                  ))}
                </div>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-9 flex w-full items-center justify-center gap-3 rounded-2xl bg-green-500 px-5 py-4 font-bold transition hover:bg-green-600"
                >
                  <FaWhatsapp className="text-xl" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
              About Us
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Support That Feels
              <span className="block text-purple-300">Like Family</span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-white/60">
              Poly Seva Center helps families find suitable support for
              daily home needs, mother and child care, household work,
              cooking and driving requirements.
            </p>

            <p className="mt-5 leading-8 text-white/50">
              Our goal is to make it easier for families to connect with
              dependable service support according to their individual
              requirements.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
              Our Services
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Complete Support
              <span className="block text-purple-300">
                For Your Family
              </span>
            </h2>

            <p className="mt-5 leading-7 text-white/55">
              Choose the service you need and contact us for availability
              and further details.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-2 hover:border-pink-400/30 hover:bg-white/[0.07]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 text-2xl text-pink-300 transition group-hover:scale-110">
                  {service.icon}
                </div>

                <p className="mt-6 text-xs font-bold text-purple-300">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-2xl font-black">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/50">
                  {service.description}
                </p>

                <a
                  href={`tel:+${phoneNumber}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-pink-300 transition hover:gap-4"
                >
                  Enquire Now
                  <FaArrowRight />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section
        id="process"
        className="border-y border-white/5 bg-gradient-to-b from-purple-950/20 to-transparent py-24"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
              Simple Process
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Get Support In
              <span className="text-purple-300"> Four Easy Steps</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Contact Us", "Call or WhatsApp us with your requirement."],
              ["02", "Share Details", "Tell us the type of service you need."],
              ["03", "Get Assistance", "We guide you according to availability."],
              ["04", "Start Service", "Get the required support for your home."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-3xl border border-white/10 bg-[#0d0e25] p-7"
              >
                <p className="text-5xl font-black text-white/10">
                  {number}
                </p>

                <h3 className="mt-5 text-xl font-black">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-white/50">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="overflow-hidden rounded-[35px] border border-white/10 bg-gradient-to-r from-pink-600/20 via-purple-700/20 to-blue-600/20 p-8 sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="font-bold uppercase tracking-[0.25em] text-pink-300">
                  Contact Us
                </p>

                <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                  Need Home Care
                  <span className="block">Or Support?</span>
                </h2>

                <p className="mt-5 max-w-xl leading-8 text-white/60">
                  Contact Poly Seva Center and share your requirements.
                  Our team will help you with the available service options.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={`tel:+${phoneNumber}`}
                    className="flex items-center gap-4 text-white/80"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-pink-300">
                      <FaPhoneAlt />
                    </span>

                    <span>
                      <b className="block text-white">Call Us</b>
                      96877 03337
                    </span>
                  </a>

                  <div className="flex items-center gap-4 text-white/80">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-pink-300">
                      <FaMapMarkerAlt />
                    </span>

                    <span>
                      <b className="block text-white">Address</b>
                      249, Kamla Nehru Nagar, Hasanpura-C, Jaipur
                    </span>
                  </div>

                  <a
                    href="mailto:polysevacenter@gmail.com"
                    className="flex items-center gap-4 text-white/80"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-pink-300">
                      <FaEnvelope />
                    </span>

                    <span>
                      <b className="block text-white">Email</b>
                      polysevacenter@gmail.com
                    </span>
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#090a1d]/70 p-7 backdrop-blur-xl">
                <h3 className="text-2xl font-black">
                  Quick Contact
                </h3>

                <p className="mt-2 text-sm text-white/50">
                  Call or WhatsApp us for service details.
                </p>

                <a
                  href={`tel:+${phoneNumber}`}
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-4 font-bold"
                >
                  <FaPhoneAlt />
                  Call Now
                </a>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-3 rounded-2xl bg-green-500 px-5 py-4 font-bold"
                >
                  <FaWhatsapp className="text-xl" />
                  WhatsApp Us
                </a>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/40">
                  <FaClock />
                  Contact us for service availability
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-center text-sm text-white/40 sm:flex-row sm:text-left lg:px-8">
          <p>
            © {new Date().getFullYear()} Poly Seva Center. All rights
            reserved.
          </p>

          <p>Home Care • Family Support • Jaipur</p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl shadow-2xl transition hover:scale-110"
      >
        <FaWhatsapp />
      </a>
    </main>
  );
}

export default App;