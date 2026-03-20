const faqData = [
  {
    id: 1,
    question: "How to contact with riders emergency ?",
    answer: "",
  },
  {
    id: 2,
    question: "App installation failed, how to update system information?",
    answer: "",
  },
  {
    id: 3,
    question: "Website reponse taking time, how to improve?",
    answer:
      "An FAQ is a list of frequently asked questions (FAQs) and answers on a particular topic. The format is often used in articles, websites, email lists, and online forums where common questions tend to recur, for example through posts or queries by new users related to common knowledge gaps. The purpose of an FAQ is generally provide information.",
  },
  {
    id: 4,
    question: "New update fixed all bug and issues",
    answer: "",
  },
];

const Faq = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[760px] mx-auto px-6">
        {/* heading */}
        <div className="text-center mb-12">
          <p className="text-[#F2A43A] text-[11px] font-semibold uppercase tracking-[2.4px] mb-3">
            Frequent Question
          </p>
          <h2 className="text-[#0F2137] text-[28px] md:text-[34px] font-bold leading-tight">
            Do you have any question
          </h2>
        </div>

        {/* faq items */}
        <div className="border-t border-[#EEF1F4]">
          {faqData.map((item, index) => (
            <div key={item.id} className="border-b border-[#EEF1F4] py-5">
              <div className="flex items-start gap-4">
                {/* plus / minus icon */}
                <div className="w-[18px] h-[18px] rounded-full bg-[#3ED1A1] text-white flex items-center justify-center text-[13px] font-medium shrink-0 mt-[2px]">
                  {item.answer ? "−" : "+"}
                </div>

                <div className="flex-1">
                  <h3 className="text-[#0F2137] text-[18px] md:text-[16px] font-medium leading-[1.7]">
                    {item.question}
                  </h3>

                  {item.answer && (
                    <p className="text-[#7E8896] text-[13px] leading-[2.1] mt-4 max-w-[620px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
