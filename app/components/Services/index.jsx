"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

const services = [
  {
    title: "Branding Identity",
    description:
      "Create a trusted, global brand with our expert designs and strategies. We help improve your brand's visibility, credibility, and connection with customers both online and offline.",
    features: [
      "Rebranding",
      "Brand Guidelines",
      "Brand Strategy",
      "Brand Collaterals",
      "Visual Identity Design",
      "Brand Experience",
      "Brand Audits",
    ],
    image: "/Services/Brand-Identity.png",
    bgColor: "bg-[var(--darkblue)] text-[var(--white)]",
    button: "Build brand identity",
  },
  {
    title: "UI UX Design",
    description:
      "We create intuitive, user-centered designs that elevate your product's usability and appeal. From wireframes to full design systems, we ensure a smooth and engaging experience for your users.",
    features: [
      "User Research",
      "Wireframes",
      "UI Design",
      "Prototypes",
      "Page Flow",
      "Interaction Design",
      "Design Systems",
    ],
    image: "/Services/UIUX.png",
    bgColor: "bg-[var(--white)] text-[var(--Darkblack)]",
    button: "Improve product UI/UX",
  },
  {
    title: "Web Design",
    description:
      "Get a website that looks great and drives real results. With responsive, user-friendly design, your site will engage visitors, boost conversions, and enhance your brand's online presence.",
    features: [
      "Responsive Web Design",
      "Mockups & Wireframes",
      "SEO-Friendly Web Design",
      "Customized Design",
      "UX/UI Design",
      "Website Design",
      "Landing Page Design",
    ],
    image: "/Services/Web Design.png",
    bgColor: "bg-[var(--yellow)] text-[var(--Darkblack)]",
    button: "Design website today",
  },
  {
    title: "Build Product (MVP)",
    description:
      "Get a website that looks great and drives real results. With responsive, user-friendly design, your site will engage visitors, boost conversions, and enhance your brand’s online presence.",
    features: [
      "Responsive Web Design",
      "Mockups & Wireframes",
      "SEO-Friendly Web Design",
      "Customized Design",
      "UX/UI Design",
      "Website Design",
      "Landing Page Design",
    ],
    image: "/Services/BuildProduct.mp4",
    bgColor: "bg-[var(--orange)] text-[var(--white)]",
    button: "Design MVP today",
  },
  {
    title: "SAAS",
    description:
      "Change your idea into a real product with our MVP development services. We focus on the essential features, test with real users, and help you launch fast, saving your time and money.",
    features: [
      "Feature Prioritization",
      "Product Strategy",
      "Rapid Prototyping",
      "Web & App Development",
      "Motion Design & Animation",
      "Usability Testing",
      "Launch and Iteration",
    ],
    image: "/Services/Saas.mp4",
    bgColor: "bg-[var(--Darkblack)] text-[var(--white)]",
    button: "Launch SAAS App",
  },
];

const Service = () => {
  return (
    <section className="relative bg-[var(--Darkblack)]">
      {services.map((service, index) => {
        const isVideo = service.image.endsWith(".mp4");

        return (
          <motion.div
            key={index}
            className={`sticky top-0 h-screen ${service.bgColor} px-4 md:px-6 lg:px-8 flex items-center`}
            initial={{ y: 100, scale: 1 }}
            whileInView={{ y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ willChange: "transform" }}
          >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-center w-full">
              <div className="space-y-5 md:w-2/3">
                <h3 className="text-4xl md:text-5xl font-bold">{service.title}</h3>
                <div className="flex flex-col md:flex-row md:gap-6">
                  <div className="md:w-2/4 space-y-4">
                    <p className="max-w-xl">{service.description}</p>
                    <Link href="/services">
                      <button
                        className={`px-6 py-2 rounded-full cursor-pointer transition flex items-center gap-2 mt-6 ${
                          service.bgColor.includes("white")
                            ? "bg-[var(--Darkblack)] text-[var(--white)]"
                            : "bg-[var(--white)] text-[var(--Darkblack)]"
                        }`}
                      >
                        {service.button}
                        <Image
                          src={
                            service.bgColor.includes("white")
                              ? "/Icons/white-icons.png"
                              : "/Icons/black-icon.png"
                          }
                          alt="arrow icon"
                          width={16}
                          height={16}
                        />
                      </button>
                    </Link>
                  </div>

                  <ul className="list-none space-y-1 md:w-1/4 mt-6 md:mt-0">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="md:w-1/3 w-full">
                {isVideo ? (
                  <video
                    src={service.image}
                    className="rounded-lg w-full h-[300px] object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={500}
                    height={300}
                    className="rounded-lg w-full h-[300px] object-cover"
                  />
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
};

export default Service;
