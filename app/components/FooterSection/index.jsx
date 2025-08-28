"use clinet"
import Image from "next/image"
import MobileFooter from "./mobileFooter"
import Link from "next/link"
const footerLinks = {
  servicesColumn1: [
    "Branding",
    "UI/UX Design",
    "Web Design",
    "SaaS Design",
    "Webflow",
    "Build Product (MVP)",
  ],
  servicesColumn2: [
    "Mobile App",
    "Design System",
    "Webflow",
    "Build Product (MVP)",
    "Conversion Rate (CRO)",
  ],
  caseStudies: [
    "Open Hub",
    "Better AI",
    "Spacebook",
    "Kodaxi",
    "View all work",
  ],
  contactLinks: ["Clutch", "Behance", "Dribbble", "Awwwards"],
  socialLinks: ["Instagram", "Facebook", "LinkedIn", "Twitter"],
}

const FooterSection = () => {
  return (
    <footer className="relative bg-[var(--Darkblack)] text-[var(--white)] pt-16 px-6 md:px-10 lg:px-20 overflow-hidden">
      <div className="block sm:hidden">
        <MobileFooter />
      </div>

      <div className="hidden sm:block">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-10 z-10 relative">
          <div className="md:col-span-1">
            <Link href="/">
              <h2 className="text-2xl font-bold text-white  cursor-pointer">
                NexaCore<span className="text-indigo-500">X</span>
              </h2>
            </Link>
            <p className="text-sm text-gray-400 mt-4 mb-6">
              NexaCore is a global UI/UX design agency that delivers design-led
              user-friendly solutions for web, mobile, SaaS, and platforms.
            </p>
            <Link href="/about-us">
              <button className="bg-[var(--brand-yellow)] text-[var(--Darkblack)] text-sm px-6 py-3 rounded-full font-medium transition flex items-center gap-2">
                Company Deck
                <div className="bg-[var(--Darkblack)] p-1.5 rounded-full flex items-center justify-center">
                  <Image
                    src="/Icons/Down-icon.png"
                    alt="Deck Icon"
                    width={14}
                    height={14}
                  />
                </div>
              </button>
            </Link>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks.servicesColumn1.map((item, index) => (
                <li key={index}>
                  <Link href="/services">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 invisible md:visible">&nbsp;</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks.servicesColumn2.map((item, index) => (
                <li key={index}>
                  <Link href="/services">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Case studies</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks.caseStudies.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks.contactLinks.map((item, index) => (
                <li key={index}>
                  <Link href="/contact-us">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-t border-gray-800 pt-6 z-10 relative">
          <div className="flex gap-6 text-sm text-gray-400">
            {footerLinks.socialLinks.map((item, index) => (
              <a key={index} href="#">
                {item}
              </a>
            ))}
          </div>

          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-3">
              <span className="text-sm text-white font-medium">
                Let's work together
              </span>
              <button
                type="button"
                className="bg-[var(--brand-yellow)] text-[var(--brand-yellow)] p-1 rounded-full transition flex items-center justify-center"
                aria-label="Contact AgentifyLab"
              >
                <Image
                  src="/Icons/black-icon.png"
                  alt=""
                  width={15}
                  height={10}
                />
              </button>
            </div>
            <h2 className="text-[#EBFE5B] rounded text-base font-semibold">
              Call Nexa CoreX
            </h2>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-10 text-xs text-gray-500 z-10 relative">
          <p>AgentifyLab LLC © 2015</p>
          <p>NexaCore is a limited liability company based in USA</p>
        </div>

        <div className="w-full text-center text-[clamp(2rem,35vw,30rem)]  md:text-[clamp(2rem,25vw,12rem)] font-medium text-white opacity-25 pointer-events-none select-none leading-none z-0">
          AgentifyLab
        </div>
      </div>
    </footer>
  )
}

export default FooterSection
