"use client";
import ResponsiveNavBar from "./ResponsiveNavBar";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constant";
import { useEffect, useState } from "react";

const Navbar = () => {
  const pathname = usePathname();
  const isServiceDetailPage = pathname === "/service-detail";
  const bgColorClass = isServiceDetailPage ? "md:bg-[var(--black)]" : "md:bg-[var(--white)]";
  const textColorClass = isServiceDetailPage ? "md:text-[var(--white)]" : "md:text-[var(--black)]";
  const navLinkColor = isServiceDetailPage ? "md:text-[var(--white)]" : "md:text-[var(--gray)]";
  const headingPrimaryColor = isServiceDetailPage ? "md:text-[var(--white)]" : "md:text-[var(--darkblue)]";
  const headingMidColor = isServiceDetailPage ? "md:text-[var(--white)]" : "md:text-[var(--black)]";

  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Listen for video hide/show events
    const handleVideoStart = () => setHidden(true);
    const handleVideoEnd = () => setHidden(false);
    window.addEventListener("videoStart", handleVideoStart);
    window.addEventListener("videoEnd", handleVideoEnd);

    // ⚡ Trigger navbar animation instantly on page render
    const nav = document.querySelector("nav");
    if (nav) {
      nav.classList.add("navbar-slide-down");
      setTimeout(() => {
        window.dispatchEvent(new Event("navbarAnimationDone"));
      }, 800);
    }

    return () => {
      window.removeEventListener("videoStart", handleVideoStart);
      window.removeEventListener("videoEnd", handleVideoEnd);
    };
  }, []);

  return (
    <nav
      className={`w-full font-cabin overflow-hidden z-50 ${hidden ? "h-0 opacity-0" : "h-20 opacity-100"}`}
    >
      <div
        className={`bg-[#F8F8F8] ${bgColorClass} ${textColorClass} max-w-5xl mx-auto h-20 px-4 md:px-6 md:rounded-xl flex items-center justify-between`}
      >
        {/* Logo */}
        <div className="pl-2 md:pl-4">
          <Link href="/">
            <Image
              src={isServiceDetailPage ? "/Icons/white-logo.png" : "/Icons/logo-icon.png"}
              alt="NexaCoreX Logo"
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

        {/* Nav Links */}
        <div className="hidden md:flex flex-1 justify-center">
          <ul className={`flex gap-10 font-bold text-[16px] tracking-[-0.68px] ${navLinkColor}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block pr-4">
          <Link
            href="/contact-us"
            className="bg-[var(--darkblue)] text-[var(--white)] w-[140px] h-[45px] rounded-[150px] text-base font-semibold inline-flex items-center justify-center"
          >
            Talk to us
            <Image src="/Icons/white-icons.png" alt="arrow icon" width={10} height={10} className="relative left-2" />
          </Link>
        </div>

        <ResponsiveNavBar />
      </div>
    </nav>
  );
};

export default Navbar;
