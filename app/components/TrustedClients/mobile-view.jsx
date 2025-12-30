import Image from 'next/image';
const TrustedClientsMobileSection = () => {
  return (
    <section className="w-full px-4 py-8 text-center md:hidden">
      <h3 className="text-base font-bold text-[var(--black)] mb-6">
        Trusted by 500+ global companies
      </h3>

      <div className="flex justify-center items-center gap-6 flex-wrap">
        <Image src="/Trusted/neocoin.png" alt="din" width={50} height={50} />
        <Image src="/Trusted/mimo.png" alt="MIMO" width={50} height={50} />
        <Image src="/Trusted/offwhite.png" alt="off-white" width={50} height={50}/>
        <Image src="/Trusted/HouseMade.png" alt="HouseMade" width={50} height={50}/>
      </div>
    </section>
  );
};

export default TrustedClientsMobileSection;
