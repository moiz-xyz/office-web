import Image from "next/image";
import Link from "next/link";

const supportData = [
  {
    icon: "/Icons/rocket.png",
    title: "For startups",
    description:
      "We assist early-stage teams in turning their ideas into MVPs more quickly. Get actual user input, win more investors, and release your app stress-free.",
    points: ["Launch MVPs fast", "Validate with users", "Build investor decks"],
  },
  {
    icon: "/Icons/code.png",
    title: "For Product Teams",
    description:
      "We become a part of your internal process, handling the main tasks for you. Rely on us for UX support, design systems, and an easy transition of your project.",
    points: ["Full-cycle UI/UX", "Design systems", "Cross-platform support"],
  },
  {
    icon: "/Icons/ux.png",
    title: "For Founders",
    description:
      "Design that helps you reach your targets. We care about how things work and how they help, using hard information, not guesswork.",
    points: ["Growth-focused UX", "Landing page design", "A/B testing assets"],
  },
];

const ServiceSupport = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-40">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-0 py-10 md:py-14">
          <div className="text-start md:text-left">
            <h2 className="text-2xl sm:text-2xl md:text-4xl font-bold text-[var(--black)]">
              Who we design for and how
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-400">
              we support them
            </h2>
          </div>
          <div>
            {/* <Link href="/services">
              <button className="flex items-center gap-x-2 bg-[var(--darkblue)] cursor-pointer text-[var(--white)] text-sm sm:text-base px-6 py-2 sm:py-3 rounded-full transition hover:opacity-90 lg:mt-7">
                Start your project
                <Image
                  src="/Icons/white-icons.png"
                  alt="arrow icon"
                  width={10}
                  height={10}
                />
              </button>
            </Link> */}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {supportData.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={50}
                height={50}
                className="mb-4"
              />
              <h3 className="text-xl mt-8 font-bold mb-2 text-[var(--black)]">
                {item.title}
              </h3>
              <p className="text-gray-600 mt-8 text-sm mb-4">
                {item.description}
              </p>
              <ul className="space-y-1 mt-8 text-[var(--black)] text-sm font-semibold">
                {item.points.map((point, idx) => (
                  <li key={idx}>• {point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceSupport;
