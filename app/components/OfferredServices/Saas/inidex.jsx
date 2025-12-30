"use client"
import Image from "next/image"
import Link from "next/link"

const services = [
  "Build Product(MVP)",
  "Webflow",
  "Conversion Rate Optimization Services",
  "Shopify Development",
  "A/B Testing Development and QA",
  "WordPress Development",
  "AI Based Application Development",
  "Web App Development",
  "Mobile App Development",
]

const Saas = () => {
  return (
    <section className="px-4 md:px-12 lg:px-40 py-10 bg-[var(--white)]">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
        {/* Video Side */}
        <div className="w-full lg:w-1/2 lg:pr-8 flex justify-center">
          <div className="w-[85%] h-[550px] relative rounded-lg overflow-hidden shadow-lg">
            <video
              src="/OfferdServices/saasVidoe.mp4"
              className="object-cover w-full h-full"
              playsInline
              muted
              autoPlay
              loop
            />
          </div>
        </div>

        {/* Text Side */}
        <div className="w-full lg:w-1/2 lg:pl-8">
          <h2 className="text-3xl md:text-4xl mb-5 font-bold text-[var(--black)]">
            SaaS
          </h2>
          <p className="text-gray-600 mb-8 max-w-lg font-semibold">
            Skip the handoff headaches. We ensure that our digital products are
            visually appealing and are built to meet growing demand. One expert
            team, one process, zero delays.
          </p>
          <Link href="/service-detail">
            <div className="space-y-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center gap-3 py-2 px-3 hover:bg-gray-100 rounded-md transition-all duration-200"
                >
                  <p className="text-gray-800 font-semibold text-sm sm:text-base flex-1">
                    <span className="mr-2 text-gray-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {service}
                  </p>
                  <Image
                    src="/Icons/black-icon.png"
                    width={14}
                    height={14}
                    alt="arrow icon"
                    className="min-w-[14px] min-h-[14px]"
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

export default Saas
