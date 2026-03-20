const footerData = [
  {
    title: "About Us",
    links: [
      "Support Center",
      "Customer Support",
      "About Us",
      "Copyright",
      "Popular Campaign",
    ],
  },
  {
    title: "Our Information",
    links: [
      "Return Policy",
      "Privacy Policy",
      "Terms & Conditions",
      "Site Map",
      "Store Hours",
    ],
  },
  {
    title: "My Account",
    links: [
      "Press inquiries",
      "Social media",
      "directories",
      "Images & B-roll",
      "Permissions",
    ],
  },
  {
    title: "Policy",
    links: [
      "Application security",
      "Software principles",
      "Unwanted software policy",
      "Responsible supply chain",
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-16">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* top cta */}
        <div className="text-center mb-20">
          <h2 className="text-[#0F2137] text-[34px] md:text-[52px] font-bold leading-[1.2] tracking-[-1px] mb-8">
            Ready to learn design
            <br />
            with Nia Matos
          </h2>

          <button className="bg-[#FFF0E8] text-[#F2A43A] text-[13px] font-medium px-6 py-3 rounded-[4px] hover:opacity-90 transition">
            Start Learning Today
          </button>
        </div>

        {/* divider */}
        <div className="border-t border-[#EEF1F4] pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 max-w-[760px] mx-auto">
            {footerData.map((item, index) => (
              <div key={index}>
                <h3 className="text-[#0F2137] text-[16px] font-medium mb-6">
                  {item.title}
                </h3>

                <ul className="space-y-4">
                  {item.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href="#"
                        className="text-[#7E8896] text-[13px] leading-[1.8] hover:text-[#0F2137] transition"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
