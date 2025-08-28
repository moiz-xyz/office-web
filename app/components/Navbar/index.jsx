"use client"
import ResponsiveNavBar from "./ResponsiveNavBar"
import Image from "next/image"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import { logoVariants, navListVariants } from "../Animations/Animtion"
import Link from "next/link"
import { NAV_ITEMS } from "@/lib/constant"
const Navbar = () => {
  const pathname = usePathname()
  const isServiceDetailPage = pathname === "/service-detail"

  const bgColorClass = isServiceDetailPage
    ? "bg-[var(--black)]"
    : "bg-[var(--white)]"
  const textColorClass = isServiceDetailPage
    ? "text-[var(--white)]"
    : "text-[var(--black)]"
  const navLinkColor = isServiceDetailPage
    ? "text-[var(--white)]"
    : "text-[var(--gray)]"
  const headingPrimaryColor = isServiceDetailPage
    ? "text-[var(--white)]"
    : "text-[var(--darkblue)]"
  const headingMidColor = isServiceDetailPage
    ? "text-[var(--white)]"
    : "text-[var(--black)]"

  const navStyle = isServiceDetailPage ? "bg-[var(--darkblue)]" : ""

  return (
    <nav className={`${navStyle} w-full pb-4 font-cabin pt-6`}>
      <div
        className={`${bgColorClass} ${textColorClass} max-w-5xl mx-auto h-20 px-4 md:px-6 rounded-xl shadow-md flex items-center justify-between`}
      >
        <motion.div
          className="pl-2 md:pl-4"
          variants={logoVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex flex-col items-start leading-tight">
            <Link href="/">
              <Image
                src={
                  isServiceDetailPage
                    ? "/Icons/white-logo.png"
                    : "/Icons/logo-icon.png"
                }
                alt="AgentifyLab Logo"
                width={70}
                height={65}
              />
            </Link>
            <h2 className="text-[12px] md:text-[15px] font-semibold mt-1 tracking-wide">
              <span className={`${headingPrimaryColor}`}>Nexa</span>
              <span className={`${headingMidColor}`}>Core</span>
              <span className={`${headingPrimaryColor}`}>X</span>
            </h2>
          </div>
        </motion.div>

        {/* Nav Links */}
        <motion.div
          className="hidden md:flex flex-1 justify-center"
          variants={navListVariants}
          initial="hidden"
          animate="visible"
        >
          <ul
            className={`flex gap-10 font-bold text-[16px] tracking-[-0.68px] ${navLinkColor}`}
          >
            {NAV_ITEMS.map(item => (
              <li
                key={item.label}
                className="flex items-center gap-1 cursor-pointer"
              >
                <Link href={item.href} className="flex items-center gap-1">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="hidden md:block pr-4"
          variants={navListVariants}
          initial="hidden"
          animate="visible"
        >
          <Link
            href="/contact-us"
            className="bg-[var(--darkblue)] cursor-pointer text-[var(--white)] w-[140px] h-[45px] rounded-[150px] text-base font-semibold inline-flex items-center justify-center"
            aria-label="Talk to us"
          >
            Talk to us
          </Link>
        </motion.div>

        <ResponsiveNavBar />
      </div>
    </nav>
  )
}

export default Navbar
