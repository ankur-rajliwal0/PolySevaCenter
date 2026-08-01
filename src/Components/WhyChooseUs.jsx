import {
  FaShieldAlt,
  FaHeart,
  FaUsers,
  FaHeadset,
} from "react-icons/fa";

import RelibleSupport from "../assets/images/ReliableSupport.jpg";
import FamilyFocused from "../assets/images/FamilyFocused.jpg";
import MultipleServices from "../assets/images/MultipleServices.jpg";
import EasyCommunication from "../assets/images/EasyComunication.png";

function WhyChooseUs() {
  const points = [
    {
      icon: <FaShieldAlt />,
      image: RelibleSupport,
      title: "Reliable Support",
      text:
        "We help families find suitable support according to their needs.",
    },
    {
      icon: <FaHeart />,
      image: FamilyFocused,
      title: "Family Focused",
      text:
        "Care and comfort of your family remains our priority.",
    },
    {
      icon: <FaUsers />,
      image: MultipleServices,
      title: "Multiple Services",
      text:
        "From Japa care to drivers and cooks, all support in one place.",
    },
    {
      icon: <FaHeadset />,
      image: EasyCommunication,
      title: "Easy Communication",
      text:
        "Contact us easily by phone or WhatsApp.",
    },
  ];

  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-24">
      
      {/* Background Glow */}
      <div className="absolute left-[-150px] top-1/3 h-[350px] w-[350px] rounded-full bg-pink-600/10 blur-[130px]" />

      <div className="absolute right-[-150px] bottom-0 h-[350px] w-[350px] rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Care With

            <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Trust & Comfort
            </span>
          </h2>

          <p className="mt-5 text-white/55">
            Reliable and family-focused support for your everyday needs.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          
          {points.map((point) => (
            <div
              key={point.title}
              className="group relative rounded-[28px] border border-white/10 bg-[#0d0e25] shadow-xl transition duration-500 hover:-translate-y-2 hover:border-pink-400/40 hover:shadow-pink-500/10"
            >
              {/* Image */}
              <div className="relative h-[220px] overflow-hidden rounded-t-[28px]">
                
                <img
                  src={point.image}
                  alt={point.title}
                  className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0d0e25] via-[#0d0e25]/20 to-transparent" />
              </div>

              {/* Floating Icon */}
              <div className="absolute left-6 top-[192px] z-30 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-pink-500 to-purple-600 text-2xl text-white shadow-xl shadow-pink-500/30 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                {point.icon}
              </div>

              {/* Content */}
              <div className="p-6 pt-11">
                
                <h3 className="text-xl font-black text-white">
                  {point.title}
                </h3>

                <p className="mt-3 min-h-[84px] text-sm leading-7 text-white/50">
                  {point.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;