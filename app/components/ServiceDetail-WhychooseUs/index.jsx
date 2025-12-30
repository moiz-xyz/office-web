import Image from "next/image";

const services = [
  "Fast design that grows with your product",
  "Easy-to-use experiences for real users",
  "More signups, upgrades, and use",
  "We think beyond UI, we solve problems",
  "Everything is handed off, ready to build",
  "We're a partner, not a vendor",
];

const WhyChooseUS = () => {
  return (
    <section className="px-4 md:px-12 lg:px-40 py-10 bg-[var(--white)]">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
        {/* Image Side */}
        <div className="w-full lg:w-1/2 lg:pr-8 flex justify-center">
          <div className="w-full sm:w-[80%] h-[300px] sm:h-[400px] lg:h-[500px] relative">
            <Image
              src="/OfferdServices/uiux.jpg"
              fill
              className="object-cover rounded-lg shadow-lg"
              alt="UI UX Design Image"
              priority
            />
          </div>
        </div>

        {/* Text Side */}
        <div className="w-full lg:w-1/2 lg:pl-8">
          <h2 className="text-3xl md:text-4xl mb-5 font-bold text-[var(--black)]">
            Why choose NexaCore{""}
            <span className="text-[var(--darkblue)]">X</span> <br />
            for your SaaS design
          </h2>
          <p className="text-gray-600 mb-8 max-w-lg font-semibold">
            Because simple, thoughtful design can make your product work better,
            faster, and feel easier, right from the start. We ensure that your
            product design makes it better and smoother for the entire user.
            Enhancing the usability of your product is a hallmark of our
            expertise.
          </p>

          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex justify-between items-center pb-2 group cursor-pointer"
              >
                <div className="text-gray-800 font-semibold">
                  <span className="mr-3 text-gray-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {service}
                </div>
                <Image
                  src="/Icons/black-icon.png"
                  width={10}
                  height={10}
                  alt="arrow icon"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUS;
