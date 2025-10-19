import React from "react";
import { IoIosArrowForward } from "react-icons/io";

function Third() {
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
      <h1 className="text-white font-inter text-5xl mb-16 tracking-tight">
        Flexible Plans
      </h1>

      <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-10">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="flex flex-col w-80 rounded-3xl bg-black border border-white/20 shadow-lg backdrop-blur-sm"
          >
            {/* Top Section */}
            <div className="px-6 py-8 sm:p-10 sm:pb-6">
              <div className="grid items-center justify-center w-full grid-cols-1 text-left">
                <div>
                  <h2 className="text-lg font-medium tracking-tighter text-white lg:text-2xl">
                    {plan.name}
                  </h2>
                  <p className="mt-2 text-sm text-gray-100">{plan.desc}</p>
                </div>
                <div className="mt-6">
                  <p>
                    <span className="text-4xl font-light tracking-tight text-white">
                      {plan.price}
                    </span>
                    <span className="text-base font-medium text-white"> /mo</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="px-6 pb-4 flex flex-col gap-2 text-gray-200">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div className="w-4 h-4 bg-blue-400 rounded-full flex items-center justify-center">
                    <IoIosArrowForward className="text-black text-xs" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="flex px-6 pb-8 sm:px-8">
              <a
                href="#"
                className="items-center justify-center w-full px-6 py-2.5 text-center text-black duration-200 bg-white border-2 border-white rounded-full inline-flex hover:bg-transparent hover:border-white hover:text-white text-sm font-medium"
              >
                {plan.btnText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Third;
