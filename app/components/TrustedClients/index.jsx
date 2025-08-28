import Image from "next/image";
import TrustedClientsMobileSection from "./mobile-view";

const logos = [
  "/Trusted/hopstack.png",
  "/Trusted/gofigr.png",
  "/Trusted/terra.png",
  "/Trusted/aureon.png",
  "/Trusted/sliceinn.png",
  "/Trusted/mahojin.png",
  "/Trusted/actiondigitalhub.png",
  "/Trusted/hutly.png",
  "/Trusted/shopbox.png",
  "/Trusted/monnai.png",
  "/Trusted/appstrail.png",
  "/Trusted/project serotonin.png",
  "/Trusted/bondable.png",
  "/Trusted/asiadealhub.png",
  "/Trusted/aureon.png",
  "/Trusted/sorise.png",
  "/Trusted/vroommedia.png",
  "/Trusted/Link.png",
];

const TrustedClients = () => {
  return (
    <div className="pt-10 bg-[var(--white)] font-cabin">
      <div className="hidden md:block">
        <h2 className="text-center  text-xl text-[var(--black)] font-bold mb-10">
          Trusted by 20+ Startups and Enterprises for UX Design and Webflow
          Development
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-6 gap-2 md:gap-0  mx-4 md:mx-20 lg:mx-30 overflow-hidden">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="border border-gray-200 flex items-center justify-center aspect-[7/2] bg-[var(--white)]"
            >
              <Image
              alt="trusted images"
                src={logo}
                width={80} // smaller width
                height={40} // smaller height
                className="object-contain md:w-[70px] md:h-[35px] lg:w-[100px] lg:h-[50px]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="block md:hidden">
        <TrustedClientsMobileSection />
      </div>
    </div>
  );
};

export default TrustedClients;
