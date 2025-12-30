import Image from "next/image";
import Link from "next/link";

const teamImages = [
  { src: "/Teams/Headdesign.jpg", caption: "Team celebrating for head of design, 2022" },
  { src: "/Teams/working-outdoors.jpg", caption: "Working outdoors, 2023" },
  { src: "/Teams/work-meeting.jpg", caption: "Meeting at work, 2024" },
  { src: "/Teams/collaboration.jpg", caption: "Motion & SaaS designer collaborating, 2024" },
  { src: "/Teams/devolopers.jpg", caption: "Behind the team's, our developers, 2024" },
  { src: "/Teams/Designteam.jpg", caption: "Design Team discussion meeting, taken in 2024" },
];

const MeetOurTeam = () => {
  return (
    <div className="bg-[var(--white)] text-[var(--Darkblack)]">
      <div className="max-w-screen-xl mx-auto w-full px-[clamp(12px,4vw,160px)] py-[clamp(40px,6vw,100px) font-cabin">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-0 py-[clamp(40px,5vw,80px)]">
          <div className="text-start md:text-left lg:ml-[clamp(0px,4vw,30px)]">
            <h2 className="text-[clamp(20px,2vw,32px)] sm:text-[clamp(22px,2.5vw,40px)] md:text-[clamp(28px,3vw,48px)] font-bold text-[var(--black)] leading-snug">
              From - USA, your vision meets
            </h2>
            <h2 className="text-[clamp(20px,2.5vw,36px)] sm:text-[clamp(22px,3vw,44px)] md:text-[clamp(28px,3.5vw,48px)] font-bold text-[#1B1B1B] leading-snug">
              our creative team's innovation!
            </h2>
          </div>

          <div>
            <Link href="/services">
              <button className="flex items-center gap-x-2 bg-[var(--darkblue)] cursor-pointer text-[var(--white)] text-[clamp(12px,1vw,16px)] px-[clamp(16px,2vw,24px)] py-[clamp(8px,1vw,12px)] rounded-full transition hover:opacity-90 lg:mt-[clamp(10px,2vw,28px)]">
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
        <div className="overflow-x-auto scrollbar-hide w-full">
          <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-6 gap-[clamp(4px,1vw,12px)]  min-w-max sm:min-w-0">
            {teamImages.map((item, index) => (
              <div
                key={index}
                className={`overflow-hidden bg-[var(--white)] ${
                  index > 2 ? "hidden sm:block" : ""
                }`}
              >
                <img
                  src={item.src}
                  alt={`Team ${index + 1}`}
                  className="min-w-[100%] h-[clamp(140px,18vw,250px)] object-cover"
                />
                <div className="p-[clamp(10px,1.5vw,16px)] text-[clamp(12px,1.2vw,18px)] text-gray-600">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetOurTeam;
