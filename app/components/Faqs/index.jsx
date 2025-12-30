import Image from "next/image";
import Link from "next/link";

const faqs = [
  "What are your focus areas as a UI/UX design agency?",
  "Why is UI/UX design important for your business growth?",
  "My website isn't generating enough leads. How can your design help?",
  "What separates Neoxcraft from other top UI/UX design agencies?",
  "How could you help us redesign our app, website, or enterprise/B2B software?",
  "Do you work with startups only or with B2B/enterprise companies?",
  "Can a redesign boost more traffic and enhance user experience?",
  "How can your UI/UX design agency help my startup?",
  "Do you offer design services in your agency?",
  "What digital design tools and technologies do you use for UI/UX design?",
  "How long does the entire design process take?",
  "How much do you charge for design services?",
];

const FaqSection = () => {
  return (
    <section
      className="
        flex flex-col lg:flex-row justify-between gap-[clamp(20px,3vw,40px)]
       px-[clamp(12px,4vw,160px)] py-[clamp(40px,6vw,100px)]
        bg-[var(--white)] w-full relative
      "
    >
      {/* FAQ List */}
      <div className="flex-1 lg:ml-[clamp(0px,3vw,30px)]">
        <h2
          className="
            text-[clamp(22px,2.5vw,40px)]
            mb-[clamp(30px,4vw,80px)]
            font-cabin font-semibold
            leading-snug
          "
        >
          Frequently asked <br /> questions
        </h2>

        <ul className="space-y-[clamp(12px,1.5vw,20px)]">
          {faqs.map((faq, index) => (
            <li
              key={index}
              className="
                flex justify-between items-center
                font-cabin border-b border-gray-200
                pb-[clamp(6px,1vw,10px)]
                cursor-pointer transition-colors
              "
            >
              <span className="text-[clamp(12px,1.2vw,18px)]">{faq}</span>
              <Image
                src="/Icons/black-icon.png"
                alt="arrow"
                width={10}
                height={10}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* Right-side Box */}
      <div
        className="
          sm:w-[clamp(260px,25vw,320px)]
          h-[clamp(280px,40vw,320px)]
          lg:mt-[clamp(20px,6vw,160px)]
          bg-[var(--Darkblack)] text-[var(--white)]
          p-[clamp(16px,2vw,24px)] rounded-md
          flex flex-col justify-between
          shrink-0 sticky top-0
        "
      >
        <div className="flex flex-col items-start text-start gap-[clamp(10px,1.5vw,16px)]">
          <Image
            src="/Profile/Profile.png"
            alt="Profile"
            width={60}
            height={60}
            className="rounded-full"
          />
          <p className="text-[clamp(12px,1.1vw,16px)] leading-relaxed font-cabin">
            Wondering how we can help your business? Check our FAQs or ask us
            directly!
          </p>

          <Link href="/contactus" className="mt-[clamp(20px,2vw,40px)] ">
            <button
              className="
                bg-[var(--brand-yellow)] text-[var(--Darkblack)]
                font-semibold px-[0.7rem] py-[0.5rem]
                rounded-full transition flex gap-4
                  sm:justify-start
              "
            >
              Ask Questions{" "}
              <Image
                src="/Icons/whatsapp.png"
                alt="WhatsApp Icon"
                width={20}
                height={20}
              />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
