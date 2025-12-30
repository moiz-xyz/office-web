"use client"
import Image from "next/image";
import Link from "next/link";

const ServicePageHero = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pb-6 pt-8 flex flex-col lg:flex-row gap-8 lg:gap-16 text-left">
      <div className="w-full lg:w-1/2 lg:ml-30 flex flex-col items-start space-y-6">
        <div>
          <button className="bg-transparent border border-gray-800 rounded-full px-3 py-3 hover:shadow-md transition flex items-center">
            <Image
              src="/Services/clutch-img.png"
              alt="Clutch Rating Badge"
              width={130}
              height={30}
              priority
            />
            <span className="text-base font-bold text-[var(--black)] ml-5">5.0</span>
          </button>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-cabin font-bold text-[var(--black)]">
          Build Experiences that 
          Matter
        </h1>

        <p className="text-base sm:text-lg md:text-lg text-[var(--gray)] font-semibold font-cabin leading-relaxed max-w-xl">
          At NexaCoreX, we turn your ideas into digital products that captivate users and drive business growth. From intuitive UX to clean, scalable UI, we craft experiences that not only look great but perform flawlessly across all platforms.
        </p>

        <p className="text-sm sm:text-base text-[var(--gray)] italic font-instrument font-normal leading-relaxed max-w-xl">
          "Design is the bridge between user intent and product impact.."
        </p>

        <div className="flex items-center flex-wrap gap-4 md:gap-10">
          <Link href = "/contactus">
          <button className="bg-[var(--brand-yellow)]  cursor-pointer text-[var(--service-btn-color)] px-6 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:opacity-90 flex items-center gap-2">
            Consult an expert
            <Image
              src="/Icons/black-icon.png"
              alt="Icon"
              width={10}
              height={10}
              />
          </button>
              </Link>

          {/* Hide this button on small screens */}
          {/* <Link href = "/">
          <button className="hidden sm:block bg-transparent cursor-pointer text-[var(--service-btn-color)] border px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:opacity-90">
            See our works
          </button>
          </Link> */}
        </div>
      </div>

      {/* Hide this image on small screens */}
      <div className="hidden sm:flex w-full lg:w-1/2 justify-start lg:justify-end lg:mt-0">
        <Image
          src="/Services/laptop.png"
          alt="Hero Illustration"
          width={500}
          height={500}
          className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[500px] h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default ServicePageHero;
