import {
  FaQuoteLeft,
  FaStar,
} from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      name: "Happy Customer",
      service: "Home Support",
      review:
        "The communication was easy and the service support was helpful.",
    },
    {
      name: "Family Client",
      service: "Mother Care",
      review:
        "We received suitable guidance according to our family needs.",
    },
    {
      name: "Jaipur Customer",
      service: "Cook Service",
      review:
        "Good support and a smooth experience from enquiry to service.",
    },
  ];

  return (
    <section className="border-y border-white/5 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
            Testimonials
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            What Families

            <span className="text-purple-300">
              Say About Us
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.service}
              className="rounded-3xl border border-white/10 bg-[#0d0e25] p-8"
            >
              <FaQuoteLeft className="text-3xl text-pink-400" />

              <p className="mt-6 leading-8 text-white/60">
                “{review.review}”
              </p>

              <div className="mt-7 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">
                    {review.name}
                  </h3>

                  <p className="mt-1 text-xs text-purple-300">
                    {review.service}
                  </p>
                </div>

                <div className="flex gap-1 text-yellow-400">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;