import Image from "next/image";

const ContactHaveProject = () => {
  return (
    <section className="py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start lg:ml-25">
        <div className="text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 ">
            Have a Project?
          </h2>
          <p className="text-2xl sm:text-3xl text-gray-500 mb-6 font-bold">
            Let's talk!
          </p>

          <ul className="space-y-3 text-gray-700 text-sm mb-10">
            {[
              "NDA? Absolutely. Let's talk.",
              "We'll respond in 24 hours. Fast & focused.",
              "Work with senior UX experts, not juniors.",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Image
                  src="/icons/tick-icon.png"
                  alt="Check"
                  width={16}
                  height={16}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center bg-white p-4 rounded-lg shadow-sm w-full sm:max-w-xs">
            <Image
              src="/Icons/contact-profile.jpg"
              alt="Person"
              width={48}
              height={48}
              className="rounded-full"
            />
            <div className="ml-4">
              <p className="font-semibold text-sm">Lorem Ipsum</p>
              <p className="text-xs text-gray-500">Founder & CEO</p>
            </div>
            <button className="ml-auto bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-2">
              <Image
                src="/Icons/calender-icon.png"
                alt="Calendar"
                width={16}
                height={16}
              />
            </button>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 md:p-8 border border-gray-200 shadow-sm w-full rounded-md">
          <form className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
              <input
                type="text"
                placeholder="Full name"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
              <input
                type="text"
                placeholder="Project budget"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
              <input
                type="text"
                placeholder="How did you hear about us?"
                className="w-full border border-gray-300 px-4 py-2 text-sm rounded"
              />
            </div>

            <textarea
              placeholder="Tell us about your product and goals."
              rows={4}
              className="w-full border border-gray-300 px-4 py-2 text-sm rounded resize-none"
            />

            {/* Services Options */}
            <div>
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
            </div>

            {/* Submit Button + Email */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 gap-4">
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-full text-sm font-medium"
              >
                Send message
              </button>

              <div className="flex flex-col sm:text-right">
                <span className="text-sm text-gray-600">Prefer email?</span>
                <a
                  href="mailto:career.ncx@gmail.com"
                  className="text-sm font-semibold text-gray-800 hover:underline"
                >
                  career.ncx@gmail.com
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactHaveProject;
