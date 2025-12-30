"use client"
import React, { useEffect, useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { NAV_ITEMS } from "@/lib/constant"

const ResponsiveNavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      {!menuOpen && (
        <div className="md:hidden pr-2 z-50">
          <button
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="flex items-center gap-2 bg-[var(--darkblue)] text-[var(--white)] px-4 py-2 rounded-[150px] text-base font-semibold"
          >
            <Image
              src="/Icons/Menu-icon.png"
              alt="Menu Icon"
              width={20}
              height={20}
            />
            <span>Menu</span>
          </button>
        </div>
      )}

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-40 flex">
            {/* Overlay Fade */}
            <motion.div
              className="fixed inset-0 bg-black opacity-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
            ></motion.div>

            {/* Sidebar Slide In/Out */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="relative z-50 w-[80%] max-w-[250px] bg-[var(--white)] shadow-xl p-6 flex flex-col"
              id="mobile-menu"
            >
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 text-[var(--gray)]"
              >
                <X size={24} />
              </button>

              <ul className="flex flex-col gap-6 text-[var(--gray)] font-bold text-[16px] mt-10">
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

              <div className="mt-auto pt-6">
                <Link
                  href="/contact-us"
                  className="bg-[var(--darkblue)] cursor-pointer text-[var(--white)] w-[140px] h-[45px] rounded-[150px] text-base font-semibold inline-flex items-center justify-center"
                  aria-label="Talk to us"
                >
                  Talk to us
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ResponsiveNavBar
