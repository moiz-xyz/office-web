import Image from 'next/image';
import TrustedClientsMobileSection from '../TrustedClients/mobile-view';

const companyLogos = [
  { src: '/Trusted/krispy.png' },
  { src: '/Trusted/neocoin.png' },
  { src: '/Trusted/mimo.png' },
  { src: '/Trusted/offwhite.png' },
  { src: '/Trusted/housemade.png' },
  { src: '/Trusted/combinator.png' },
  { src: '/Trusted/door2day.png' },
];

const TrustedCompanies = () => {
  return (
    <section className="w-full px-4 py-10 text-center bg-[var(--white)]">
      {/* Desktop / Tablet View */}
      <div className="hidden sm:block">
        <h3 className="text-lg sm:text-xl font-bold text-[var(--black)] mb-6">
          Trusted by 500+ global companies
        </h3>

        <div className="flex justify-center items-center lg:gap-15 md:gap-10 sm:gap-7 flex-wrap">
          {companyLogos.map((logo, index) => (
            <Image
              key={index}
              src={logo.src}
              width={100}
              height={100}
              alt="img"
              className="object-contain"
            />
          ))}
        </div>
      </div>

      <div className="block sm:hidden">
        <TrustedClientsMobileSection />
      </div>
    </section>
  );
};

export default TrustedCompanies;
