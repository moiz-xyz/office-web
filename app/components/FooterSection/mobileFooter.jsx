import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  services: [
    "Branding",
    "UI/UX Design",
    "Web Design",
    "SaaS Design",
    "Webflow",
    "Build Product (MVP)",
    "Mobile App",
    "Design System",
    "Conversion Rate (CRO)",
  ],
  caseStudies: [
    "Open Hub",
    "Better AI",
    "Spacebook",
    "Kodaxi",
    "View all work",
  ],
  contact: ["Clutch", "Behance", "Dribbble", "Awwwards"],
  social: ["Instagram", "Facebook", "LinkedIn", "Twitter"],
};

const MobileFooter = () => {
  return (
    <footer className="bg-[var(--Darkblack)] text-white p-6 space-y-6 sm:hidden">
      {/* Header */}
      <div>
        <Link href = "/">
        <h2 className="text-2xl font-bold text-white">
          NexaCore<span className="text-indigo-500">X</span>
        </h2>
        </Link>
        <p className="text-sm text-gray-400 mt-2">
          NexaCore is a global UI/UX design agency that delivers design-led
          user-friendly solutions for web, mobile, SaaS, and platforms.
        </p>
        <button className="mt-4 bg-[var(--brand-yellow)] text-[var(--Darkblack)] text-sm px-5 py-2 rounded-full font-medium flex items-center gap-2">
          Company Deck
          <div className="bg-[var(--Darkblack)] p-1.5 rounded-full">
            <Image
              src="/Icons/Down-icon.png"
              alt="Deck Icon"
              width={14}
              height={14}
            />
          </div>
        </button>
      </div>

      {/* Services - 2 column grid */}
      <div>
        <h4 className="font-semibold mb-2">Services</h4>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-gray-400">
          {footerLinks.services.map((item, i) => (
            <li key={i}>
              <Link href="/services">{item}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Case Studies & Contact - flex row */}
      <div className="flex flex-wrap gap-6">
        <div className="flex-1 min-w-[40%]">
          <h4 className="font-semibold mb-2">Case studies</h4>
          <ul className="space-y-1 text-sm text-gray-400">
            {footerLinks.contact.map((item, i) => (
              <li key={i}>
                <Link href="/contact-us">{item}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1 min-w-[40%]">
          <h4 className="font-semibold mb-2">Contact</h4>
          <ul className="space-y-1 text-sm text-gray-400">
            {footerLinks.contact.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-col space-y-1 text-sm text-gray-400">
          {footerLinks.social.map((item, i) => (
            <a key={i} href="#">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 bg-[var(--brand-yellow)] text-[var(--Darkblack)] rounded-full px-4 py-2">
          <p className="text-sm font-medium whitespace-nowrap">
            Let's work together
          </p>
          <button className="bg-[var(--Darkblack)] p-2 rounded-full flex items-center justify-center">
            <Image
              src="/Icons/white-icons.png"
              alt="Arrow Right"
              width={15}
              height={10}
            />
          </button>
        </div>
      </div>

      {/* Legal */}
      <div className="text-xs text-gray-500 text-center">
        <p>© NexaCore LLC • 2025</p>
        <p>NexaCore is a limited liability company in U.S.A.</p>
      </div>

      {/* Watermark */}
      <div className="mt-6 text-white text-4xl text-center font-bold opacity-10 select-none pointer-events-none">
        AgentifyLab
      </div>
    </footer>
  );
};

export default MobileFooter;
