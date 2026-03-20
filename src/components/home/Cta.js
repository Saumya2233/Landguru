const workSteps = [
  {
    id: "01",
    title: "Set disbursement Instructions",
    desc: "Get your blood tests delivered at home collect a sample from the your blood tests.",
  },
  {
    id: "02",
    title: "Assembly retrieves funds from your account",
    desc: "Get your blood tests delivered at home collect a sample from the your blood tests.",
  },
  {
    id: "03",
    title: "Assembly initiates disbursement",
    desc: "Get your blood tests delivered at home collect a sample from the your blood tests.",
  },
  {
    id: "04",
    title: "Customer receives funds payment",
    desc: "Get your blood tests delivered at home collect a sample from the your blood tests.",
  },
];

const Works = () => {
  return (
    <section className="bg-[#f2f8fd] py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* heading */}
        <div className="text-center mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[2.4px] text-[#F2A43A] mb-3">
            Whats The Function
          </p>
          <h2 className="text-[#0F2137] text-[28px] md:text-[34px] font-bold leading-tight">
            Let&apos;s see how it works
          </h2>
        </div>

        {/* steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 relative">
          {workSteps.map((step, index) => (
            <div key={step.id} className="relative">
              {/* dotted connector */}
              {index !== workSteps.length - 1 && (
                <div className="hidden lg:block absolute top-[14px] left-[58px] w-[150px] h-[40px] z-0">
                  <svg
                    width="150"
                    height="40"
                    viewBox="0 0 150 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="overflow-visible"
                  >
                    <path
                      d="M2 25C28 2 64 2 90 25C108 40 128 40 148 20"
                      stroke="#D6DEEA"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
              )}

              <div className="relative z-10">
                {/* number circle */}
                <div className="w-[38px] h-[38px] rounded-full bg-white shadow-[0_8px_20px_rgba(15,33,55,0.06)] flex items-center justify-center text-[#0F2137] text-[16px] font-semibold mb-6">
                  {step.id}
                </div>

                {/* content */}
                <h3 className="text-[#0F2137] text-[18px] font-semibold leading-[1.7] mb-3 max-w-[180px]">
                  {step.title}
                </h3>

                <p className="text-[#7E8896] text-[13px] leading-[2] max-w-[190px]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;
