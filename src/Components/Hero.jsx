import {
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaCheckCircle,
  FaHandsHelping,
} from "react-icons/fa";
import heropic from "../assets/images/HeroImgCare.png"

function Hero() {
  const phoneNumber = "919687703337";

  const whatsappNumber =
    "919687703337";

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-150px] top-20 h-[400px] w-[400px] rounded-full bg-purple-600/25 blur-[120px]" />

        <div className="absolute right-[-100px] top-32 h-[350px] w-[350px] rounded-full bg-pink-500/20 blur-[120px]" />

        <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8">
        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-400/10 px-4 py-2 text-sm font-semibold text-pink-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-pink-400" />

            Trusted Home Care & Support
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
            Caring Support

            <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              For Every Home
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
            Poly Seva Center provides
            reliable support for Japa
            care, mother care, child
            care, home servants,
            drivers and cooks.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={`tel:+${phoneNumber}`}
              className="flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-7 py-4 font-bold shadow-xl shadow-pink-500/20 transition hover:-translate-y-1"
            >
              <FaPhoneAlt />

              Call For Service
            </a>

            <a
              href="#services"
              className="flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 font-bold transition hover:bg-white/10"
            >
              Explore Services

              <FaArrowRight />
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4">
            <div>
              <h3 className="text-2xl font-black text-pink-400">
                7+
              </h3>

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
          <img src={heropic} alt="" />
        </div>
      </div>
    </section>
  );
}

export default Hero;