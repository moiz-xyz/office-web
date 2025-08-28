import Image from "next/image";

const ServiceDetailTestProduct = () => {
  const points = [
    "See how we plan, design and build",
    "Get a full view of our UX/UI process, made for you",
    "Track how we work, communicate and stay on schedule",
    "Know if we're the right fit before you commit",
  ];

  return (
    <div className="relative px-4 py-12 sm:px-6 md:px-12 lg:px-16 bg-white">
      <div className="relative max-w-5xl mx-auto">
        {/* Background Image */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <Image
            src="/Services/TestProductblackbg.png"
            alt="Background"
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 text-white p-6 sm:p-10 md:p-14 rounded-2xl shadow-2xl ">
          <p className="text-xs sm:text-sm font-light mb-4 sm:mb-6">
            Only 1 week per month
          </p>
<h2 className="text-left sm:text-center text-2xl sm:text-xl lg:text-4xl font-semibold mb-6 sm:mb-10 leading-snug">
  Test our product & UI UX design expertise. <br />
  Start a one-week trial for $500
</h2>

          <div className="flex flex-col sm:flex-row gap-6 mb-8">
            {[0, 1].map((col) => (
              <ul
                key={col}
                className="space-y-3 flex-1 text-sm sm:text-base leading-relaxed"
              >
                {points.slice(col * 2, col * 2 + 2).map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Image
                      src="/Icons/tick.png"
                      alt="tick"
                      width={20}
                      height={20}
                      className="mt-1"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div className="text-center sm:text-left">
            <button className="bg-[var(--brand-yellow)] text-[var(--Darkblack)] text-sm sm:text-base px-6 py-3 rounded-full font-medium transition flex items-center gap-2 hover:opacity-90">
              Company Deck
              <span className="p-1.5 rounded-full flex items-center justify-center">
                <Image
                  src="/Icons/black-icon.png"
                  alt="Deck Icon"
                  width={10}
                  height={10}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailTestProduct;
