import Image from "next/image"
import CallToAction from "./CallToAction"

const Portfolio = () => {
  const projects = [
    {
      img: "/Portfolio/kodezi.mp4",
      title: "Web Design | Web Development | Branding",
      // description: "SaaS Web Design • Branding • Design System.",
      type: "video",
    },

    // {
    //   img: "/Portfolio/quickly.png",
    //   title: "Quicky - Mobile finance app design",
    //   description: "User Research • UI UX Design • Workflow",
    //   type: "image",
    // },
    // {
    //   img: "/Portfolio/saloon.png",
    //   title: "Solon - Crypto trading platform UX",
    //   description: "UI/UX Design • Branding • Design System",
    //   type: "image",
    // },
    {
      img: "/Portfolio/portfolio1.mp4",
      title: "Social Media Marketing | Graphic Designing | Video Editing",
      // description: "UI/UX Design • Branding • Design System",
      type: "video",
    },
    {
      img: "/Portfolio/portfolio2.mp4",
      title: "Accounting | Retailing | E-Commerce Solutions",
      // description: "UI/UX Design • Branding • Design System",
      type: "video",
    },

    {
      img: "/Portfolio/fintech.mp4",
      title: "Fintech | SAAS | UI/UX",
      // description: "Web Design • Visual Identity • SaaS Dashboard.",
      type: "video",
    },
  ]

  return (
    <div
      className="
        relative z-[9999] isolate bg-[var(--white)] font-cabin 
        text-[#1B1B1B] w-full overflow-visible 
      px-[clamp(12px,4vw,160px)] py-[clamp(40px,6vw,100px)]
      "
    >
      <CallToAction />

      <div
        className="
          max-w-[1600px] mx-auto 
          px-[clamp(1rem,3vw,4rem)] 
         
        "
      >
        <div
          className="
            grid grid-cols-1 md:grid-cols-2 
            gap-y-[clamp(2rem,4vw,5rem)] 
            gap-x-[clamp(1.5rem,3vw,3.5rem)]
          "
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                rounded-lg flex flex-col items-start
              "
            >
              {/* ✅ Media First */}
              <div
                className="
                  w-full bg-[#f5f5f5] rounded-xl 
                  shadow-sm hover:shadow-md 
                  transition-all duration-300 
                  flex items-center justify-center 
                  p-[clamp(0.5rem,1.5vw,1.25rem)]
                  relative z-[9999]
                "
              >
                {project.type === "image" ? (
                  <Image
                    src={project.img}
                    alt={project.title || `Project ${index}`}
                    width={350}
                    height={276}
                    className="w-full h-auto rounded-xl object-contain"
                  />
                ) : (
                  <video
                    src={project.img}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-auto rounded-xl object-contain"
                  />
                )}
              </div>

              {/* ✅ Title */}
              {project.title && (
                <p
                  className="
                    font-bold 
                    text-[clamp(1.2rem,1.5vw,1.4rem)] 
                    leading-[clamp(1.5rem,2vw,2rem)] 
                    text-[var(--black)] 
                    mt-[clamp(0.75rem,1.5vw,1.5rem)] 
                    mb-[clamp(0.5rem,1vw,1rem)]
                  "
                >
                  {project.title}
                </p>
              )}

              {/* ✅ Description */}
              {project.description && (
                <p
                  className="
                    font-medium 
                    text-[clamp(1.1rem,1.2vw,1.3rem)] 
                    leading-[clamp(1.25rem,1.8vw,1.5rem)] 
                    text-[var(--black)] 
                    mb-[clamp(1rem,1.8vw,1.25rem)]
                  "
                >
                  {project.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Portfolio
