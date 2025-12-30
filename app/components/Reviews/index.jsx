"use client";
import { usePathname } from "next/navigation";
import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reviewData = [
  {
    id: 1,
    type: "rating",
    starsImage: "/Reviews/stars.png",
    rating: "4.9",
    text: "200+ happy clients",
  },
  {
    id: 2,
    type: "review",
    text: "NeaxcoreX turned our vision into reality—fast and professional!",
    userImg: "/Reviews/profile-1.png",
    name: "Sarah Lee",
    title: "CEO @ BrightStudio",
  },
  {
    id: 3,
    type: "review",
    text: "Amazing team! The designs are sleek and user-friendly.",
    userImg: "/Reviews/profile3.png",
    name: "Michael Chen",
    title: "Founder @ TechWave",
  },
  {
    id: 4,
    type: "review",
    text: "Delivered on time and exceeded our expectations. Highly recommend!",
    userImg: "/Reviews/profile2.png",
    name: "Priya Singh",
    title: "Product Manager @ Creatify",
  },
  {
    id: 5,
    type: "review",
    text: "Professional, creative, and reliable. Our go-to design team now.",
    userImg: "/Reviews/profile2.png",
    name: "David Roberts",
    title: "CTO @ InnovateX",
  },
  {
    id: 6,
    type: "review",
    text: "Great communication and fast delivery. Loved working with them!",
    userImg: "/Reviews/profile2.png",
    name: "Aisha Khan",
    title: "Founder @ StudioHive",
  },
  {
    id: 7,
    type: "review",
    text: "The team really understands our needs and delivers perfect results.",
    userImg: "/Reviews/profile2.png",
    name: "Liam Turner",
    title: "CEO @ PixelEdge",
  },
];

const Reviews = () => {
  const pathname = usePathname();
  const isAboutUsPage = pathname === "/about-us";
  const reviewStyle = isAboutUsPage ? "bg-[var(--white)]" : "";

  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const cardWidth = scrollRef.current.children[0]?.offsetWidth || 310;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(index);
  };

  const scrollByAmount = (amount) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`${reviewStyle} px-[clamp(12px,4vw,160px)] py-[clamp(40px,6vw,100px)] relative mt-[clamp(40px,6vw,100px)]`}>
      <div className="max-w-[1400px] mx-auto">
        {/* Headings */}
        <h2
          className="font-bold text-[var(--Darkblack)] mb-2"
          style={{ fontSize: "clamp(1.75rem, 2.5vw, 2.5rem)" }}
        >
          Find your best design into us.
        </h2>
        <p
          className="font-bold mb-[clamp(2rem,3vw,3rem)] text-[var(--Darkblack)]"
          style={{ fontSize: "clamp(1.25rem, 2vw, 2rem)" }}
        >
          We guarantee next success is yours!
        </p>

        {/* Scroll Section */}
        <div className="relative group cursor-pointer">
          {/* Left button */}
          <button
            onClick={() => scrollByAmount(-320)}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-2 z-10 hover:bg-gray-100
               opacity-0 pointer-events-none transition
               group-hover:opacity-100 group-hover:pointer-events-auto"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Scrollable Row */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex flex-nowrap scroll-smooth overflow-x-auto scrollbar-hide space-x-[clamp(1rem,2vw,1.5rem)]"
          >
            {reviewData.map((item) => (
              <div
                key={item.id}
                className="snap-start bg-white rounded-lg shadow-sm text-center flex flex-col justify-between"
                style={{
                  flex: "0 0 auto",
                  width: "clamp(260px, 20vw, 340px)",
                  height: "clamp(220px, 30vw, 260px)",
                  padding: "clamp(1rem, 2vw, 1.5rem)",
                }}
              >
                {item.type === "rating" ? (
                  <>
                    <p
                      className="font-bold text-gray-400 py-2"
                      style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                    >
                      {item.rating}
                    </p>
                    <div className="flex justify-center  space-x-1 mb-2">
                      {Array(5)
                        .fill(0)
                        .map((_, i) => (
                          <img
                            key={i}
                            src={item.starsImage}
                            alt={`Star ${i + 1}`}
                            className="w-[clamp(12px,1.5vw,18px)] h-auto"
                          />
                        ))}
                    </div>
                    <p className="text-gray-500 text-[clamp(0.8rem,1vw,1rem)] mt-1">
                      {item.text}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-gray-700 mb-4" style={{ fontSize: "clamp(0.9rem,1.2vw,1rem)" }}>
                      {item.text}
                    </p>
                    <div className="flex flex-col items-center mt-4">
                      <img
                        src={item.userImg}
                        alt={item.name}
                        className="rounded-full mb-2"
                        style={{
                          width: "clamp(32px, 4vw, 40px)",
                          height: "clamp(32px, 4vw, 40px)",
                        }}
                      />
                      <p className="font-semibold text-[clamp(0.8rem,1vw,1rem)] text-[var(--Darkblack)]">
                        {item.name}
                      </p>
                      <p className="text-gray-500 text-[clamp(0.7rem,0.9vw,0.8rem)]">
                        {item.title}
                      </p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Right button */}
          <button
            onClick={() => scrollByAmount(320)}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-2 z-10 hover:bg-gray-100
               opacity-0 pointer-events-none transition
               group-hover:opacity-100 group-hover:pointer-events-auto"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center space-x-2 mt-4">
          {reviewData.map((_, index) => (
            <span
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex ? "bg-[var(--Darkblack)]" : "bg-gray-300"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
