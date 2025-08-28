"use client"
import Image from "next/image";
import Link from "next/link";

const DeliverTime = () => {
  return (
    <section className="bg-[var(--Darkblack)] text-[var(--white)] px-6 py-16 md:px-20 lg:px-22">
      <div className="flex flex-col md:grid md:grid-cols-[2fr_1fr] gap-10 items-start w-full">
        
        {/* Left Section */}
        <div className="order-1 md:order-none">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 max-w-xl">
            Delivered on Time—In Days or Weeks, Not Months.
            <span className="text-gray-400">—not months.</span>
          </h2>

          <div className="space-y-3">
            {[
              "Onboard in a Flash - Start Within 24 Hours",
              "Strategy That Wins - We Understand Your Vision",
              "Interactive Designs in Just 4-5 Days",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start bg-[#1a1a1a] p-4 rounded-lg"
              >
                <span className="text-[var(--gray)] font-semibold mr-3 min-w-[30px]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </div>
            ))}
          </div>

          {/* Headings should come before testimonial on small screens */}
          <div className="pt-16 sm:pt-20 lg:pt-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[var(--white)]">
              From startup to enterprise, grow your business
            </h2>
            <p className="text-3xl text-gray-400 max-w-xl font-bold">
              with fast and creative designs!
            </p>
          </div>
        </div>

        {/* Right Section (Testimonial) */}
        <div className="space-y-4 max-w-full md:max-w-xs order-2 md:order-none">
          <p className="text-sm text-[var(--white)]">
         “NeaxcoreX delivered exactly what we needed—fast, creative, and professional. Highly recommend!”
          </p>

          <div className="flex items-center gap-3">
            <Image
              src="/Profile/Profile.png"
              width={40}
              height={40}
              alt="CEO Avatar"
              className="rounded-full"
            />
            <div>
              <p className="font-semibold">— Sarah Lee</p>
              <p className="text-sm text-gray-400">CEO & Founder @ Hutly </p>
            </div>
          </div>

          <Link href="/contact-us">
            <button className="bg-[var(--brand-yellow)] text-[var(--black)] px-5 py-2 rounded-full font-semibold flex items-center gap-2 transition w-max">
              Book a call
              <Image
                src="/Icons/black-icon.png"
                alt="Arrow Icon"
                width={10}
                height={10}
              />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DeliverTime;
