const achievements = [
  { id: "01", title: "500+ Happy", subtitle: "clients" },
  { id: "02", title: "10+ Design", subtitle: "awards" },
  { id: "03", title: "$600 M+", subtitle: "funding" },
  { id: "04", title: "x5 Growth of", subtitle: "brand" },
];

const Achievements = () => {
  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat flex flex-col justify-center items-center md:items-start min-h-screen px-6 sm:px-6 md:px-10 lg:px-20 overflow-hidden"
      style={{ backgroundImage: "url('/Achievements/achievements-bg.png')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[var(--Darkblack)]/70 z-0" />

      {/* Content Wrapper */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto">
        {/* Heading */}
        <div className=" md:text-left mt-0 md:mt-0 ">
          <h2
            className="
              font-[Cabin] font-bold text-white 
              text-[clamp(3.4rem,8vw,10rem)]
               sm screens ke liye larger text */
              leading-[1.1] capitalize max-w-full break-words
            "
          >
            Our award & <br />
            <span className="text-[var(--white)]  text-[clamp(3.4rem,8vw,11rem)] text- block w-full lg:ml-32  ">
              Achievements
            </span>
          </h2>
        </div>

        {/* Boxes Section */}
        <div className="overflow-x-auto w-full mt-10">
          <div
            className="
              bg-[var(--white)] 
              flex flex-nowrap md:flex-wrap justify-center 
              shadow-lg rounded-md overflow-hidden
              mx-auto w-full md:w-auto
            "
          >
            {achievements.map((item, index) => (
              <div
                key={index}
                className="
                  flex-shrink-0
                  w-[40vw] sm:w-full md:w-[220px] lg:w-[250px]  /* sm screen full width */
                  p-6 sm:p-8
                  border-r border-[#E8E7E7]
                  last:border-none
                  text-center
                "
              >
                <p className="text-gray-400 text-sm mb-1">{item.id}</p>
                <p className="font-semibold text-[clamp(1.6px,4vw,1.9rem)] sm:text-[clamp(20px,5vw,36px)] md:text-2xl mt-8 sm:mt-12 leading-snug">
                  {item.title} <br /> {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;


