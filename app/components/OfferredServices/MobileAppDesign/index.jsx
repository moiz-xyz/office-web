"use client"
import Image from "next/image"
import Link from "next/link"

const services = [
  "Mobile App Design",
  "Design systems",
  "iOS App Design",
  "Android App Design",
  "App Redesign",
  "UX Design",
  "UI Design",
  "Usability testing",
]

const MobileAppDesign = () => {
  return (
    <section className="px-4 sm:px-6 md:px-12 lg:px-40 py-10 bg-[var(--white)]">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
        {/* Image Side */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-full max-w-[400px] h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] relative">
            <Image
              src="/OfferdServices/mobileAppdesign.png"
              fill
              className="object-cover rounded-lg shadow-lg"
              alt="UI UX Design Image"
              priority
            />
          </div>
        </div>

        {/* Text Side */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4 font-bold text-[var(--black)] text-start lg:text-left">
            Mobile App Design
          </h2>
          <p className="text-gray-600 mb-6 sm:mb-8 font-medium max-w-xl mx-auto lg:mx-0 text-start lg:text-left text-base sm:text-lg">
            Make your app feel effortless from the first tap. We produce a neat
            and functional app that leads users through each action, improving
            their confidence and daily usage.
          </p>
          <Link href="/service-detail">
            <div className="space-y-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b border-gray-200 pb-2 group cursor-pointer"
                >
                  <div className="text-gray-800 font-medium text-sm sm:text-base">
                    <span className="mr-3 text-gray-500 font-semibold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {service}
                  </div>
                  <Image
                    src="/Icons/black-icon.png"
                    width={12}
                    height={12}
                    alt="arrow icon"
                  />
                </div>
              ))}
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default MobileAppDesign
