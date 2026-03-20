import Image from "next/image";

const tutorialData = [
  {
    id: 1,
    image: "/assets/images/laptop2.png",
    title: "How to work with prototype design with adobe xd featuring tools",
    reviews: "5.0",
  },
  {
    id: 2,
    image: "/assets/images/laptop2.png",
    title: "Create multiple artboard by using figma prototyping development",
    reviews: "4.8",
  },
  {
    id: 3,
    image: "/assets/images/laptop3.png",
    title:
      "Convert your web layout theming easily with sketch zeplin extension",
    reviews: "5.0",
  },
];

const Tutorial = () => {
  return (
    <section className="bg-white pt-20 pb-16">
      <div className="max-w-[1180px] mx-auto px-10 xl:px-16">
        <div className="ml-[80px] mb-12 text-center" >
          <p className="text-[#F2A43A] text-[12px] font-semibold uppercase tracking-[2px] mb-2">
            Quality features
          </p>
          <h2 className="text-[#02073E] text-[28px] md:text-[32px] font-bold">
            Tutorials that people love most
          </h2>
        </div>

        <div className="ml-[80px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[920px]">
          {tutorialData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[8px] shadow-[0_18px_40px_rgba(31,45,61,0.08)] overflow-hidden"
            >
              <div className="relative h-[170px] w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-[2px] text-[#F6C416] text-[13px]">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                  <span className="text-[#7E8896] text-[13px]">
                    {item.reviews}
                  </span>
                </div>

                <h3 className="text-[#02073E] text-[15px] font-semibold leading-[1.7]">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tutorial;
