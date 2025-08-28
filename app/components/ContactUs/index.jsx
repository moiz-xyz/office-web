"use client"
import Image from "next/image";
import Link from "next/link";

const contactOptions = [
  {
    title: "Business Inquiry",
    email: "career.ncx@gmail.com",
  },
  {
    title: "Career",
    email: "career.ncx@gmail.com",
  },
];

const ContactSection = () => {
  return (
    <section className="px-6 md:px-16 py-20 lg:pl-40 bg-[var(--white)] border-t border-gray-200">
      <div className="flex flex-col md:flex-row justify-between gap-16">
        {/* Left Section */}
        <div className="flex-1 space-y-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold leading-snug">
              Got a project in mind?
              <br />
              Let's talk.
            </h2>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">USA</h3>

            <div className="flex items-center gap-2 text-gray-800">
              <Image
                src="/icons/email-black.png"
                alt="Email"
                width={20}
                height={20}
              />
              <span>career.ncx@gmail.com</span>
            </div>

            <div className="flex items-center gap-2 text-gray-800">
              <Image
                src="/icons/whatsapp-black.png"
                alt="WhatsApp"
                width={20}
                height={20}
              />
              <span>+92 330 3927053</span>
            </div>

            <p className="text-gray-600 text-sm max-w-xs">
              Ground Floor, Front Side, C120 Malir Halt Flyover, Shamsi Society Punjab Town Shah Faisal Colony, Karachi, Pakistan
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 border-t md:border-t-0 md:border-l border-gray-200 pt-10 md:pt-0 md:pl-16">
          <div className="mb-6">
            <Link href="/contact-us">
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-indigo-600 text-[var(--white)] px-5 py-3 rounded-full font-medium hover:bg-indigo-500 transition"
              >
                Book a call
                <Image
                  src="/icons/white-icons.png"
                  alt="Arrow"
                  width={10}
                  height={15}
                />
              </button>
            </Link>
          </div>

          <div className="flex flex-col gap-6 mt-12">
            {contactOptions.map((option, index) => (
              <div key={index}>
                <h4 className="font-semibold mb-1">{option.title}</h4>
                <div className="flex items-center gap-2 text-gray-800">
                  <Image
                    src="/icons/email-black.png"
                    alt="Email"
                    width={20}
                    height={20}
                  />
                  <span>{option.email}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
