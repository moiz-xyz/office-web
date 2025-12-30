"use client"
import { submitForm } from "@/services/contact-us"
import Image from "next/image"
import { useActionState, useEffect } from "react"

const HaveProject = () => {
  const [state, formAction, isPending] = useActionState(submitForm, null)

  return (
    <section className="py-20 px-4 md:px-16 w-full min-h-screen bg-[var(--gray-bg,#f9fafb)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2  items-start opacity-100">
        {/* Left Content */}
        <div className="relative -top-[90px] sm:top-0 flex flex-col justify-between">
          <h1 className="font-cabin font-bold text-[clamp(2rem,3vw,3.2rem)] relative  sm:top-0 leading-[76px] text-[#1B1B1B]">
            Have a Project?{" "}
            <p className="text-[#7E7E81] text-[clamp(2rem,3vw,3.2rem)]">
              Let’s talk!
            </p>
          </h1>

          <ul className="space-y-3 text-gray-700 text-[clamp(1rem,3vw,0.95rem)] mb-10 mt-10">
            {[
              "NDA? Absolutely. Let's talk.",
              "We'll respond in 24 hours. Fast & focused.",
              "Work with senior UX experts, not juniors.",
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <Image
                  src="/Icons/tick-icon.png"
                  alt="Check"
                  width={16}
                  height={16}
                />
                {item}
              </li>
            ))}
          </ul>

          {/* <div className="flex items-center bg-white p-4 rounded-lg shadow-sm max-w-xs">
            <Image src="/Icons/contact-profile.jpg" alt="Person" width={48} height={48} className="rounded-full" />
            <div className="ml-4">
              <p className="font-semibold text-sm">Lorem Ipsum</p>
              <p className="text-xs text-gray-500">Founder & CEO</p>
            </div>
            <button className="ml-auto bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-2">
              <Image src="/Icons/calender-icon.png" alt="Calendar" width={16} height={16} />
            </button>
          </div> */}
        </div>

        {/* Form */}
        <div className="relative z-10 -mt-12 sm:mt-0 bg-white p-6 md:p-8 border border-gray-200 shadow-sm rounded-md w-full md:max-w-[400px]">
          <form className="space-y-5" action={formAction}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
              <input
                type="text"
                placeholder="Full name"
                name="fullname"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
              <input
                type="text"
                placeholder="Project budget"
                name="projectBudget"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
              <input
                type="text"
                placeholder="How did you hear about us?"
                name="referral"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
            </div>

            <textarea
              placeholder="Tell us about your product and goals."
              rows={4}
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded resize-none"
              name="projectDescription"
            />

            {/* <div>
              <p className="text-sm font-bold text-gray-700 mb-2">How can we help you?</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "UI/UX Design",
                  "SaaS Design",
                  "Branding",
                  "SEO",
                  "Mobile app",
                  "Development",
                  "API Development",
                  "Web Design",
                ].map((label, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-sm border border-gray-300 rounded cursor-pointer hover:bg-indigo-100 transition"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div> */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-4 gap-4">
              <button
                disabled={isPending}
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-full text-sm font-medium"
              >
                Send message
              </button>

              <div className="flex flex-col">
                <span className="text-sm text-gray-600">Prefer email?</span>
                <a
                  href="mailto:career.ncx@gmail.com"
                  className="text-sm font-semibold text-gray-800 hover:underline"
                >
                  info@nexacorex.com
                </a>
                <a
                  href="mailto:career.ncx@gmail.com"
                  className="text-sm font-semibold text-gray-800 hover:underline"
                >
                  hello@nexacorex.com
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default HaveProject
