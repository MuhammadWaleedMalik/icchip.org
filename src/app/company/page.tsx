import Link from "next/link";
import { FaChevronRight, FaBuilding, FaUsers, FaGlobe, FaHandshake, FaLeaf, FaAward, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const offices = [
  { region: "Headquarters", city: "Chandler, Arizona", country: "USA", address: "2355 West Chandler Blvd.", phone: "+1 (480) 792-7200" },
  { region: "Europe", city: "Munich", country: "Germany", address: "Steinheilstrasse 10", phone: "+49 89 4522 8100" },
  { region: "Asia Pacific", city: "Shanghai", country: "China", address: "Unit 1002, Building A, Zhangjiang Hi-Tech Park", phone: "+86 21 6191 8819" },
  { region: "India", city: "Bangalore", country: "India", address: "Site No. 8, 3rd Main Road, Kothanur", phone: "+91 80 4190 3000" },
];

const values = [
  { icon: <FaAward size={26} />, title: "Engineering Excellence", desc: "30+ years of innovation in embedded control." },
  { icon: <FaHandshake size={26} />, title: "Customer First", desc: "Long-term partnerships built on trust and transparency." },
  { icon: <FaLeaf size={26} />, title: "Sustainability", desc: "Committed to responsible and eco-conscious operations." },
  { icon: <FaGlobe size={26} />, title: "Global Reach", desc: "Serving engineers in 125+ countries worldwide." },
];

export default function CompanyPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <Link href="/about" className="hover:text-white">About</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Company</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Company</h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-base md:text-lg">
            icchips Technology — a leading provider of smart, connected, and secure embedded control solutions since 1989.
          </p>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[["30+", "Years"], ["20,000+", "Employees"], ["125,000+", "Products"], ["125+", "Countries"]].map(([v, l]) => (
              <div key={l} className="bg-white rounded-xl p-6 text-center border border-gray-200">
                <div className="text-4xl font-black mb-1" style={{ color: GREEN }}>{v}</div>
                <div className="text-sm font-semibold text-gray-500">{l}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-4" style={{ color: NAVY }}>Who We Are</h2>
              <p className="text-gray-600 leading-relaxed mb-4">icchips Technology Inc. is a leading provider of smart, connected and secure embedded control solutions. Its easy-to-use development tools and comprehensive product portfolio enable customers to create optimal designs which reduce risk while lowering total system cost and time to market.</p>
              <p className="text-gray-600 leading-relaxed">Headquartered in Chandler, Arizona, icchips serves more than 125,000 customers across the industrial, automotive, consumer, aerospace and defense, communications and computing markets.</p>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              {values.map((v) => (
                <div key={v.title} className="bg-white rounded-xl p-5 border border-gray-200">
                  <div className="mb-3" style={{ color: NAVY }}>{v.icon}</div>
                  <h3 className="font-bold text-sm mb-1" style={{ color: NAVY }}>{v.title}</h3>
                  <p className="text-gray-500 text-xs">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Global Offices</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((o) => (
              <div key={o.region} className="rounded-xl p-5 border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <FaMapMarkerAlt style={{ color: GREEN }} />
                  <span className="font-bold text-sm" style={{ color: NAVY }}>{o.region}</span>
                </div>
                <p className="text-gray-700 font-semibold text-sm">{o.city}, {o.country}</p>
                <p className="text-gray-400 text-xs mt-1">{o.address}</p>
                <p className="text-gray-500 text-xs mt-2 flex items-center gap-1"><FaPhone size={10} /> {o.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Interested in joining us?</h2>
          <p className="text-blue-200 mb-6">Explore open roles across engineering, sales, and operations worldwide.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/careers" className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: GREEN }}>View Careers</Link>
            <Link href="/contact" className="px-8 py-3 rounded-lg font-bold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-colors">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
