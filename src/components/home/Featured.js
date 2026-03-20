"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  {
    id: 1,
    backImage: "/assets/images/laptop2.png",
    frontImage: "/assets/images/laptop2.png",
    backTitle: "Create multiple artboard by using figma prototyping",
    backWatched: "3,532 students watched",
    frontReviews: "5.0 (392 reviews)",
    frontTitle:
      "Convert your web layout theming easily with sketch zeplin extension",
    frontWatched: "1,037 students watched",
  },
  {
    id: 2,
    backImage: "/assets/images/laptop3.png",
    frontImage: "/assets/images/laptop3.png",
    backTitle:
      "How to work with prototype design with adobe xd featuring tools",
    backWatched: "2,533 students watched",
    frontReviews: "4.8 (254 reviews)",
    frontTitle:
      "Create multiple artboard by using figma prototyping tools development",
    frontWatched: "3,532 students watched",
  },
  {
    id: 3,
    backImage: "/assets/images/laptop3.png",
    frontImage: "/assets/images/laptop3.png",
    backTitle: "Professional design workflow for modern interface systems",
    backWatched: "2,120 students watched",
    frontReviews: "4.9 (310 reviews)",
    frontTitle: "Learn clean UI layout process with practical design extension",
    frontWatched: "1,280 students watched",
  },
];

const Cta = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[currentIndex];

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[480px_460px] justify-between items-center gap-14">
          {/* LEFT SIDE */}
          <div className="relative h-[320px] md:h-[360px]">
            {/* dotted world/map background */}
            <div className="absolute left-[-70px] top-[35px] w-[520px] h-[250px] z-0 opacity-35 pointer-events-none">
              <Image
                src="/assets/images/Vector.png"
                alt="vector bg"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* back small card */}
            <div className="absolute left-[40px] top-[70px] w-[160px] bg-white rounded-[8px] shadow-[0_12px_30px_rgba(15,33,55,0.06)] overflow-hidden z-10 transition-all duration-500">
              <div className="relative w-full h-[120px]">
                <Image
                  src={currentSlide.backImage}
                  alt="tutorial"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <h4 className="text-[#0F2137] text-[14px] font-medium leading-[1.6]">
                  {currentSlide.backTitle}
                </h4>

                <div className="flex items-center gap-2 mt-3 text-[#7E8896] text-[11px]">
                  <span>◉</span>
                  <span>{currentSlide.backWatched}</span>
                </div>
              </div>
            </div>

            {/* front main card */}
            <div className="absolute left-[95px] top-[38px] w-[290px] md:w-[320px] bg-white rounded-[10px] shadow-[0_16px_40px_rgba(15,33,55,0.08)] overflow-hidden z-20 transition-all duration-500">
              <div className="relative w-full h-[170px] md:h-[190px]">
                <Image
                  src={currentSlide.frontImage}
                  alt="tutorial"
                  fill
                  className="object-cover"
                />
              </div>

              {/* badge */}
              <div className="absolute right-[-10px] top-[128px] md:top-[140px]">
                <span className="bg-[#3ED1A1] text-white text-[12px] font-medium px-4 py-2 rounded-[4px] shadow-sm">
                  ⦿ Free tutorial
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-[12px] text-[#7E8896] mb-3">
                  <span className="text-[#FFBE3D] tracking-[1px]">★★★★★</span>
                  <span>{currentSlide.frontReviews}</span>
                </div>

                <h3 className="text-[#0F2137] text-[22px] font-semibold leading-[1.45] mb-4">
                  {currentSlide.frontTitle}
                </h3>

                <div className="flex items-center gap-2 text-[#7E8896] text-[12px]">
                  <span>◉</span>
                  <span>{currentSlide.frontWatched}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="max-w-[460px]">
            <p className="text-[#F2A43A] text-[11px] font-semibold uppercase tracking-[2.4px] mb-3">
              Free Tutorial
            </p>

            <h2 className="text-[#0F2137] text-[34px] md:text-[52px] leading-[1.18] tracking-[-1px] mb-6">
              More than thousand
              <br />
              of free tutorial upload
              <br />
              every weeks
            </h2>

            <div className="text-[#6F7A8A] text-[15px] leading-[2.2] mb-8">
              <p>Get your tests delivered at let home collect sample</p>
              <p>from the victory of the managments that supplies</p>
              <p>best design system guidelines ever. Get your tests</p>
              <p>delivered at let home collect sample.</p>
            </div>

            <button className="bg-[#FFF0E8] text-[#F2A43A] text-[13px] font-medium px-6 py-3 rounded-[4px] hover:opacity-90 transition">
              Explore details
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
