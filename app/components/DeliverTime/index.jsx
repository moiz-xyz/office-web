"use client";
import Image from "next/image";
import Link from "next/link";

const DeliverTime = () => {
  return (
    <section className="bg-[var(--Darkblack)] text-[var(--white)] px-[clamp(1.5rem,4vw,5rem)] py-[clamp(3rem,6vw,6rem)] flex items-center justify-center min-h-screen">
      <div className="flex flex-col md:grid md:grid-cols-[2fr_1fr] gap-[clamp(2rem,4vw,5rem)] items-center w-full max-w-[1400px]">

        {/* LEFT SECTION */}
        <div className="order-1 md:order-none flex flex-col justify-center w-full">
          <h2 className="font-cabin font-bold text-[clamp(1.9rem,4vw,3.3rem)] leading-[1.3] text-[var(--white)]">
            <span className="lg:line-clamp-1">
              We deliver on time, in days and weeks
            </span>
            <span className="text-gray-400 text-[clamp(1.9rem,4vw,3.3rem)]">—not months.</span>
          </h2>

          {/* Step Boxes */}
          <div
            className="
              mt-[clamp(1.5rem,3vw,3rem)] 
              w-full max-w-[750px] md:max-w-[900px]
              flex flex-col 
            "
          >
            {[
              "Onboard in <1 day",
              "Understand Scope & Strategy",
              "First designs in 4-5 days",
            ].map((item, index) => (
              <div
                key={index}
                className="
                  flex items-start bg-[#1a1a1a] border-b border-[#3A3A3A] 
                  p-[clamp(1rem,2vw,1.46rem)] rounded-md w-full
                "
              >
                <span className="font-semibold text-[clamp(0.75rem, 1vw, 1rem] mr-3 min-w-[30px] text-[#7E7E81]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[clamp(0.9rem,1.2vw,1rem)] leading-[1.5]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* Testimonial & Button for small screens */}
          <div
            className="
              mt-[clamp(2rem,4vw,3rem)] 
              md:hidden flex flex-col justify-center items-start w-full
            "
          >
            <p className="text-[clamp(1rem,1.1vw,1.1rem)] line-clamp-3 text-[var(--white)] leading-[2] mb-8">
              “NexacoreX delivered exactly what we needed—fast, creative, and professional. Highly recommend!”
            </p>

            <div className="flex items-center gap-4 mb-6">
              <Image
                src="/Profile/Profile.png"
                width={40}
                height={40}
                alt="CEO Avatar"
              />
              <div>
                <p className="font-semibold text-[clamp(0.88rem,1.1vw,1.02rem)]">— Sarah Lee</p>
                <p className="text-sm text-gray-400 text-[clamp(0.88rem,1.1vw,0.88rem)]">CEO & Founder @ Hutly</p>
              </div>
            </div>

            <Link href="/contact-us">
              <button className="bg-[var(--brand-yellow)] text-[1.16rem] text-[var(--black)] px-[1.5rem] py-[0.75rem] rounded-full font-semibold flex items-center gap-2 transition hover:opacity-90 w-max">
                Book a call
                <Image
                  src="/Icons/black-icon.png"
                  alt="Arrow Icon"
                  width={12}
                  height={12}
                />
              </button>
            </Link>
          </div>

          {/* Bottom Text */}
          <div className="mt-[clamp(5rem,6vw,5rem)]">
            <h2 className="text-[clamp(1.9rem,4vw,3.3rem)] line-clamp-1 font-cabin font-bold mb-2 text-[var(--white)]">
              From startup to enterprise,grow your business
            </h2>
            <p className="text-[clamp(1.9rem,4vw,3.3rem)] line-clamp-1 text-gray-400 font-bold">
              with fast and creative designs!
            </p>
          </div>
        </div>

        {/* RIGHT SECTION — visible only on md and up */}
        <div
          className="hidden md:flex flex-col justify-center mb-[3rem]
              p-[clamp(1.5rem,2.5vw,2rem)]
               md:ml-[clamp(1rem,2vw,2.5rem)] max-w-[350px]"
        >
          <p className="text-[clamp(1rem,1.1vw,1.1rem)] text-[var(--white)] leading-[1.6] mb-4">
            “NexacoreX delivered exactly what we needed—fast, creative, and professional. Highly recommend!”
          </p>

          <div className="flex items-center gap-4 mb-6">
            <Image
              src="/Profile/Profile.png"
              width={40}
              height={40}
              alt="CEO Avatar"
            />
            <div>
              <p className="font-semibold text-[clamp(0.88rem,1.1vw,1.02rem)]">— Sarah Lee</p>
              <p className="text-sm text-gray-400 text-[clamp(0.88rem,1.1vw,0.88rem)]">CEO & Founder @ Hutly</p>
            </div>
          </div>

          <Link href="/contact-us">
            <button className="bg-[var(--brand-yellow)] text-[var(--black)] px-[1.5rem] py-[0.75rem] rounded-full font-semibold flex items-center gap-2 transition hover:opacity-90 w-max">
              Book a call
              <Image
                src="/Icons/black-icon.png"
                alt="Arrow Icon"
                width={12}
                height={12}
              />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DeliverTime;
