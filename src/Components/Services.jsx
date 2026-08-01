import {
  FaUserNurse,
  FaBaby,
  FaHandsHelping,
  FaHouseUser,
  FaCar,
  FaUtensils,
  FaArrowRight,
} from "react-icons/fa";

import Japa from "../assets/images/JapaCare.webp";
import MotherCare from "../assets/images/MotherCare2.jpg";
import FatherCare from "../assets/images/FatherCare.jpg";
import ChildCare from "../assets/images/MotherCare.jpg";
import HomeServent from "../assets/images/HomeServent.jpeg";
import Driver from "../assets/images/Driver.webp";
import Cook from "../assets/images/cook.jpg";

function Services() {
  const phoneNumber = "919687703337";

  const services = [
    {
      icon: <FaUserNurse />,
      image: Japa,
      title: "Japa Care",
      description:
        "Support for mother and newborn care at home.",
    },
    {
      icon: <FaBaby />,
      image: MotherCare,
      title: "Mother Care",
      description:
        "Reliable support for new mothers and recovery.",
    },
    {
      icon: <FaHandsHelping />,
      image: FatherCare,
      title: "Father Care",
      description:
        "Respectful care and assistance for family members.",
    },
    {
      icon: <FaBaby />,
      image: ChildCare,
      title: "Child Care",
      description:
        "Responsible and caring support for children.",
    },
    {
      icon: <FaHouseUser />,
      image: HomeServent,
      title: "Home Servant",
      description:
        "Household help according to your daily needs.",
    },
    {
      icon: <FaCar />,
      image: Driver,
      title: "Driver",
      description:
        "Professional driver support for your family.",
    },
    {
      icon: <FaUtensils />,
      image: Cook,
      title: "Cook",
      description:
        "Experienced cooks for daily meal preparation.",
    },
  ];

  return (
    <section
      id="services"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}
      <div className="absolute left-[-150px] top-1/3 h-[350px] w-[350px] rounded-full bg-pink-600/10 blur-[130px]" />

      <div className="absolute right-[-150px] top-1/2 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-bold uppercase tracking-[0.25em] text-pink-400">
            Our Services
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Complete Support

            <span className="block bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              For Your Family
            </span>
          </h2>

          <p className="mt-5 text-white/55">
            Choose the service you need and contact us.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative rounded-[28px] border border-white/10 bg-[#0d0e25] shadow-xl transition duration-500 hover:-translate-y-2 hover:border-pink-400/40 hover:shadow-pink-500/10"
            >
              {/* Image */}
              <div className="relative h-[230px] overflow-hidden rounded-t-[28px]">
                
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110"
                />

                {/* Dark Image Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0d0e25] via-[#0d0e25]/20 to-transparent" />

               
              </div>

              {/* Floating Service Icon */}
              <div className="absolute left-7 top-[202px] z-30 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-pink-500 to-purple-600 text-2xl text-white shadow-xl shadow-pink-500/30 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                {service.icon}
              </div>

              {/* Card Content */}
              <div className="p-7 pt-11">
                
                <h3 className="text-2xl font-black text-white">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-[56px] text-sm leading-7 text-white/50">
                  {service.description}
                </p>

                <a
                  href={`tel:+${phoneNumber}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-pink-300 transition-all duration-300 hover:gap-4 hover:text-pink-200"
                >
                  Enquire Now

                  <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;