import React from "react";
import { IoCheckmark } from "react-icons/io5";
import { PiCirclesThreeBold, PiCirclesFour, PiCirclesThreePlusBold } from "react-icons/pi";

function Four() {
  const plans = [
    {
      name: "Basic",
      price: "$39",
      desc: "Great for individuals starting small. Ideal for personal projects and small teams.",
      icon: <PiCirclesThreeBold className="text-4xl bg-white border-2 border-gray-50 p-2 rounded-xl text-blue-500 shadow-md" />,
      btnText: "Try Basic",
      features: [
        "2 GB Image Storage",
        "No Video Storage",
        "Basic Views Counter",
        "Email Support",
        "No Offer Visibility",
      ],
      buttonStyle: "bg-white text-blue-500 border border-blue-500 hover:bg-blue-50",
    },
    {
      name: "Standard",
      price: "$99",
      desc: "Perfect balance for growing teams. Includes priority support and analytics.",
      icon: <PiCirclesFour className="text-4xl bg-white border-2 border-gray-50 p-2 rounded-xl text-blue-500 shadow-lg" />,
      topGradient: "bg-gradient-to-b from-lavender via-[#FFFCFF] to-[#FFFCFF] shadow-lg",
      btnText: "Try Standard",
      features: [
        "10 GB Image Storage",
        "10 hours (3 GB) Video Storage",
        "Advanced Analytics (Views, Clicks)",
        "2 Photo Sessions (3 hrs each)",
        "Priority Chat & Email Support",
      ],
      buttonStyle: "bg-blue-500 text-white hover:bg-blue-600",
    },
    {
      name: "Premium",
      price: "$299",
      desc: "Designed for pros who demand more. Full access to all features and support.",
      icon: <PiCirclesThreePlusBold className="text-4xl bg-white border-2 border-gray-50 p-2 rounded-xl text-blue-500 shadow-md" />,
      btnText: "Try Premium",
      features: [
        "50 GB Image Storage",
        "20 hours (5 GB) Video Storage",
        "Advanced Analytics (Views, Clicks)",
        "4 Photo Sessions (3 hrs each)",
        "Priority Chat & Email Support",
      ],
      buttonStyle: "bg-white text-blue-500 border border-blue-500 hover:bg-blue-50",
    },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white py-10">
      <h1 className="text-black font-inter font-semibold text-5xl mb-20 tracking-tighter">
        Simple Pricing
      </h1>

      <div className="flex flex-col md:flex-row gap-10 justify-center items-start">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col border p-2 rounded-3xl overflow-hidden w-80 shadow-lg gap-1
              ${plan.name === "Standard" ? "bg-gray-50" : "bg-white"}`}
          >
            {/* Top Section */}
            <div
              className={`flex flex-col justify-start py-6 px-6 space-y-3 rounded-3xl
                ${plan.topGradient ? plan.topGradient : "bg-gray-50 "}`}
            >
              {plan.icon}
              <h4 className="text-xl font-semibold text-gray-800">{plan.name}</h4>
              <p className="text-gray-800 text-sm font-normal line-clamp-2">{plan.desc}</p>
              <h4>
                <span className="text-black text-2xl font-semibold">{plan.price}</span>
                <span className="text-gray-800 text-sm">/Month</span>
              </h4>
            </div>

            {/* Features */}
            <ul className="text-gray-800 space-y-2 text-sm px-6 py-4">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-600 font-semibold">
                  <IoCheckmark className="text-blue-500" /> {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            <div className="px-6 pb-6">
              <button
                className={`rounded-full font-semibold px-5 py-2 w-full transition ${plan.buttonStyle}`}
              >
                {plan.btnText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Four;
