import React from "react";

const steps = [
  {
    number: "01",
    title: "Send us a message",
    description:
      "This is like our first date, and we appreciate you are taking first step.",
  },
  {
    number: "02",
    title: "We will get back to you soon",
    description:
      "We have elves helping out with correspondence, so we usually respond to inquiries very fast. Unless, you know, the elves are busy.",
  },
  {
    number: "03",
    title: "Meet and proposal",
    description:
      "We meet. We scope. We issue a proposal. We negotiate. We discuss. We agree. We start. Simple.",
  },
  {
    number: "04",
    title: "Let's collaborate!",
    description:
      '“I think this is the beginning of a beautiful friendship”. We, too, believe the best yet to come.',
  },
];

const WhatToExpect = () => {
  return (
    <div className="bg-[var(--white)] w-full">
      <section className="flex flex-col md:flex-row items-start justify-between px-6 py-12 gap-8 max-w-6xl mx-auto">
        <div className="md:w-1/2">
          <h2 className="text-2xl md:text-4xl font-bold lg:ml-5">
            What to expect. Fourth <br />
            base on a first date?
          </h2>
        </div>

        <div className="md:w-1/2 space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="text-sm text-gray-400 font-medium w-8">{step.number}</div>
              <div>
                <h3 className="font-semibold text-gray-800">{step.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};


export default WhatToExpect;
