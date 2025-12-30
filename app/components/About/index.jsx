"use client";

import React from "react";
import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6 flex items-start justify-center">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header / Hero */}
        <header className="px-8 py-12 md:py-16 md:px-16">
          <div className="max-w-4xl mx-auto text-justify">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center">About NexaCoreX</h1>
            <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
              NexaCoreX is a Pakistan-based global digital solutions agency, serving founders, startups, and
              established organizations across the USA, UK, Middle East, and Europe. We specialize in delivering
              high-impact software, web systems, and comprehensive digital strategy that supports product growth and
              business performance at scale.
            </p>
            <p className="mt-3 text-gray-600 text-base md:text-lg leading-relaxed">
              We believe digital transformation should be intentional, commercially relevant, and built with capacity
              to expand. Our work is driven by speed, precision, and innovation — ensuring every solution performs in
              real business environments.
            </p>   
          </div>
        </header>

   
      

        {/* Mission & Vision Boxes */}
        <section id="mission" className="px-6 md:px-16 pb-16">
          <div className="max-w-5xl ">
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center">Mission & Vision</h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Mission Box */}
              <article className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex-none w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">M</div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Our Mission</h4>
                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                      To design and deliver innovative digital solutions that engage users, scale with business growth,
                      and stand the test of time. We aim to empower brands and enterprises worldwide by combining
                      strategic insight, creative design, and cutting-edge technology to build software and digital
                      experiences that drive measurable success.
                    </p>
                  </div>
                </div>
              </article>

              {/* Vision Box */}
              <article className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex-none w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold">V</div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Our Vision</h4>
                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                      To be a global leader in digital innovation, recognized for transforming ideas into impactful
                      digital realities and setting new benchmarks in software excellence, creative strategy, and client
                      satisfaction.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}

