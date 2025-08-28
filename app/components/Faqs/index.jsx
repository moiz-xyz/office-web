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
    <section className="flex flex-col lg:flex-row justify-between gap-10 px-4 sm:px-6 md:px-12 lg:px-10 py-10 bg-[var(--white)]">
      {/* FAQ List */}
      <div className="flex-1 lg:ml-30">
        <h2 className="text-2xl sm:text-3xl md:text-4xl mb-20 font-semibold ">
          Frequently asked 
          <br />
           questions
        </h2>
 <ul className="space-y-5" >
  {faqs.map((faq, index) => (
    <li
      key={index}
      className="flex justify-between items-center border-b border-gray-200 pb-3 cursor-pointer transition-colors"
    >
      <span className="text-sm sm:text-base">{faq}</span>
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

<div className="w-full sm:w-[280px] h-80 lg:mt-40 bg-[var(--Darkblack)] text-[var(--white)] p-6 rounded-md">
  <div className="flex flex-col items-start text-start gap-4">
    <Image
      src="/Profile/Profile.png"
      alt="Profile"
      width={60}
      height={60}
      className="rounded-full"
    />
    <p className="text-sm leading-relaxed">
      Wondering how we can help your business? Check our FAQs or ask us directly!.
    </p>
    <Link href = "/contactus">
    <button className="bg-[var(--brand-yellow)] text-[var(--Darkblack)] font-semibold py-2 px-5 rounded-full transition flex items-center gap-2">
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
