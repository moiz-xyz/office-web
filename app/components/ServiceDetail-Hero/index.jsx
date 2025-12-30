import Image from "next/image";

const ServiceDetailHero = () => {
  return (
    <section
      className="px-4 sm:px-6 lg:px-8 pb-12 pt-8 flex flex-col lg:flex-row gap-8 lg:gap-16 text-left"
      style={{ background: "var(--service-hero-bg)" }}
    >
      <div className="w-full lg:w-1/2 lg:ml-30 flex flex-col items-start space-y-6">
        <div>
          <button className="bg-transparent border border-gray-800 rounded-full px-3 py-3 hover:shadow-md transition flex items-center">
            <Image
              src="/Services/clutch-white.png"
              alt="Clutch Rating Badge"
              width={130}
              height={30}
              priority
            />
            <span className="text-base font-bold text-[var(--white)] ml-5">
              5.0
            </span>
          </button>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-cabin font-bold text-[var(--white)]">
          Saas UI UX design <br />
          services agency
        </h1>

        <p className="text-base sm:text-lg md:text-lg text-[var(--white)] font-normal font-cabin leading-relaxed max-w-xl">
          Build a product that's not just usable, but unforgettable. We help
          SaaS companies turn ideas into intuitive, scalable design systems that
          make adoption easier, faster, and far more valuable.
        </p>
        <p className="text-sm sm:text-base text-gray-400 italic font-instrument font-light leading-relaxed max-w-xl">
          "Your SaaS website isn't just a homepage — it's your #1 sales rep.”
        </p>

        <div className="flex items-center flex-wrap gap-4 md:gap-10">
          <button className="bg-[var(--brand-yellow)] text-[var(--service-btn-color)] px-6 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:opacity-90 flex items-center gap-2">
            Consult an expert
            <Image
              src="/Icons/black-icon.png"
              alt="Icon"
              width={10}
              height={10}
            />
          </button>

          {/* Hide this button on small screens */}
          <button className="hidden sm:block bg-transparent text-[var(--white)] border px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:opacity-90">
            See our works
          </button>
        </div>
      </div>

      {/* Hide this image on small screens */}
      <div className="hidden sm:flex w-full lg:w-1/2 justify-start lg:justify-end lg:mt-0">
        <Image
          src="/Services/service-detail-hero.png"
          alt="Hero Illustration"
          width={600}
          height={600}
          className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[600px] lg:mt-20 h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default ServiceDetailHero;
