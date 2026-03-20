import React from "react";
import Image from "next/image";

const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-30">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10 xl:px-16 pt-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[8px]">
            <Image
              src="/assets/images/Combined shape 16724.png"
              alt="logo"
              width={30}
              height={20}
              priority
            />
            <span className="text-[#02073E] font-bold text-[20px] leading-none">
              Landguru
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-[13px] text-[#02073E] font-medium">
            <a href="#" className="hover:text-[#F28C28] transition">
              Home
            </a>
            <a href="#" className="hover:text-[#F28C28] transition">
              Advertise
            </a>
            <a href="#" className="hover:text-[#F28C28] transition">
              Supports
            </a>
            <a href="#" className="hover:text-[#F28C28] transition">
              Contact
            </a>
          </nav>

          <button className="bg-[#FFF0E8] text-[#F28C28] px-4 py-2 rounded-[5px] text-[13px] font-medium">
            Try for Free
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
