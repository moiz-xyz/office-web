import Image from "next/image";
import Link from "next/link";

const ServiceDetailPortfolio = () => {
  const projects = [
    {
      img: "/Portfolio/spacebook.mp4",
      type: "video",
    },
    {
      img: "/Portfolio/kodezi.mp4",
      type: "video",
    },
    {
      img: "/Portfolio/portfolio1.mp4",
      type: "video",
    },
    {
      img: "/Portfolio/portfolio2.mp4",
      type: "video",
    },
    {
      img: "/Portfolio/quickly.png",
      type: "image",
    },
    {
      img: "/Portfolio/saloon.png",
      type: "image",
    },
  ];

  return (
    <div className="w-full bg-[var(--white)] pt-10 font-cabin">
      <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-40">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-0 py-10 md:py-14">
          <div className="text-start md:text-left">
            <h2 className="text-2xl sm:text-2xl md:text-4xl font-bold text-[var(--black)]">
              SaaS design expert
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-400">
              across globally
            </h2>
          </div>
          <div>
            <Link href="/services">
              <button className="flex items-center gap-x-2 bg-[var(--darkblue)] cursor-pointer text-[var(--white)] text-sm sm:text-base px-6 py-2 sm:py-3 rounded-full transition hover:opacity-90 lg:mt-7">
                Start your project
                <Image
                  src="/Icons/white-icons.png"
                  alt="arrow icon"
                  width={10}
                  height={10}
                />
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-40 pt-2 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden shadow-md group"
            >
              <div className="w-full h-[320px] relative rounded-lg overflow-hidden">
                {project.type === "image" ? (
                  <Image
                    src={project.img}
                    alt={`Project ${index}`}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <video
                    src={project.img}
                    muted
                    playsInline
                    autoPlay
                    loop
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPortfolio;
