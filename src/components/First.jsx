import React from "react";
import { IoIosArrowForward } from "react-icons/io";

function First() {
  const plans = [
    {
      name: "Basic",
      price: "$39",
      desc: "Great for individuals starting small.",
      features: [
        "2 GB Image Storage",
        "No Video Storage",
        "Basic Views Counter",
        "Email Support",
        "No Offer Visibility",
      ],
      topBg: "bg-white text-gray-600",
      btnBg: "bg-blue-500 text-white hover:bg-blue-600",
    },
    {
      name: "Standard",
      price: "$99",
      desc: "Perfect balance for growing teams.",
      features: [
        "10 GB Image Storage",
        "10 hours (3 GB) Video Storage",
        "Advanced Analytics (Views, Clicks)",
        "2 Photo Sessions (3 hrs each)",
        "Priority Chat & Email Support",
      ],
      topBg: "bg-blue-500 text-white",
      btnBg: "bg-white text-blue-500 hover:bg-gray-100",
    },
    {
      name: "Premium",
      price: "$299",
      desc: "Designed for pros who demand more.",
      features: [
        "50 GB Image Storage",
        "20 hours (5 GB) Video Storage",
        "Advanced Analytics (Views, Clicks)",
        "4 Photo Sessions (3 hrs each)",
        "Priority Chat & Email Support",
      ],
      topBg: "bg-white text-gray-600",
      btnBg: "bg-blue-500 text-white hover:bg-blue-600",
    },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white py-10">
      <h1 className="text-black font-inter font-semibold text-5xl mb-20 tracking-tighter">
        Simple Pricing
      </h1>

      <div className="flex flex-col md:flex-row gap-10 justify-center items-center">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="flex flex-col border-8 border-gray-100 rounded-3xl overflow-hidden w-80 shadow-md gap-1 bg-gray-100"
          >
            {/* Top Section */}
            <div className={`flex flex-col justify-center py-6 px-6 space-y-3 rounded-2xl ${plan.topBg}`}>
              <h4 className="text-xl font-semibold text-left">{plan.name}</h4>
              <h4 className="text-left">
                <span className={`${plan.topBg.includes("text-white") ? "text-white" : "text-black"} text-2xl font-semibold`}>
                  {plan.price}
                </span>
                <span className={`${plan.topBg.includes("text-white") ? "text-gray-200" : "text-gray-600"} text-sm`}>/Month</span>
              </h4>
              <p className="text-left text-sm ">{plan.desc}</p>
              <button className={`rounded-full font-semibold px-5 py-2 w-full transition ${plan.btnBg}`}>
                Try {plan.name}
              </button>
            </div>

            {/* Features */}
            <div className="bg-white py-4 px-6 rounded-2xl">
              <ul className="text-gray-800 space-y-2 text-sm font-semibold">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <IoIosArrowForward /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default First;
