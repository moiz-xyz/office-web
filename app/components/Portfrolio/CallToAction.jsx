import Image from "next/image";
import Link from "next/link";

const CallToAction = () => {
  return (
    <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-8 font-cabin">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 py-10 md:py-14">
        <div className="w-full md:w-2/3 text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--black)]">
            Turn your ideas into impactful
          </h2>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-400">
            solutions like them!
          </h2>
        </div>

        <div className="w-full md:w-auto lg:mt-8">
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
  );
};

export default CallToAction;
