"use client";
import Image from "next/image";
import Link from "next/link";

const contactOptions = [
  {
    title: "Business Inquiry",
    email: "info.ncx@gmail.com",
    label: "email",
  },
  {
    title: "Career",
    email: "hello.ncx@gmail.com",
    label: "join us",
  },
];

const ContactSection = () => {
  return (
    <section
      className="
        w-full bg-[var(--white)] border-t border-gray-200
       px-5 py-5
      "
    >
      <div
        className="
          flex flex-col md:flex-row justify-between items-start
          gap-[clamp(20px,4vw,80px)] max-w-[1440px] mx-auto
        "
      >
        {/* ---------- LEFT SECTION ---------- */}
        <div className="flex-1 space-y-[clamp(20px,3vw,40px)]">
          <h2
            className="
              text-[clamp(24px,3vw,48px)]
              font-bold leading-tight text-[var(--Darkblack)]
            "
          >
            Got a project in mind?
            <br />
            Let&apos;s talk.
          </h2>

          <div className="space-y-[clamp(8px,1vw,16px)]">
            <h3 className="text-[clamp(16px,1.3vw,20px)] font-semibold">USA</h3>

            <div className="flex items-center gap-2 text-gray-800 text-[clamp(12px,1vw,16px)]">
              <Image
                src="/icons/email-black.png"
                alt="Email"
                width={18}
                height={18}
              />
              <span>info@nexacorex.com</span>
            </div>

            <div className="flex items-center gap-2 text-gray-800 text-[clamp(12px,1vw,16px)]">
              <Image
                src="/icons/whatsapp-black.png"
                alt="WhatsApp"
                width={18}
                height={18}
              />
              <span>+92 330 3927053</span>
            </div>

            <p
              className="
                text-gray-600 text-[clamp(12px,1vw,16px)]
                leading-relaxed max-w-[clamp(260px,30vw,360px)]
              "
            >
              Ground Floor, Front Side, C120 Malir Halt Flyover, Shamsi Society,
              Punjab Town, Shah Faisal Colony, Karachi, Pakistan
            </p>
          </div>
        </div>

        {/* ---------- RIGHT SECTION ---------- */}
        <div
          className="
            flex-1 border-t md:border-t-0 md:border-l border-gray-200
            pt-[clamp(20px,3vw,40px)] md:pt-0 md:pl-[clamp(20px,3vw,60px)]
            flex justify-end
          "
        >
          <div
            className="
              w-full md:w-[clamp(60%,70%,80%)]
              text-left flex flex-col justify-between h-full
            "
          >
            {/* Book a Call Button */}
            <div className="mb-[clamp(16px,2vw,32px)]">
              <Link href="/contact-us">
                <button
                  type="button"
                  className="
                    inline-flex items-center gap-2 bg-indigo-600
                    text-[var(--white)] text-[clamp(12px,1vw,16px)]
                    px-[clamp(16px,2vw,28px)] py-[clamp(8px,1vw,14px)]
                    rounded-full font-medium hover:bg-indigo-500 transition
                  "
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

            {/* Contact Options */}
            <div className="flex flex-col gap-[clamp(20px,2vw,36px)] mt-[clamp(30px,3vw,60px)] leading-3">
              {contactOptions.map((option, index) => (
                <div key={index}>
                  <h4 className="font-semibold text-[clamp(14px,1.2vw,18px)] mb-1">
                    {option.title}
                  </h4>
                  <p className="font-cabin font-medium text-[clamp(14px,1.4vw,20px)] text-[#7E7E81] mb-1">
                    {option.label}
                  </p>
                  <div className="flex items-center gap-2 text-gray-800 text-[clamp(12px,1vw,16px)]">
                    <Image
                      src="/icons/email-black.png"
                      alt="Email"
                      width={18}
                      height={18}
                    />
                    <span>{option.email}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

