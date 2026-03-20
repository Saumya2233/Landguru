const Stats = () => {
  return (
    <section className="bg-white pt-24 pb-28 overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_460px] justify-between items-center gap-12">
          {/* LEFT SIDE */}
          <div className="relative w-[380px] h-[350px]">
            {/* soft abstract background */}
            <div className="absolute left-[-95px] top-[78px] w-[250px] h-[190px] bg-[#F4FAFD] z-0" />
            <div className="absolute left-[70px] top-[58px] w-[180px] h-[180px] bg-[#F8FBFE] rotate-45 opacity-90 z-0" />

            {/* cards */}
            <div className="absolute left-[24px] top-[8px] w-[136px] h-[136px] bg-white rounded-[8px] shadow-[0_10px_30px_rgba(31,45,61,0.06)] flex flex-col items-center justify-center text-center z-10">
              <h3 className="text-[38px] font-bold text-[#F2A43A] leading-none mb-2">
                80K+
              </h3>
              <p className="text-[11px] text-[#7E8896] leading-[1.55] max-w-[90px]">
                We have more than students
              </p>
            </div>

            <div className="absolute left-[196px] top-[-8px] w-[136px] h-[136px] bg-white rounded-[8px] shadow-[0_10px_30px_rgba(31,45,61,0.06)] flex flex-col items-center justify-center text-center z-10">
              <h3 className="text-[38px] font-bold text-[#FF7A3D] leading-none mb-2">
                150+
              </h3>
              <p className="text-[11px] text-[#7E8896] leading-[1.55] max-w-[88px]">
                Free online tutorials videos available
              </p>
            </div>

            <div className="absolute left-[24px] top-[182px] w-[136px] h-[136px] bg-white rounded-[8px] shadow-[0_10px_30px_rgba(31,45,61,0.06)] flex flex-col items-center justify-center text-center z-10">
              <h3 className="text-[38px] font-bold text-[#F85C8E] leading-none mb-2">
                90+
              </h3>
              <p className="text-[11px] text-[#7E8896] leading-[1.55] max-w-[88px]">
                Daily updated blog post maintain
              </p>
            </div>

            <div className="absolute left-[196px] top-[158px] w-[136px] h-[136px] bg-white rounded-[8px] shadow-[0_10px_30px_rgba(31,45,61,0.06)] flex flex-col items-center justify-center text-center z-10">
              <h3 className="text-[38px] font-bold text-[#D66BFF] leading-none mb-2">
                &amp; 3M
              </h3>
              <p className="text-[11px] text-[#7E8896] leading-[1.55] max-w-[88px]">
                Job posted everydays with qualification
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="max-w-[470px]">
            <p className="text-[#F2A43A] text-[11px] font-semibold uppercase tracking-[2.2px] mb-3">
              Core Features
            </p>

            <h2 className="text-[#02073E] text-[34px] md:text-[46px] font-bold leading-[1.18] tracking-[-0.8px] mb-7">
              Smart Jackpots
              <br />
              that you may love this
              <br />
              anytime &amp; anywhere
            </h2>

            <div className="text-[#6E7787] text-[15px] leading-[2.15] mb-9">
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

export default Stats;
