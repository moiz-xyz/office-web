"use client"
import Image from "next/image"
import Link from "next/link"

const services = [
  "Branding & Identity",
  "Corporate identity design",
  "Brand strategy",
  "Motion graphics design",
  "Graphic design",
  "Startup branding",
  "Logo Design",
]

const BrandingIdentity = () => {
  return (
    <section className="px-4 md:px-12 lg:px-40 py-10 bg-[var(--white)]">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
        {/* Text Side */}
        <div className="w-full lg:w-1/2 lg:pl-8">
          <h2 className="text-3xl md:text-4xl mb-5 font-bold text-[var(--black)]">
            Branding & Identity
          </h2>
          <p className="text-gray-600 mb-8 max-w-lg font-semibold">
            Turn first impressions into a lasting impact. We make sure your
            audience can instantly relate to your brand, wherever they find it.
            From logo to tone, all the details are carefully unified to help
            inspire trust and recognition.
          </p>

          <Link href="/service-detail">
            <div className="space-y-5">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center group cursor-pointer pb-2 hover:text-[var(--primary)] transition-colors duration-300"
                >
                  <div className="text-gray-800 font-semibold">
                    <span className="mr-3 text-gray-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {service}
                  </div>
                  <div className="w-4 h-4 relative">
                    <Image
                      src="/Icons/black-icon.png"
                      alt="arrow icon"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Link>
        </div>

        {/* Video Side */}
        <div className="w-full lg:w-1/2 lg:pr-8 flex justify-center">
          <div className="w-[85%] h-[450px] relative rounded-lg overflow-hidden shadow-lg">
            <video
              src="/OfferdServices/branding & identity.mp4"
              className="object-cover w-full h-full"
              playsInline
              muted
              autoPlay
              loop
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandingIdentity
