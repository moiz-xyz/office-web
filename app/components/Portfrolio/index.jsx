import Image from "next/image"
import CallToAction from "./CallToAction"

const Portfolio = () => {
  const projects = [
    {
      img: "/Portfolio/spacebook.mp4",
      title: "Spacebook - Business Accounting dashboard design",
      description: "Web Design • Visual Identity • SaaS Dashboard.",
      type: "video",
    },
    {
      img: "/Portfolio/kodezi.mp4",
      title: "Kodezi - AI-powered code generator",
      description: "SaaS Web Design • Branding • Design System.",
      type: "video",
    },
    {
      img: "/Portfolio/quickly.png",
      title: "Quicky - Mobile finance app design",
      description: "User Research • UI UX Design • Workflow",
      type: "image",
    },
    {
      img: "/Portfolio/saloon.png",
      title: "Solon - Crypto trading platform UX",
      description: "UI/UX Design • Branding • Design System",
      type: "image",
    },
    {
      img: "/Portfolio/portfolio1.mp4",
      title: "Solon - Crypto trading platform UX",
      description: "UI/UX Design • Branding • Design System",
      type: "video",
    },
    {
      img: "/Portfolio/portfolio2.mp4",
      title: "Solon - Crypto trading platform UX",
      description: "UI/UX Design • Branding • Design System",
      type: "video",
    },
  ]

  return (
    <div className="w-full bg-[var(--white)] pt-10 font-cabin">
      <CallToAction />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-6">
          {projects.map((project, index) => (
            <div key={index} className="rounded-lg">
              {project.type === "image" ? (
                <Image
                  src={project.img}
                  alt={project.title || `Project ${index}`}
                  width={776}
                  height={587}
                  className="rounded-md object-cover w-full h-auto"
                />
              ) : (
                <video
                  src={project.img}
                  autoPlay
                  muted
                  loop
                  className="rounded-md object-cover w-full h-auto cursor-pointer"
                  preload="metadata"
                  playsInline
                />
              )}
              {project.title && (
                <p className="text-lg font-semibold text-[var(--black)] mt-4">
                  {project.title}
                </p>
              )}
              {project.description && (
                <p className="text-sm text-[var(--black)] mt-1">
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
