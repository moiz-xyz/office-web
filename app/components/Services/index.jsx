"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";

const services = [
  {
    title: "Software Development",
    description:
      "Every growing business relies on powerful and reliable software to streamline operations and scale efficiently. We design and develop custom software solutions tailored to your unique business requirements — from enterprise systems and SaaS products to CRM and automation tools. Our team ensures each product is built with scalability, security, and performance in mind, enabling you to manage operations seamlessly and support future growth.Services include:",
    features: [
      "Custom Software Development (SaaS, Enterprise, CRM Systems)",
      "API Development & Integration",
      "Quality Assurance & Testing",
      "Software Maintenance & Optimization",
      "Visual Identity Design",
    ],
    image: "/Services/Brand-Identity.png",
    bgColor: "bg-[var(--darkblue)] text-[var(--white)]",
    button: "Launch SAAS App",
  },
  {
    title: "Web Development & Design",
    description:
      "Your website is the digital face of your brand — it should be functional, visually appealing, and built to perform. We craft responsive, user-centric web platforms that combine clean design with robust development practices. From sleek corporate websites to complex web applications, we ensure every interface is optimized for engagement, speed, and conversions across all devices.Services include:.",
    features: [
      "Responsive Web Development (React, Next.js, Webflow)",
      "UI/UX Design & Prototyping",
      "E-Commerce Solutions & CMS Integration",
      "Website Performance Optimization & Maintenance",
    ],
    image: "/Services/UIUX.png",
    bgColor: "bg-[var(--white)] text-[var(--Darkblack)]",
    button: "Improve product UI/UX",
  },
  {
    title: "DIGITAL MARKETING",
    description:
      "Brands grow faster with the right message and the right distribution channels. We manage digital presence, plan content directions, and run targeted campaigns that improve brand visibility, audience engagement, and measurable business outcomes., your site will engage visitors, boost conversions, and enhance your brand's online presence.",
    features: [
      "Paid Advertising & Performance Analytics",
      "Social Media Management (SMM)",
      "Strategic Campaign Planning",
      "Content Creation & Branding",
    ],
    image: "/Services/Web Design.png",
    bgColor: "bg-[var(--yellow)] text-[var(--Darkblack)]",
    button: "Branding Identity",
  },
  {
    title: "E-COMMERCE MANAGEMENT",
    description:
      "Online sales require consistent operational handling and strategic product management. We manage store setup, product listings, pricing, reporting, and customer coordination to improve digital sales cycles and increase overall marketplace performance.",
    features: [
      "Sales Performance & Insights Reporting",
      "Store Setup & Product Management",
      "Pricing & Inventory Optimization",
      "Customer Experience Enhancement",
      "Order Fulfillment Coordination",
    ],
    image: "/Services/BuildProduct.mp4",
    bgColor: "bg-[var(--orange)] text-[var(--white)]",
    button: "Optimize Your Online Store",
  },
  {
    title: "UI/UX DESIGN & PRODUCT STRATEGY",
    description:
      "Digital products must work intuitively for users. We plan user journeys, design interaction logic, and develop complete design systems that improve usability, product performance, and customer satisfaction across web and mobile products.",
    features: [
      "User Research & Strategy",
      "Wireframing & Prototyping",
      "Full UI Design Systems",
      "Interaction Design & Page Flow",
      "Conversion Rate Optimization (CRO)",
    ],
    image: "/Services/Saas.mp4",
    bgColor: "bg-[var(--Darkblack)] text-[var(--white)]",
    button: "Improve product UI/UX",
  },
];

const Service = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-[var(--Darkblack)]">
      {services.map((service, index) => {
        const isVideo = service.image.endsWith(".mp4");

        return (
          <div
            key={index}
            className={`sticky top-0 ${service.bgColor} flex px-[clamp(2rem,4vw,5rem)] 
               ${index === 0 ? "pt-[clamp(4rem,6vw,7rem)] pb-[clamp(3rem,5vw,6rem)]" : "py-[clamp(2rem,4vw,5rem)]"} 
                  transition-all duration-300 fade-up lg:max-h-screen sm:h-screen md:h-screen lg:h-[50vh] overflow-hidden`}
          >
            <div className="max-w-[full] flex flex-col md:flex-row md:flex-col-2 items-start sm:justify-center sm:items-center md:items-center md:justify-center justify-between gap-[clamp(1rem,3vw,3rem)]">

              {/* Left Content */}
              <div className=" space-y-[clamp(1rem,2vw,2rem)] lg:space-y-[15px]">
                <h3 className="font-bold text-[1rem] sm:text-[1.05rem] md:text-xl 2xl:text-2xl text-[clamp(1.05rem, 2vw, 4rem)] ">
                  {service.title}
                </h3>

                <div className="flex flex-col md:flex-row md:items-start  space-y-[0.3rem] md:space-y-0">
                  {/* Left side (text + button) */}
                  <div>
                    <div className="max-w-2/3">
                      <p className="[text-wrap:balance] hidden md:block text-xs 2xl:text-[clamp(1.08rem, 2vw, 6rem)] md:leading-snug md:tracking-wide">
                        {service.description}
                      </p>
                    </div>


                    <div className="sm:mt-[clamp(1rem,2vw,1.5rem)] hidden md:block lg:relative">
                      <Link href="/services">
                        <button
                          className={`cursor-pointer md:px-[1.5rem] py-[0.6rem] sm:px-[1.2rem] text-[0.7rem] sm:py-[0.8rem] rounded-full flex items-center gap-2 transition-all ${service.bgColor.includes("white")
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
                            width={13}
                            height={13}
                          />
                        </button>
                      </Link>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="list-none w-full space-y-[clamp(0.1rem,0.6vw,0.3rem)] justify-start">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-[0.78rem] sm:text-[0.68rem] md:text-[10px] lg:text-[0.7rem] xl:text[1rem] opacity-90  "
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Mobile-only Button */}
                  <div className="md:hidden sm:mt-4 order-last w-full flex justify-start">
                    <Link href="/services">
                      <button
                        className={`px-[1.2rem] py-[0.7rem] rounded-full text-xs md:font-semibold flex items-center gap-2 transition-all ${service.bgColor.includes("white")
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
                </div>
              </div>

              {/* Image / Video */}
              <div className=" flex sm:justify-start sm:items-start md:justify-center md:items-center justify-center w-full lg:h-[50vh] items-center order-last md:order-none sm:order-none ">
                {isVideo ? (
                  <video
                    src={service.image}
                    className="rounded-lg md:h-[40vh] h-[40vh] object-cover"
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
                    className="rounded-lg md:h-[40vh] h-[40vh] object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default Service;