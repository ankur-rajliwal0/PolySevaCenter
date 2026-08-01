import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";

function Contact() {
  const phoneNumber =
    "919687703337";

  const whatsappNumber =
    "919687703337";

  return (
    <section
      id="contact"
      className="py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="overflow-hidden rounded-[35px] border border-white/10 bg-gradient-to-r from-pink-600/20 via-purple-700/20 to-blue-600/20 p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Details */}
            <div>
              <p className="font-bold uppercase tracking-[0.25em] text-pink-300">
                Contact Us
              </p>

              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Need Home Care?

                <span className="block">
                  Contact Us Today
                </span>
              </h2>

              <p className="mt-5 leading-8 text-white/60">
                Share your service
                requirements with us.
              </p>

              <div className="mt-8 space-y-5">
                <a
                  href={`tel:+${phoneNumber}`}
                  className="flex items-center gap-4"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-pink-300">
                    <FaPhoneAlt />
                  </span>

                  <span>
                    <b className="block">
                      Call Us
                    </b>

                    96877 03337
                  </span>
                </a>

                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-pink-300">
                    <FaMapMarkerAlt />
                  </span>

                  <span>
                    <b className="block">
                      Address
                    </b>

                    249, Kamla Nehru Nagar,
                    Jaipur
                  </span>
                </div>

                <a
                  href="mailto:polysevacenter@gmail.com"
                  className="flex items-center gap-4"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-pink-300">
                    <FaEnvelope />
                  </span>

                  <span>
                    <b className="block">
                      Email
                    </b>

                    polysevacenter@gmail.com
                  </span>
                </a>
              </div>
            </div>

            {/* Buttons */}
            <div className="rounded-3xl border border-white/10 bg-[#090a1d]/70 p-7">
              <h3 className="text-2xl font-black">
                Quick Contact
              </h3>

              <p className="mt-2 text-white/50">
                Call or WhatsApp us.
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
                <FaWhatsapp />

                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl shadow-2xl"
      >
        <FaWhatsapp />
      </a>
    </section>
  );
}

export default Contact;