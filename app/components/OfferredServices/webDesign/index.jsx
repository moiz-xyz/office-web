"use client"
import Image from "next/image"
import Link from "next/link"

const services = [
  "Web Design",
  "SaaS Design",
  "Design System",
  "Product Design",
  "Website Redesign",
  "B2B Website Design",
  "Landing Page Design",
  "E-commerce Design",
  "Startup Web Design",
]

const WebDesign = () => {
  return (
    <section className="px-4 sm:px-6 md:px-12 lg:px-28 xl:px-40 py-12 bg-[var(--white)]">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
        {/* Text Side */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-[var(--black)]">
            Web Design
          </h2>
          <p className="text-gray-600 mb-6 sm:mb-8 max-w-lg font-semibold text-sm sm:text-base">
            You don't just need a website, you need a sales machine. Our web
            design is user-friendly, fully responsive, and supports SEO. With
            each scroll, you can expect more clicks, longer time spent on your
            website, and more conversions.
          </p>
          <Link href="/service-detail">
            <div className="space-y-2">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center pb-2 border-b border-gray-100 group cursor-pointer"
                >
                  <div className="text-gray-800 font-medium text-sm sm:text-base">
                    <span className="mr-3 text-gray-500">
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

        {/* Image Side */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="w-full sm:w-[80%] h-[300px] sm:h-[400px] md:h-[500px] relative">
            <Image
              src="/OfferdServices/webdesign.jpg"
              fill
              className="object-cover rounded-lg shadow-lg"
              priority
              alt="Web design service"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default WebDesign
