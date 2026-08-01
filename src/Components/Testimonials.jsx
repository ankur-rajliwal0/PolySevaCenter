import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaUser,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Navigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Testimonials() {
  const reviews = [
    {
      name: "Happy Customer",
      service: "Home Support",
      review:
        "The communication was easy and the service support was helpful. The team understood our requirements and guided us properly.",
    },
    {
      name: "Family Client",
      service: "Mother Care",
      review:
        "We received suitable guidance according to our family needs. The overall experience was smooth and communication was easy.",
    },
    {
      name: "Jaipur Customer",
      service: "Cook Service",
      review:
        "Good support and a smooth experience from enquiry to service. We were able to find suitable help according to our needs.",
    },
    {
      name: "Satisfied Family",
      service: "Child Care",
      review:
        "The service process was simple and the support team responded quickly. We had a comfortable experience throughout.",
    },
    {
      name: "Regular Client",
      service: "Driver Service",
      review:
        "Easy communication and helpful guidance. The team made the process convenient and helped us understand the available options.",
    },
  ];

  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-24">
      {/* Background Glow */}
      <div className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-pink-600/10 blur-[130px]" />

      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
            Testimonials
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            What Families

            <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>

          <p className="mt-5 text-white/55">
            Experiences shared by families who connected with us
            for their home care and support requirements.
          </p>
        </div>

        {/* Slider */}
        <div className="relative mt-14">
          
          {/* Custom Previous Button */}
          <button
            className="testimonial-prev absolute -left-5 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#11132d] text-pink-400 shadow-xl transition hover:bg-pink-500 hover:text-white xl:flex"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft />
          </button>

          {/* Custom Next Button */}
          <button
            className="testimonial-next absolute -right-5 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#11132d] text-pink-400 shadow-xl transition hover:bg-pink-500 hover:text-white xl:flex"
            aria-label="Next testimonial"
          >
            <FaChevronRight />
          </button>

          <Swiper
            modules={[
              Autoplay,
              Navigation,
              Pagination,
            ]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".testimonial-prev",
              nextEl: ".testimonial-next",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="testimonial-swiper !pb-16"
          >
            {reviews.map((review) => (
              <SwiperSlide
                key={`${review.name}-${review.service}`}
                className="h-auto"
              >
                <div className="group relative flex h-full min-h-[330px] flex-col rounded-[30px] border border-white/10 bg-[#0d0e25] p-7 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-pink-400/40 hover:shadow-pink-500/10 sm:p-8">
                  
                  {/* Quote Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 text-2xl text-pink-400">
                    <FaQuoteLeft />
                  </div>

                  {/* Stars */}
                  <div className="mt-6 flex gap-1 text-sm text-yellow-400">
                    {[...Array(5)].map((_, index) => (
                      <FaStar key={index} />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="mt-5 flex-grow text-sm leading-8 text-white/60">
                    “{review.review}”
                  </p>

                  {/* Customer */}
                  <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
                    
                    {/* Avatar */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                      <FaUser />
                    </div>

                    <div>
                      <h3 className="font-bold text-white">
                        {review.name}
                      </h3>

                      <p className="mt-1 text-xs font-semibold text-purple-300">
                        {review.service}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Custom Swiper Styles */}
      <style>
        {`
          .testimonial-swiper .swiper-pagination-bullet {
            width: 9px;
            height: 9px;
            background: #ffffff;
            opacity: 0.25;
          }

          .testimonial-swiper .swiper-pagination-bullet-active {
            width: 28px;
            border-radius: 999px;
            background: #ec4899;
            opacity: 1;
          }
        `}
      </style>
    </section>
  );
}

export default Testimonials;