import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <div className="relative">
      <div className="absolute top-0 left-0 w-full h-110 bg-[var(--white)] z-0" />
      <div className="absolute bottom-0 left-0 w-full h-[100vh] z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 md:px-12 py-16 flex flex-col items-start text-start">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-gray-900  mb-10">
          We create design for businesses with our <br />
          elevated digital experiences
        </h1>

        {/* Image */}
        <div className="w-full mb-10">
          <Image
            src="/About/team-image.png" 
            alt="Team collaboration"
            width={960}
            height={540}
            className="w-full max-w-4xl mx-auto rounded-lg shadow-lg border border-blue-200"
          />
        </div>

        {/* Paragraphs */}
        <div className="space-y-15 max-w-xl text-2xl text-gray-800 font-bold">
          <p>
            Our secret sauce ensures scalability and attracts talented, creative people who aspire
            to achieve incredible things together—while having some fun along the way.
          </p>
          <p>
            We're a global multi-specialty design experts of strategists, designers, and engineers
            building unicorn brands and creating people-friendly experiences.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
