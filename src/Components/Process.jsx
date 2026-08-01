function Process() {
  const steps = [
    {
      number: "01",
      title: "Contact Us",
      text:
        "Call or WhatsApp us with your requirement.",
    },
    {
      number: "02",
      title: "Share Details",
      text:
        "Tell us which service you need.",
    },
    {
      number: "03",
      title: "Get Assistance",
      text:
        "We guide you according to availability.",
    },
    {
      number: "04",
      title: "Start Service",
      text:
        "Get suitable support for your home.",
    },
  ];

  return (
    <section
      id="process"
      className="py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
            Simple Process
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Get Support In

            <span className="text-purple-300">
              Four Easy Steps
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border border-white/10 bg-[#0d0e25] p-7"
            >
              <p className="text-5xl font-black text-white/10">
                {step.number}
              </p>

              <h3 className="mt-5 text-xl font-black">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/50">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;