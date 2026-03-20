import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* background gradient shape */}
      <div className="absolute left-0 top-0 w-[65%] h-full bg-gradient-to-r from-[#E7F6FA] to-[#F5F7E8] rounded-br-[90px] z-0" />

      <div className="max-w-[1180px] mx-auto px-6 md:px-10 xl:px-16 pt-[120px] pb-[80px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          {/* LEFT CONTENT */}
          <div className="lg:pl-16 xl:pl-24">
            {/* rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex text-[#02073E] text-sm">★★★★☆</div>
              <p className="text-[#02073E] text-sm">
                Trused by over 4,332 students
              </p>
            </div>

            {/* heading */}
            <h1 className="text-[#02073E] font-bold text-[42px] md:text-[64px] leading-[1.1] max-w-[520px]">
              Learn Design
              <br />
              with Nia Matos
            </h1>

            {/* underline */}
            <div className="w-[220px] h-[4px] bg-[#F2A43A] mt-3 mb-6 ml-[120px]" />

            {/* description */}
            <div className="text-[#02073E] text-[15px] leading-[2] max-w-[480px] opacity-80 mb-8">
              <p>Get your blood tests delivered at let home collect sample</p>
              <p>from the victory of the managments that supplies best</p>
              <p>design system guidelines ever.</p>
            </div>

            {/* search box */}
            <div className="bg-white rounded-md shadow-sm flex items-center justify-between px-4 h-[55px] max-w-[420px] mb-6">
              <input
                type="text"
                placeholder="Search Course Name"
                className="w-full outline-none text-sm text-gray-500"
              />
              <span className="text-[#02073E] text-lg">⌕</span>
            </div>

            {/* sponsors */}
            <div className="flex items-center gap-6 text-gray-400 text-sm">
              <span className="text-[#7E8896]">Sponsored by:</span>
              <span className="font-semibold">Paypal</span>
              <span className="font-semibold">Google</span>
              <span className="font-semibold">Dropbox</span>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end lg:pr-16">
            {/* dotted pattern */}
            <div className="absolute right-[-40px] top-[-10px] z-0">
              <Image
                src="/assets/images/pattern.png"
                alt="pattern"
                width={200}
                height={140}
                className="opacity-90"
                priority
              />
            </div>

            {/* yellow border */}
            <div className="absolute right-2 top-8 w-[280px] md:w-[350px] h-[380px] md:h-[460px] " />

            {/* image */}
            <div className="relative w-[260px] md:w-[420px] h-[380px] md:h-[470px] z-10 overflow-hidden">
              <Image
                src="/assets/images/image.png"
                alt="hero"
                fill
                className="object-cover"
                priority
              />

              {/* play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[70px] h-[70px] bg-white/70 rounded-full flex items-center justify-center">
                  ▶
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
