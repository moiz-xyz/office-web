"use client"
import { motion } from "framer-motion"
import { heroTextVariants } from "../Animations/Animtion"
import Link from "next/link"
import Image from "next/image"

const HeroSection = () => {
  return (
    <section className="px-4 sm:px-6 lg:mt-15 lg:px-8 pb-6 pt-4 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-16 lg:text-left">
      <div className="space-y-6 lg:px-20">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-cabin font-bold text-[var(--black)] "
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          We design Software that Engages, Scales, and Lasts
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg md:text-xl text-[var(--gray)] font-cabin leading-relaxed max-w-xl"
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          custom={1}
        >
   Great software isn't just built—it's designed to inspire. Our solutions keep your users hooked, scale with your vision, and endure the test of time, ensuring your product stays ahead in a fast-changing digital world.
        </motion.p>

        <motion.div
          variants={heroTextVariants}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          <Link href="/services">
            <button className="bg-[var(--darkblue)] text-[var(--white)] px-8 py-4 rounded-full text-lg font-medium transition-all duration-200 hover:opacity-90">
              Discover More
            </button>
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="w-full max-w-[280px] sm:max-w-[220px] lg:max-w-[300px] lg:ml-10 lg:mt-40"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <Image
          src="/hero-section.png"
          alt="AgentifyLab hero illustration"
          width={300}
          height={300}
          className="h-auto object-contain w-full"
          priority
        />
      </motion.div>
    </section>
  )
}

export default HeroSection
