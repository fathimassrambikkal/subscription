import React from "react";
import { IoIosArrowForward } from "react-icons/io";

function Second() {
  const plans = [
    {
      name: "Basic",
      price: "$39",
      desc: "Great for individuals starting small.",
      btnText: "Try Basic",
      features: [
        "2 GB Image Storage",
        "No Video Storage",
        "Basic Views Counter",
        "Email Support",
        "No Offer Visibility",
      ],
    },
    {
      name: "Standard",
      price: "$99",
      desc: "Perfect balance for growing teams.",
      btnText: "Try Standard",
      features: [
        "10 GB Image Storage",
        "10 hours (3 GB) Video Storage",
        "Advanced Analytics (Views, Clicks)",
        "2 Photo Sessions (3 hrs each)",
        "Priority Chat & Email Support",
      ],
    },
    {
      name: "Premium",
      price: "$299",
      desc: "Designed for pros who demand more.",
      btnText: "Try Premium",
      features: [
        "50 GB Image Storage",
        "20 hours (5 GB) Video Storage",
        "Advanced Analytics (Views, Clicks)",
        "4 Photo Sessions (3 hrs each)",
        "Priority Chat & Email Support",
      ],
    },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-black py-16">
      <h1 className="text-white font-inter text-6xl mb-16 tracking-tighter">
        Flexible plans
      </h1>

      <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-10">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="w-72 rounded-2xl border border-gray-200/80 shadow-md transition-transform hover:scale-105"
          >
            {/* Inner Dark Card */}
            <div className="flex flex-col bg-[#161a20] rounded-2xl text-gray-400 p-6 space-y-4 h-full">
              {/* Title Header */}
              <div className="flex justify-between items-center text-white">
                <p className="text-sm font-semibold italic">{plan.name}</p>
                <span className="font-semibold text-sm">{plan.price}/mo</span>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm font-medium">{plan.desc}</p>

              {/* Price */}
              <h2 className="text-3xl font-bold text-white">{plan.price}</h2>

              {/* Button */}
              <button className="bg-gradient-to-tr from-[#975af4] via-[#2f7cf8] to-[#934cff] rounded-md text-white/80 text-xs font-medium py-2 w-full shadow-inner hover:text-white hover:scale-105 active:scale-100 transition-all duration-300">
                {plan.btnText}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-2 text-gray-500/50 text-[10px]">
                <div className="w-full h-px bg-gray-500/50"></div>
                <p>Features</p>
                <div className="w-full h-px bg-gray-500/50"></div>
              </div>

              {/* Features List */}
              <div className="flex flex-col gap-2 text-sm text-gray-300">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <IoIosArrowForward className="text-blue-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Second;
