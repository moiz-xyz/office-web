import Image from "next/image";
import Link from "next/link";

const CallToAction = () => {
  return (
    <div
      className="
         
        font-cabin
      "
    >
      <div
        className="
          flex flex-col md:flex-row 
          justify-between items-center md:items-start 
          gap-[clamp(1rem,2.5vw,3rem)] 
          // py-[clamp(1.1rem,5vw,0.5rem)]
        "
      >
        {/* ✅ TEXT SECTION */}
        <div className="w-full md:w-2/3 text-left">
          <h1
            className="
              text-[clamp(1.75rem,3.2vw,3.5rem)] 
              font-bold text-[var(--black)] 
              leading-[1.2]
            "
          >
            Turn your ideas into impactful
          </h1>
          <h2
            className="
              text-[clamp(1.75rem,3.2vw,3.5rem)] 
              font-bold text-[#1B1B1B]
              leading-[1.2]
            "
          > <span className="text-[#29242469]">
            solutions like them!
          </span>
          </h2>
        </div>

        {/* ✅ BUTTON SECTION */}
        <div className="w-full md:w-auto lg:mt-[clamp(1rem,2vw,2.5rem)] flex justify-start md:justify-end">
          <Link href="/services">
            {/* <button
              className="
                flex items-center gap-x-[clamp(0.25rem,0.7vw,0.6rem)]
                bg-[var(--darkblue)] cursor-pointer 
                text-[var(--white)]
                text-[clamp(0.875rem,1vw,1.1rem)]
                px-[clamp(1.2rem,2.5vw,3rem)]
                py-[clamp(0.6rem,1vw,1rem)]
                rounded-full transition hover:opacity-90
              "
            >
              Start your project
              <Image
                src="/Icons/white-icons.png"
                alt="arrow icon"
                width={12}
                height={12}
                className="object-contain"
              />
            </button> */}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;

