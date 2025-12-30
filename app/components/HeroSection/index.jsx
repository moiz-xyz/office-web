"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const paraRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);
  const [textDone, setTextDone] = useState(false);
  const [navbarDone, setNavbarDone] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [scrollDir, setScrollDir] = useState("up");
  const pathname = usePathname();
  const lastScrollY = useRef(0);

  const handleScroll = () => {
    if (!heroRef.current) return;

    const { top, bottom } = heroRef.current.getBoundingClientRect();
    const currentScrollY = window.scrollY;

    // Detect scroll direction
    const direction = currentScrollY > lastScrollY.current ? "down" : "up";
    setScrollDir(direction);

    // Scroll down → hero in viewport → show video
    if (direction === "down" && bottom > 0 && top < window.innerHeight) {
      if (!showVideo) {
        setShowVideo(true);
        window.dispatchEvent(new Event("videoStart"));
      }
    }

    // Scroll up → hide video
    if (direction === "up") {
      if (showVideo) {
        setShowVideo(false);
        window.dispatchEvent(new Event("videoEnd"));
      }
    }

    lastScrollY.current = currentScrollY;
  };

  useEffect(() => {
    if (pathname !== "/") return;

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, showVideo]);

  const handleVideoEnd = () => {
    setShowVideo(false);
    window.dispatchEvent(new Event("videoEnd"));
  };

  // useEffect(() => {
  //   if (!navbarDone) return

  //   // Title
  //   titleRef.current?.classList.add("slide-left-show")
  //   // Paragraph after 300ms
  //   setTimeout(() => paraRef.current?.classList.add("slide-left-show"), 300)
  //   // CTA button after 600ms
  //   setTimeout(() => ctaRef.current?.classList.add("slide-left-show"), 600)
  //   // After last animation, mark textDone
  //   setTimeout(() => setTextDone(true), 1600) // 🔹 updated to match CSS animation duration
  // }, [navbarDone])

  // // 🔹 Image animation after text
  // useEffect(() => {
  //   if (!textDone) return
  //   imageRef.current?.classList.add("slide-right-in-show")
  // }, [textDone])

  useEffect(() => {
    // ⚡ UPDATED: Wait for navbar animation to complete first
    const handleNavbarDone = () => {
      setTimeout(() => {
        // 🔹 text animation start 2ms later
        titleRef.current?.classList.add("slide-left-show");
        setTimeout(() => paraRef.current?.classList.add("slide-left-show"), 300);
        setTimeout(() => ctaRef.current?.classList.add("slide-left-show"), 300);

        // 🔹 image animation 2ms after text start
        setTimeout(() => imageRef.current?.classList.add("slide-right-in-show"), 600);
      }, 1);
    };

    window.addEventListener("navbarAnimationDone", handleNavbarDone);
    return () => window.removeEventListener("navbarAnimationDone", handleNavbarDone);
  }, []);


  if (pathname !== "/") return null

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden lg:bg-[var(--white)] flex flex-col sm:flex-row justify-between items-start  md:items-start px-[clamp(16px,4vw,128px)] sm:pt-[20px] md:pt-[22px] h-screen"
    >
      {/* LEFT CONTENT */}
      <div className="min-w-[full] sm:h-auto h-full flex flex-col justify-center  sm:items-start md:items-start gap-[clamp(13px,10px,8px)] z-10  pt-0">
        <h1 ref={titleRef} // 🔹 attach ref
          className="hero-title opacity-0 text-[24px] sm:text-[32px] md:text-[32px] lg:text-[64px] font-cabin font-bold leading-tight md:leading-[1.12] text-[#1B1B1B] whitespace-pre-line" >
          We turn ambitious ideas into scalable software and profitable digital
          outcomes.
        </h1>


        <p
          ref={paraRef} // 🔹 attach ref
          className="hero-para opacity-0 text-[#212121] lg:w-[600px] w-full font-cabin text-[12px] sm:text-[16px] md:text-[1rem] lg:text-[1.2rem] md:leading-relaxed md:tracking-wide" >
          We design and develop software, web, and marketing solutions that help
          businesses connect with their audiences, build stronger brands, and
          achieve sustainable growth.
        </p>

        <video
          src="Portfolio/hero_section.mp4"
          alt="Hero Image"
          width={350}
          height={250}
          className="rounded-xl hidden"
          autoPlay
          muted
          loop
        />

        <Link href="/contact-us">
          <button ref={ctaRef} // 🔹 attach ref
            className="hero-cta opacity-0 flex items-center gap-x-[clamp(6px,1vw,4px)] bg-[#3F2FEE] text-white text-[clamp(0.75rem,1.5vw,14px)] font-medium px-[clamp(20px,3vw,32px)] py-[clamp(8px,1.5vw,18px)] rounded-full hover:opacity-90 transition-all duration-300">
            Free Consultation
            <Image
              src="/Icons/white-icons.png"
              alt="arrow"
              width={16}
              height={16}
              className="w-[clamp(8px,1.5vw,12px)] h-[clamp(8px,1.5vw,12px)]"
            />
          </button>
        </Link>
      </div>

      {/* RIGHT IMAGE */}
      <div ref={imageRef} // 🔹 attach ref

        className="hero-image opacity-0 md:w-[750px] flex items-start justify-center md:justify-end relative sm:justify-center sm:items-center h-full md:h-full"
      >
        <video
          src="Portfolio/hero_section.mp4"
          alt="Hero Image"
          width={350}
          height={250}
          className="rounded-xl"
          autoPlay
          muted
          loop
        />
      </div>

      {/* VIDEO OVERLAY */}
      {showVideo && (
        <div className="absolute inset-0 bg-black z-[9999] flex items-center justify-center transition-opacity duration-700 animate-fadeIn">
          <video
            src="Portfolio/hero_section.mp4"
            autoPlay
            muted
            playsInline
            className="w-full h-full sm:h-auto sm:w-[100vw] object-cover"
            onEnded={handleVideoEnd}
          />
        </div>
      )}
    </section>
  )
}

export default HeroSection
