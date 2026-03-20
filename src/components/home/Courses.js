const courseData = [
  {
    id: 1,
    title:
      "Professional graphic design tutorial full course with exercise file",
    reviews: "5.0 (392 reviews)",
    students: "2,538 students watched",
    duration: "4 hrs",
    videos: "7 Video Classes",
    points: [],
  },
  {
    id: 2,
    title: "Become ultimate photoshop expert within 30 days",
    reviews: "5.0 (392 reviews)",
    students: "2,538 students watched",
    duration: "4 hrs",
    videos: "7 Video Classes",
    points: [
      "How to reduce file pixel dimentions without loosing quality",
      "How to make logo pixel perfects with different extension",
      "Create vector file from rastarize layer styles",
      "Make color gradient with photoshop build-in tools",
    ],
  },
  {
    id: 3,
    title: "After effects animation tutorial with photoshop documents",
    reviews: "5.0 (392 reviews)",
    students: "2,538 students watched",
    duration: "4 hrs",
    videos: "7 Video Classes",
    points: [],
  },
  {
    id: 4,
    title: "Adobe illustrator vector art design mockup",
    reviews: "5.0 (392 reviews)",
    students: "2,538 students watched",
    duration: "4 hrs",
    videos: "7 Video Classes",
    points: [],
  },
];

const Courses = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* heading */}
        <div className="text-center mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[2.4px] text-[#F2A43A] mb-3">
            Quality Features
          </p>
          <h2 className="text-[#0F2137] text-[28px] md:text-[34px] font-bold leading-tight">
            Popular Designing Course
          </h2>
        </div>

        {/* list */}
        <div className="space-y-5">
          {courseData.map((course, index) => (
            <div
              key={course.id}
              className="bg-white border border-[#F3F4F6] rounded-[8px] px-6 md:px-7 py-6 shadow-[0_8px_24px_rgba(15,33,55,0.03)]"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
                {/* left content */}
                <div className="flex gap-5 flex-1">
                  {/* play icon */}
                  <div className="w-[54px] h-[54px] rounded-full bg-[#FFF5EC] flex items-center justify-center shrink-0 mt-1">
                    <div className="w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-l-[11px] border-l-[#F2A43A] ml-[2px]" />
                  </div>

                  {/* text */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#7E8896] mb-2">
                      <span className="text-[#FFBE3D] tracking-[1px]">
                        ★★★★☆
                      </span>
                      <span>{course.reviews}</span>
                      <span className="w-[4px] h-[4px] rounded-full bg-[#C7CED6]" />
                      <span>{course.students}</span>
                    </div>

                    <h3 className="text-[#0F2137] text-[18px] md:text-[20px] font-semibold leading-[1.5] mb-2">
                      {course.title}
                    </h3>

                    <p className="text-[#7E8896] text-[13px] leading-[1.9]">
                      Get your tutorials delivered at let home collect sample
                      from the victory of the managments.
                    </p>

                    {/* bullet points only for second card */}
                    {course.points.length > 0 && (
                      <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 mt-5">
                        {course.points.map((point, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="w-[16px] h-[16px] rounded-full bg-[#EDF2F7] text-[#7E8896] text-[10px] flex items-center justify-center mt-[2px] shrink-0">
                              ✓
                            </span>
                            <p className="text-[#7E8896] text-[12px] leading-[1.6]">
                              {point}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* right button */}
                <div className="flex items-center gap-3 lg:pl-4">
                  <div className="bg-[#3ED1A1] text-white rounded-[4px] overflow-hidden flex text-[12px] font-medium shrink-0">
                    <span className="px-4 py-3 border-r border-white/25">
                      {course.videos}
                    </span>
                    <span className="px-4 py-3">{course.duration}</span>
                  </div>

                  <span className="text-[#9AA6B2] text-[16px] leading-none">
                    ˅
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
