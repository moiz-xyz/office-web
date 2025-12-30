import Image from "next/image"
import TrustedClientsMobileSection from "./mobile-view"

const logos = [
  "/Trusted/Artistry by rhythm.png",
  "/Trusted/Branch out.png",
  "/Trusted/carlonias.png",
  "/Trusted/champion.png",
  "/Trusted/Colied.png",
  "/Trusted/dj salim.png",
  "/Trusted/Ecomverse.png",
  "/Trusted/good services.png",
  "/Trusted/Hrvatska.png",
  "/Trusted/joy of living.png",
  "/Trusted/Lenderline.png",
  "/Trusted/Mod.png",
  "/Trusted/No greed.png",
  "/Trusted/Now casting kids.png",
  "/Trusted/Pacs Pros.png",
  "/Trusted/jones.png"
]

// Duplicate logos for seamless infinite scroll
const duplicatedLogos = [...logos, ...logos]

const TrustedClients = () => {
  return (
    <div className="w-full bg-[var(--white)] font-cabin relative top-[0.5vw] pt-[clamp(40px,6vw,100px)] items-center ">
      {/* DESKTOP / LAPTOP VIEW */}
      <div className="hidden md:block max-w-[1800px] mx-auto ">
        <h2
          className="
            text-center
            text-[18px]
            font-bold 
            sm:text-[40px]
            mb-[clamp(1.5rem,3vw,3rem)]
            leading-tight
            px-[clamp(1rem,4vw,8rem)]
            max-w-[1000px]
            mx-auto
          "
        >
          Trusted by 100+ startups and enterprises for software, web, and
          digital growth solutions.
        </h2>

        {/* Infinite Scroll Container - Edge to Edge */}
        <div className="relative w-full overflow-hidden pb-2">
          {/* First Row - Scroll Left */}
          <div className="flex mb-[clamp(1rem,2vw,2rem)]">
            <div className="flex gap-[clamp(1rem,2vw,2.5rem)] animate-scroll-left">
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`row1-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-100 md:border-gray-200
                    flex items-center justify-center
                    w-[clamp(200px,18vw,320px)]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-[clamp(12px,1.5vw,24px)]
                    rounded-[8px]
                    transition-all duration-300
                    hover:shadow-md
                  "
                >
                  <Image
                    alt="trusted client logo"
                    src={logo}
                    width={200}
                    height={60}
                    className="
                      object-contain
                      w-full
                      h-full
                    "
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`row1-dup-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-100 md:border-gray-200
                    flex items-center justify-center
                    w-[clamp(200px,18vw,320px)]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-[clamp(12px,1.5vw,24px)]
                    rounded-[8px]
                    transition-all duration-300
                    hover:shadow-md
                  "
                  aria-hidden="true"
                >
                  <Image
                    alt=""
                    src={logo}
                    width={200}
                    height={60}
                    className="
                      object-contain
                      w-full
                      h-full
                    "
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Second Row - Scroll Right */}
          <div className="flex pb-1">
            <div className="flex gap-[clamp(1rem,2vw,2.5rem)] animate-scroll-right ">
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`row2-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-100 md:border-gray-200
                    flex items-center justify-center
                    w-[clamp(200px,18vw,320px)]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-[clamp(12px,1.5vw,24px)]
                    rounded-[8px]
                    transition-all duration-300
                    hover:shadow-md
                  "
                >
                  <Image
                    alt="trusted client logo"
                    src={logo}
                    width={200}
                    height={100}
                    className="
                      object-contain
                      w-full
                      h-full
                    "
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`row2-dup-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-100 md:border-gray-200
                    flex items-center justify-center
                    w-[clamp(200px,18vw,320px)]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-[clamp(12px,1.5vw,24px)]
                    rounded-[8px]
                    transition-all duration-300
                    hover:shadow-md
                  "
                  aria-hidden="true"
                >
                  <Image
                    alt=""
                    src={logo}
                    width={200}
                    height={60}
                    className="
                      object-contain
                      w-full
                      h-full
                    "
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="md:hidden">
        <h2
          className="
            text-center
            text-[clamp(0.875rem,4vw,1.125rem)]
            text-[var(--black)]
            font-semibold
            mb-6
            leading-tight
            px-4
          "
        >
          Trusted by 100+ startups and enterprises for software, web, and
          digital growth solutions.
        </h2>

        {/* Mobile Infinite Scroll Container - Edge to Edge */}
        <div className="relative w-full overflow-hidden pb-2">
          {/* Mobile Row 1 - Scroll Left */}
          <div className="flex mb-3">
            <div className="flex gap-3 animate-scroll-left-mobile">
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`mobile-row1-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-200
                    flex items-center justify-center
                    w-[140px]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-3
                    rounded-[8px]
                  "
                >
                  <Image
                    alt="trusted client logo"
                    src={logo}
                    width={120}
                    height={40}
                    className="object-contain w-full h-full"
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`mobile-row1-dup-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-200
                    flex items-center justify-center
                    w-[140px]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-3
                    rounded-[8px]
                  "
                  aria-hidden="true"
                >
                  <Image
                    alt=""
                    src={logo}
                    width={120}
                    height={40}
                    className="object-contain w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Row 2 - Scroll Right */}
          <div className="flex pb-1">
            <div className="flex gap-3 animate-scroll-right-mobile">
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`mobile-row2-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-200
                    flex items-center justify-center
                    w-[140px]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-3
                    rounded-[8px]
                  "
                >
                  <Image
                    alt="trusted client logo"
                    src={logo}
                    width={120}
                    height={40}
                    className="object-contain w-full h-full"
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`mobile-row2-dup-${index}`}
                  className="
                    flex-shrink-0
                    border border-gray-200
                    flex items-center justify-center
                    w-[140px]
                    aspect-[7/2]
                    bg-[var(--white)]
                    p-3
                    rounded-[8px]
                  "
                  aria-hidden="true"
                >
                  <Image
                    alt=""
                    src={logo}
                    width={120}
                    height={40}
                    className="object-contain w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrustedClients
