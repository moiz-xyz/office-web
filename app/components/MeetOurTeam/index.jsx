import Image from "next/image";
import Link from "next/link";

const teamImages = [
  {
    src: "/Teams/Headdesign.jpg",
    caption: "Team celebrating for head of design, 2022",
  },
  {
    src: "/Teams/working-outdoors.jpg",
    caption: "Working outdoors, 2023",
  },
  {
    src: "/Teams/work-meeting.jpg",
    caption: "Meeting at work, 2024",
  },
  {
    src: "/Teams/collaboration.jpg",
    caption: "Motion & SaaS designer collaborating, 2024",
  },
  {
    src: "/Teams/devolopers.jpg",
    caption: "Behind the team's, our developers, 2024",
  },
  {
    src: "/Teams/Designteam.jpg",
    caption: "Design Team discussion meeting, taken in 2024",
  },
];

const MeetOurTeam = () => {
  return (
    <div className="bg-[var(--white)] py-16 text-[var(--Darkblack)]">
      <div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-6 font-cabin">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-0 py-10 md:py-14">
          <div className="text-start md:text-left lg:ml-30">
            <h2 className="text-2xl sm:text-2xl md:text-4xl font-bold text-[var(--black)]">
              From - USA, your vision meets
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-400">
              our creative team's innovation!
            </h2>
          </div>

          <div className="">
            <Link href="/services">
              <button className="flex items-center gap-x-2 bg-[var(--darkblue)] cursor-pointer text-[var(--white)] text-sm sm:text-base px-6 py-2 sm:py-3 rounded-full transition hover:opacity-90 lg:mt-7">
                Start your project
                <Image
                  src="/Icons/white-icons.png"
                  alt="arrow icon"
                  width={10}
                  height={10}
                />
              </button>
            </Link>
          </div>
        </div>

        {/* Team Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-2 px-4">
          {teamImages.map((item, index) => (
            <div key={index} className="overflow-hidden bg-[var(--white)]">
              <img
                src={item.src}
                alt={`Team ${index + 1}`}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 text-sm text-gray-600">{item.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MeetOurTeam;
