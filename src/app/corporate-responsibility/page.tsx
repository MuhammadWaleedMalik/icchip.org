import Link from "next/link";
import { FaChevronRight, FaLeaf, FaRecycle, FaBolt, FaUsers, FaHandshake, FaGlobe } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const pillars = [
  { icon: <FaLeaf size={32} />, title: "Environmental Stewardship", desc: "Reducing our carbon footprint, minimising waste, and enabling greener product designs across all markets.", goals: ["Net zero by 2040", "100% renewable energy in operations", "Zero waste to landfill"] },
  { icon: <FaUsers size={32} />, title: "Social Responsibility", desc: "Investing in our people, communities, and the next generation of engineers through education and inclusion.", goals: ["30% women in leadership by 2028", "500K+ community volunteer hours", "STEM scholarships globally"] },
  { icon: <FaHandshake size={32} />, title: "Ethical Governance", desc: "Maintaining the highest standards of integrity, transparency, and accountability across our global operations.", goals: ["ISO 14001 certified facilities", "100% supplier code compliance", "Annual ESG reporting"] },
];

const metrics = [
  { value: "42%", label: "Reduction in GHG emissions (2020–2025)" },
  { value: "68%", label: "Renewable energy in US operations" },
  { value: "$12M", label: "Community investment in 2025" },
  { value: "47%", label: "Women in global workforce" },
];

export default function CorporateResponsibilityPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Corporate Responsibility</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Corporate Responsibility</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Our commitment to operating responsibly — for our people, our communities, and our planet.</p>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map(m => (
              <div key={m.label} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-3xl font-black mb-2" style={{ color: GREEN }}>{m.value}</div>
                <p className="text-xs text-gray-500">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-10" style={{ color: NAVY }}>Our Three Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map(p => (
              <div key={p.title} className="rounded-xl p-7 border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="mb-4" style={{ color: GREEN }}>{p.icon}</div>
                <h3 className="text-xl font-bold mb-3" style={{ color: NAVY }}>{p.title}</h3>
                <p className="text-gray-500 text-sm mb-5 flex-grow">{p.desc}</p>
                <ul className="flex flex-col gap-2">
                  {p.goals.map(g => (
                    <li key={g} className="flex items-center gap-2 text-sm text-gray-600">
                      <FaChevronRight size={10} style={{ color: GREEN }} /> {g}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESG Report CTA */}
      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FaGlobe size={48} className="text-white mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Download Our ESG Report</h2>
          <p className="text-blue-200 mb-6">Read our full Environmental, Social, and Governance report for the latest data and commitments.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#" className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
              Download ESG Report 2025
            </Link>
            <Link href="/contact" className="px-8 py-3 rounded-lg font-bold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-colors">
              Contact CSR Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
