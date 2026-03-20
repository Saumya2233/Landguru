const freePlanFeatures = [
  {
    text: "Ultimate access to all course, exercises and assessments",
    active: true,
  },
  {
    text: "Free access for all kind of exercise corrections with downloads.",
    active: true,
  },
  {
    text: "Total assessment corrections with free download access system",
    active: true,
  },
  {
    text: "Unlimited download of courses on the mobile app contents",
    active: false,
  },
  { text: "Download and print courses and exercises in PDF", active: false },
];

const premiumPlanFeatures = [
  {
    text: "Ultimate access to all course, exercises and assessments",
    active: true,
  },
  {
    text: "Free access for all kind of exercise corrections with downloads.",
    active: true,
  },
  {
    text: "Total assessment corrections with free download access system",
    active: true,
  },
  {
    text: "Unlimited download of courses on the mobile app contents",
    active: true,
  },
  { text: "Download and print courses and exercises in PDF", active: true },
];

const Pricing = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* heading */}
        <div className="text-center mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[2.4px] text-[#F2A43A] mb-3">
            Pricing Plan
          </p>
          <h2 className="text-[#0F2137] text-[30px] md:text-[42px] font-bold leading-tight mb-8">
            Choose your pricing policy
          </h2>

          {/* tabs */}
          <div className="inline-flex bg-[#F7F8FA] p-[4px] rounded-[6px] shadow-[0_8px_20px_rgba(15,33,55,0.04)]">
            <button className="bg-white text-[#0F2137] text-[14px] font-medium px-7 py-3 rounded-[4px] shadow-sm">
              Monthly Plan
            </button>
            <button className="text-[#0F2137] text-[14px] font-medium px-7 py-3 rounded-[4px]">
              Annual Plan
            </button>
          </div>
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[760px] mx-auto">
          {/* Free Plan */}
          <div className="border border-[#F1F3F6] rounded-[8px] px-8 md:px-10 pt-10 pb-8 min-h-[540px]">
            <div className="mb-10">
              <h3 className="text-[#0F2137] text-[28px] font-semibold mb-2">
                Free Plan
              </h3>
              <p className="text-[#6F7A8A] text-[16px]">
                For Small teams or office
              </p>
            </div>

            <div className="space-y-6 mb-12">
              {freePlanFeatures.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span
                    className={`w-[20px] h-[20px] rounded-full flex items-center justify-center text-[11px] shrink-0 mt-[2px] ${
                      item.active
                        ? "bg-[#3ED1A1] text-white"
                        : "bg-[#E2E7ED] text-white"
                    }`}
                  >
                    {item.active ? "✓" : "✕"}
                  </span>
                  <p
                    className={`text-[16px] leading-[1.8] ${
                      item.active ? "text-[#58606D]" : "text-[#A8B0BC]"
                    }`}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <button className="bg-[#FFF0E8] text-[#F2A43A] text-[15px] font-medium px-8 py-4 rounded-[4px] min-w-[170px] block mx-auto">
              Start free trail
            </button>
          </div>

          {/* Premium Plan */}
          <div className="border-2 border-[#3ED1A1] rounded-[8px] px-8 md:px-10 pt-10 pb-8 min-h-[540px] relative">
            <div className="absolute top-4 left-6">
              <span className="bg-[#F29C4B] text-white text-[12px] font-medium px-3 py-2 rounded-[4px]">
                Recommended
              </span>
            </div>

            <div className="flex items-start justify-between mb-10 pt-6">
              <div>
                <h3 className="text-[#0F2137] text-[28px] font-semibold mb-2">
                  Premium
                </h3>
                <p className="text-[#6F7A8A] text-[16px]">
                  For startup enterprise
                </p>
              </div>

              <div className="text-right">
                <p className="text-[#6F7A8A] text-[15px] mb-1">Starting from</p>
                <h4 className="text-[#3ED1A1] text-[40px] font-bold leading-none">
                  49.99<span className="text-[24px]">/mo</span>
                </h4>
              </div>
            </div>

            <div className="space-y-6 mb-12">
              {premiumPlanFeatures.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span className="w-[20px] h-[20px] rounded-full bg-[#3ED1A1] text-white flex items-center justify-center text-[11px] shrink-0 mt-[2px]">
                    ✓
                  </span>
                  <p className="text-[16px] leading-[1.8] text-[#58606D]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <button className="bg-[#FFF0E8] text-[#F2A43A] text-[15px] font-medium px-8 py-4 rounded-[4px] min-w-[170px] block mx-auto">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
