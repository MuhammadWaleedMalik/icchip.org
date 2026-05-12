import Link from "next/link";
import { FaChevronRight, FaGlobe, FaFileAlt, FaDownload, FaShieldAlt } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const eccnCategories = [
  { category: "EAR99", desc: "Items subject to the Export Administration Regulations but not specifically listed in the CCL. Most commercial microcontrollers.", example: "PIC®, AVR® MCUs (standard variants)" },
  { category: "ECCN 3A991", desc: "Microprocessors, microcontrollers and microcomputers specified in 3A001, exported for civil end use.", example: "High-speed 32-bit MCUs and DSPs" },
  { category: "ECCN 3E001", desc: "Technology for the development or production of items controlled in 3A001.", example: "Design tools and development kits" },
  { category: "ECCN 5E002", desc: "Encryption technology and software with cryptographic capabilities.", example: "Security IC development software" },
];

const resources = [
  { title: "CCATS Letter Request", desc: "Request a Commodity Classification Automated Tracking System letter for your product.", link: "#" },
  { title: "ECCN Data by Part Number", desc: "Search for export classification data by individual part number.", link: "#" },
  { title: "Country-Specific Restrictions", desc: "Review embargoed countries and end-user restrictions relevant to icchips products.", link: "#" },
  { title: "Re-export Guidance", desc: "Understand your obligations when re-exporting icchips products to a third country.", link: "#" },
];

export default function ExportControlDataPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <Link href="/support" className="hover:text-white">Support</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Export Control Data</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Export Control Data</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">ECCN classifications, CCATS letters, and export compliance resources for icchips products.</p>
        </div>
      </section>

      {/* Notice */}
      <section className="py-6 bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex gap-3">
          <FaShieldAlt size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-amber-800 text-sm"><strong>Important:</strong> Export classifications are subject to change. Always verify the current ECCN for your product before export. This information is provided for reference only and does not constitute legal advice.</p>
        </div>
      </section>

      {/* ECCN Categories */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Common ECCN Classifications</h2>
          <div className="flex flex-col gap-4">
            {eccnCategories.map(e => (
              <div key={e.category} className="bg-white rounded-xl p-6 border border-gray-200 flex gap-5 hover:shadow-md transition">
                <div className="flex-shrink-0">
                  <span className="inline-block px-3 py-1.5 rounded-lg font-black text-sm text-white" style={{ background: NAVY }}>{e.category}</span>
                </div>
                <div>
                  <p className="text-gray-700 text-sm mb-1">{e.desc}</p>
                  <p className="text-gray-400 text-xs"><strong>Example:</strong> {e.example}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Export Compliance Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {resources.map(r => (
              <Link key={r.title} href={r.link} className="flex gap-4 p-5 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-100 transition-all group">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0" style={{ background: GREEN }}>
                  <FaFileAlt size={16} />
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-1 group-hover:underline" style={{ color: NAVY }}>{r.title}</h3>
                  <p className="text-gray-500 text-xs">{r.desc}</p>
                </div>
                <FaDownload size={14} className="ml-auto flex-shrink-0 mt-1 text-gray-300 group-hover:text-gray-500 self-start" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FaGlobe size={40} className="text-white mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Need Export Assistance?</h2>
          <p className="text-blue-200 mb-6">Our trade compliance team can help with ECCN questions and CCATS requests.</p>
          <Link href="/contact" className="px-8 py-3 rounded-lg font-bold text-white inline-block" style={{ background: GREEN }}>Contact Trade Compliance</Link>
        </div>
      </section>
    </div>
  );
}
