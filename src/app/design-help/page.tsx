import Link from "next/link";
import { FaChevronRight, FaTools, FaCheckCircle, FaFileAlt, FaUsers, FaBuilding, FaSearch } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const services = [
  { icon: <FaCheckCircle size={28} />, title: "Design Review", desc: "Submit your schematic, layout, or firmware for a detailed review by our application engineers.", cta: "Submit for Review", link: "/support/portal" },
  { icon: <FaTools size={28} />, title: "MicroCHECK FPGA Services", desc: "Expert design-check services for PolarFire and IGLOO2 FPGA designs including timing closure and power analysis.", cta: "Request Service", link: "/support/microcheck" },
  { icon: <FaFileAlt size={28} />, title: "Application Note Library", desc: "Browse thousands of application notes, reference circuits, and design examples by product family.", cta: "Browse App Notes", link: "/resources/app-notes" },
  { icon: <FaUsers size={28} />, title: "Community Forums", desc: "Get design help from peers and icchips engineers in our active technical forums.", cta: "Visit Forums", link: "/icchips-forums" },
  { icon: <FaBuilding size={28} />, title: "Certified Design Partners", desc: "Work with expert embedded design consultancies that specialise in icchips products.", cta: "Find a Partner", link: "/support/professional-services" },
  { icon: <FaSearch size={28} />, title: "Knowledge Base", desc: "Search our knowledge base for FAQs, tech tips, and resolved technical issues.", cta: "Search KB", link: "/support/knowledge-base" },
];

export default function DesignHelpPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <Link href="/support" className="hover:text-white">Support</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Design Help</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Design Help</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">From schematic review to FPGA timing closure — get expert design assistance at every stage of your project.</p>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Design Support Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <div key={s.title} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col group">
                <div className="mb-4" style={{ color: NAVY }}>{s.icon}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: NAVY }}>{s.title}</h3>
                <p className="text-gray-500 text-sm flex-grow">{s.desc}</p>
                <Link href={s.link} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all" style={{ color: GREEN }}>
                  {s.cta} <FaChevronRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Need personalised design help?</h2>
          <p className="text-blue-200 mb-6">Create a support case and describe your design challenge. Our engineers will respond within one business day.</p>
          <Link href="/support" className="px-8 py-3 rounded-lg font-bold text-white inline-block transition-transform hover:scale-105" style={{ background: GREEN }}>
            Create Support Case
          </Link>
        </div>
      </section>
    </div>
  );
}
