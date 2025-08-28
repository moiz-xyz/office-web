"use client";
import Image from "next/image";

const services = [
  {
    title: "SaaS UX/UI Design",
    description:
      "Develop user interfaces that look sensible, operate quickly, and are a breeze to navigate. People won't have to wade through any manual to use your dashboards or settings. You get clarity, speed, and usability that keep users coming back.",
    image: "/Portfolio/spacebook.mp4",
    bgColor: "bg-[var(--darkblue)] text-[var(--white)]",
  },
  {
    title: "SaaS Landing Page Design",
    description:
      "Create webpages that are ready for search engines and explain what your team is all about so visitors want to use your services. Designed to support your growth goals and drive real signups, not just traffic..",
    image: "/Portfolio/kodezi.mp4",
    bgColor: "bg-[var(--white)] text-[var(--black)]",
  },
  {
    title: "SaaS Responsive Web Development",
    description:
      "Ensure your solutions look and work well on all sizes of displays. Design on every page, section, and part refreshes smoothly everywhere. Your product feels polished, professional and consistent from mobile to desktop..",
    image: "/Services/Web Design.png",
    bgColor: "bg-[var(--yellow)] text-[var(--Darkblack)]",
  },
  {
    title: "SaaS Responsive Mobile Design",
    description:
      "Ensure your solutions look and work well on all sizes of displays. Design on every page, section, and part refreshes smoothly everywhere. Your product feels polished, professional, and consistent from mobile to desktop.",
    image: "/Services/BuildProduct.mp4",
    bgColor: "bg-[var(--orange)] text-[var(--white)]",
  },
  {
    title: "Custom SaaS development",
    description:
      "Customize your product’s flows with unique designs, without relying on templates or unnecessary extras. Our experts build the screens to suit what you need and not what others think you should have.",
    image: "/Services/Saas.mp4",
    bgColor: "bg-[var(--purple)] text-[var(--white)]",
  
  },
  {
    title: "User onboarding experience",
    description:
      "Simplify the first-time journey with screens that teach, guide, and activate. Help new users feel at home, instantly. They don’t just impress your eyes; they also influence how your brand functions.",
    image: "/Portfolio/quickly.png",
    bgColor: "bg-[var(--Darkblack)] text-[var(--white)]",
  },
  {
    title: "Conversion rate optimization",
    description:
      "Improve what’s already live. We’ll study your product’s behavior, fix friction points, and turn more traffic into growth. Very small changes to the design can give you significant advantages in activation, retention, and revenue.",
    image: "/Portfolio/saloon.png",
    bgColor: "bg-[var(--green)] text-[var(--white)]",
  },
];

const ServiceOfferd = () => {
  return (
    <section className="bg-[var(--white)]">
      <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-40">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-0 py-10 md:py-14">
          <div className="text-start md:text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--black)]">
              What's included in our SaaS
            </h2>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-400">
              design services
            </h2>
          </div>
          <div>
            <button className="flex items-center gap-2 bg-[var(--darkblue)] text-[var(--white)] text-sm sm:text-base px-6 py-2 lg : mt-7 sm:py-3 rounded-full transition hover:opacity-90">
              Build yourt product
              <Image
                src="/Icons/white-icons.png"
                alt="Start Icon"
                width={10}
                height={10}
                className="object-contain"
              />
            </button>
          </div>
        </div>
      </div>
      <div className="relative">
        {services.map((service, index) => {
          const isVideo = service.image.endsWith(".mp4");
          const shouldUseBlackText =
            service.title === "SaaS Landing Page Design" ||
            service.title === "SaaS Responsive Web Development";

          return (
            <div
              key={index}
              className={`${service.bgColor} py-10 px-4 md:px-6 lg:px-8 relative z-10`}
            >
              <div className="lg:px-25 max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-center justify-between">
                <div
                  className={`space-y-5 md:w-2/3 ${
                    shouldUseBlackText ? "text-black" : ""
                  }`}
                >
                  <h3
                    className={`${
                      shouldUseBlackText ? "text-black" : ""
                    } text-3xl font-bold`}
                  >
                    {service.title}
                  </h3>
                  <div className="flex flex-col md:flex-row md:gap-6">
                    <div className="md:w-2/4 space-y-4">
                      <p
                        className={`text-sm ${
                          shouldUseBlackText ? "text-black" : "text-[var(--white)]-300"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/3 w-full flex justify-center">
                  {isVideo ? (
                    <video
                      src={service.image}
                      className="rounded-lg w-full max-w-sm h-[280px] object-cover"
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
                      height={200}
                      className="rounded-lg w-full max-w-sm h-[280px] object-cover"
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceOfferd;
