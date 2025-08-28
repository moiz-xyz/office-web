const supportData = [
  {
    title: "Wireframes (UX design)",
    description:
      "Before creating the visuals, we set up and tested screen flows for a better workflow.",
    points: ["Launch MVPs fast", "Validate with users", "Build investor decks"],
  },
  {
    title: "UI design",
    description:
      "We design user interfaces that are easy to navigate and completely ready for your users.",
    points: ["Full-cycle UI/UX", "Design systems", "Cross-platform support"],
  },
  {
    title: "Design system",
    description:
      "When we create components, they are designed to grow with the design without losing shape or style.",
    points: ["Growth-focused UX", "Landing page design", "A/B testing assets"],
  },
  {
    title: "Support",
    description:
      "We remain involved to manage development, refine the look, and keep the project on its course.",
    points: ["Growth-focused UX", "Landing page design", "A/B testing assets"],
  },
];

const WorkProcess = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-40">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-0 py-10 md:py-14">
          <div className="text-start md:text-left">
            <h2 className="text-2xl sm:text-2xl md:text-4xl font-bold text-[var(--black)]">
              The work process of your
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-400">
              SaaS products
            </h2>
          </div>
        </div>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
  {supportData.map((item, index) => (
    <div
      key={index}
      className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
    >
      <span className="text-[#7E7E81] font-bold text-lg">0{index + 1}</span>
      <h3 className="text-xl mt-4 font-bold mb-2 text-[var(--black)]">
        {item.title}
      </h3>
      <p className="text-gray-600 mt-4 text-sm mb-4">{item.description}</p>
      <ul className="space-y-1 mt-4 text-[var(--black)] text-sm font-semibold">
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


export default WorkProcess;
