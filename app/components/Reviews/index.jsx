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
    const cardWidth = 300 + 10; 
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
    <div className={`${reviewStyle} py-12 relative`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-20">
        <h2 className="text-3xl sm:text-2xl md:text-4xl font-bold mb-2 text-[var(--Darkblack)]">
          Find your best design into us.
        </h2>
        <p className="text-2xl sm:text-xl md:text-3xl text-gray-400 max-w-xl font-bold mb-12">
          We guarantee next success is yours!
        </p>

        <div className="relative group cursor-pointer">
          <button
            onClick={() => scrollByAmount(-310)}
            className="absolute left-0 top-1/2 -translate-y-1/2 
               bg-white shadow-lg rounded-full p-2 z-10 hover:bg-gray-100
               opacity-0 pointer-events-none transition
               group-hover:opacity-100 group-hover:pointer-events-auto cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex flex-nowrap gap-[10px] scroll-smooth overflow-x-auto scrollbar-hide lg:overflow-x-hidden "
          >
            {reviewData.map((item) =>
              item.type === "rating" ? (
                <div
                  key={item.id}
                  className="min-w-[300px] snap-start bg-white p-6 rounded-lg shadow-sm"
                >
                  <p className="text-4xl sm:text-5xl font-bold text-gray-400 py-2">
                    {item.rating}
                  </p>
                  <div className="flex space-x-1 mb-2">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <img
                          key={i}
                          src={item.starsImage}
                          alt={`Star ${i + 1}`}
                          className="w-5 h-5"
                        />
                      ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{item.text}</p>
                </div>
              ) : (
                <div
                  key={item.id}
                  className="min-w-[300px] snap-start bg-white p-6 rounded-lg flex flex-col justify-between shadow-sm"
                >
                  <p className="text-gray-700 text-base sm:text-lg mb-4">
                    {item.text}
                  </p>
                  <div className="flex items-center mt-4">
                    <img
                      src={item.userImg}
                      alt={item.name}
                      className="w-10 h-10 rounded-full mr-3"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--Darkblack)]">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">{item.title}</p>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          <button
            onClick={() => scrollByAmount(310)}
            className="absolute right-0 top-1/2 -translate-y-1/2 
               bg-white shadow-lg rounded-full p-2 z-10 hover:bg-gray-100
               opacity-0 pointer-events-none transition
               group-hover:opacity-100 group-hover:pointer-events-auto cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>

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
