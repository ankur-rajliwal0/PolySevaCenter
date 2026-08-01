import AboutPic from "../assets/images/Aboutimage.png";

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-white/5 bg-white/[0.02]"
    >
      {/* Background Glow */}
      <div className="absolute left-[-100px] top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-pink-500/10 blur-[120px]" />

      <div className="absolute right-[-100px] top-10 h-[300px] w-[300px] rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto grid min-h-[700px] max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-8 lg:py-28">
        
        {/* Left Image */}
        <div className="relative mx-auto w-full max-w-xl">
          {/* Image Glow */}
          <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-br from-pink-500/20 to-purple-600/20 blur-2xl" />

          {/* Image */}
          <div className="relative overflow-hidden rounded-[35px] border border-white/10 bg-white/5 p-2 shadow-2xl">
            <img
              src={AboutPic}
              alt="Poly Seva Center Home Care Services"
              className="h-[420px] w-full rounded-[28px] object-cover object-center sm:h-[500px] lg:h-[560px]"
            />
          </div>

          {/* Small Floating Badge */}
          <div className="absolute -bottom-5 -right-3 rounded-2xl border border-white/10 bg-[#11132d]/95 px-5 py-4 shadow-2xl backdrop-blur-xl sm:right-5">
            <p className="text-2xl font-black text-pink-400">
              7+
            </p>

            <p className="text-xs font-semibold text-white/60">
              Home Care Services
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:pl-8">
          <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
            About Us
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Support That Feels

            <span className="mt-2 block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Like Family
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
            Poly Seva Center helps families find suitable support
            for daily home needs, mother and child care,
            household work, cooking and driving requirements.
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-white/50">
            Our goal is to make it easier for families to
            connect with dependable service support according
            to their individual requirements.
          </p>

          {/* Service Highlights */}
          <div className="mt-9 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="font-bold text-pink-300">
                Family Care
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/45">
                Mother, child and elder support.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="font-bold text-purple-300">
                Home Support
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/45">
                Cook, driver and home assistance.
              </p>
            </div>
          </div>

          <a
            href="#services"
            className="mt-9 inline-flex rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-7 py-4 font-bold text-white shadow-lg shadow-pink-500/20 transition hover:-translate-y-1"
          >
            Explore Our Services
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;