const achievements = [
  {
    id: "01",
    title: "500+ Happy",
    subtitle: "clients",
  },
  {
    id: "02",
    title: "10+ Design",
    subtitle: "awards",
  },
  {
    id: "03",
    title: "$600 M+",
    subtitle: "funding",
  },
  {
    id: "04",
    title: "x5 Growth of",
    subtitle: "brand",
  },
]

const Achievements = () => {
  return (
    <div
      className="relative bg-cover bg-center bg-no-repeat flex flex-col px-4 pt-16 sm:pt-20 pb-10 sm:pb-14"
      style={{ backgroundImage: "url('/Achievements/achievements-bg.png')" }}
    >
      <div className="absolute inset-0 bg-[var(--Darkblack)]/70 z-0" />

      <div className="relative z-10 lg:ml-20">
        <h2 className="text-[var(--white)] text-3xl sm:text-6xl md:text-8xl lg:text-8xl px-4 sm:px-6 font-bold">
          Our award & <br />
          <span className="text-[var(--white)] lg:ml-40">Achievements</span>
        </h2>
      </div>

      <div className="relative z-10 w-full mt-10 overflow-x-auto">
        <div className="bg-[var(--white)] w-max flex flex-nowrap shadow-lg rounded-md overflow-hidden lg:ml-22">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="min-w-[250px] sm:min-w-[300px] p-6 sm:p-8 border-r last:border-r-0"
            >
              <p className="text-gray-400 text-sm mb-1">{item.id}</p>
              <p className="font-semibold text-xl sm:text-2xl mt-12 sm:mt-20 leading-snug">
                {item.title} <br /> {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Achievements
