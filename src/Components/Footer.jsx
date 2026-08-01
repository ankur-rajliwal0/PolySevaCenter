import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  const phoneNumber = "919687703337";
  const whatsappNumber = "919687703337";

  const services = [
    "Japa Care",
    "Mother Care",
    "Father Care",
    "Child Care",
    "Home Servant",
    "Driver",
    "Cook",
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#08091c]">
      {/* Background Glow */}
      <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-pink-600/10 blur-[120px]" />

      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 text-xl font-black text-white shadow-lg shadow-pink-500/20">
                P
              </div>

              <div>
                <h2 className="text-xl font-black text-white">
                  Poly Seva
                </h2>

                <p className="text-xs font-semibold tracking-wider text-pink-400">
                  CENTER
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
              Reliable home care and family support services
              designed to help you find suitable assistance
              according to your needs.
            </p>

            {/* Contact Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`tel:+${phoneNumber}`}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1"
              >
                <FaPhoneAlt />

                Call Us
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-green-400/30 bg-green-500/10 px-5 py-3 text-sm font-bold text-green-400 transition hover:-translate-y-1 hover:bg-green-500/20"
              >
                <FaWhatsapp />

                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-black text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {[
                "Home",
                "About Us",
                "Services",
                "Why Choose Us",
                "Contact",
              ].map((link) => (
                <a
                  key={link}
                  href={`#${link
                    .toLowerCase()
                    .replaceAll(" ", "")}`}
                  className="w-fit text-sm text-white/50 transition hover:translate-x-1 hover:text-pink-400"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-black text-white">
              Our Services
            </h3>

            <div className="mt-6 grid gap-4">
              {services.map((service) => (
                <a
                  key={service}
                  href="#services"
                  className="w-fit text-sm text-white/50 transition hover:translate-x-1 hover:text-pink-400"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-black text-white">
              Contact Us
            </h3>

            <div className="mt-6 space-y-5">
              <a
                href={`tel:+${phoneNumber}`}
                className="flex items-start gap-4 text-sm text-white/55 transition hover:text-pink-300"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-400">
                  <FaPhoneAlt />
                </span>

                <span>
                  <span className="block text-xs text-white/35">
                    Call Us
                  </span>

                  <span className="mt-1 block font-semibold">
                    +91 96877 03337
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 text-sm text-white/55">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <FaMapMarkerAlt />
                </span>

                <span>
                  <span className="block text-xs text-white/35">
                    Service Location
                  </span>

                  <span className="mt-1 block leading-6">
                    Jaipur, Rajasthan
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center text-sm text-white/40 md:flex-row md:text-left">
          
          <p>
            © {new Date().getFullYear()} Poly Seva Center.
            All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Made with

            <FaHeart className="text-pink-500" />

            for better family support
          </p>

          {/* Scroll To Top */}
          <a
            href="#home"
            aria-label="Go to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-pink-400 transition hover:-translate-y-1 hover:border-pink-400/40 hover:bg-pink-500/10"
          >
            <FaArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;