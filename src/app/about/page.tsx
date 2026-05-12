import Link from "next/link";
import {
  FaBuilding, FaUsers, FaGlobe, FaHistory, FaBriefcase,
  FaChevronRight, FaAward, FaHandshake, FaLeaf,
} from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const stats = [
  { value: "30+", label: "Years of Innovation" },
  { value: "20,000+", label: "Employees Worldwide" },
  { value: "125,000+", label: "Products in Portfolio" },
  { value: "125+", label: "Countries Served" },
];

const leadership = [
  { name: "Ganesh Moorthy", role: "President & CEO", initials: "GM" },
  { name: "J. Eric Bjornholt", role: "Senior VP & CFO", initials: "EB" },
  { name: "Richard Simoncic", role: "Executive VP, Analog Power", initials: "RS" },
  { name: "Mitch Little", role: "Senior VP, Sales & Apps", initials: "ML" },
];

const values = [
  { icon: <FaAward size={28} />, title: "Engineering Excellence", desc: "We put quality first in everything — from silicon design to customer support." },
  { icon: <FaHandshake size={28} />, title: "Customer Focus", desc: "Long-term partnerships built on responsiveness, transparency, and trust." },
  { icon: <FaLeaf size={28} />, title: "Sustainability", desc: "Committed to reducing our environmental impact and enabling greener designs." },
  { icon: <FaGlobe size={28} />, title: "Global Reach", desc: "Local presence in 100+ countries to support our customers wherever they are." },
];

const milestones = [
  { year: "1989", event: "icchips founded in Chandler, Arizona, USA." },
  { year: "1993", event: "IPO on NASDAQ. PIC16C5X family launched." },
  { year: "2002", event: "Acquisition of Dontronics; MPLAB® IDE released as freeware." },
  { year: "2010", event: "Reached 5,000 product portfolio milestone." },
  { year: "2016", event: "Acquired Atmel Corporation, adding SAM MCU family." },
  { year: "2018", event: "Acquired Microsemi Corporation; expanded FPGA portfolio." },
  { year: "2022", event: "Launched MPLAB® AI, the industry's first embedded AI toolkit." },
  { year: "2025", event: "icchips brand refresh; 125,000+ product portfolio achieved." },
];

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* Hero */}
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">About</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">About icchips</h1>
          <p className="mt-3 text-blue-200 max-w-3xl text-base md:text-lg">
            A leading provider of smart, connected, and secure embedded control solutions — empowering engineers to create the next generation of intelligent devices.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-6 text-center border border-gray-200">
                <div className="text-4xl font-black mb-2" style={{ color: GREEN }}>{s.value}</div>
                <div className="text-sm font-semibold" style={{ color: NAVY }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: NAVY }}>Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At icchips, our mission is to make innovative design easier. We provide total system solutions — not just components — that help engineers solve complex problems at the intersection of emerging technology and critical markets.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              From 8-bit PIC® microcontrollers to 64-bit RISC-V SoCs, our portfolio spans every tier of embedded control, ensuring you always find the right device regardless of application complexity.
            </p>
            <Link href="/products" className="inline-flex items-center gap-2 font-semibold" style={{ color: GREEN }}>
              Explore Our Products <FaChevronRight size={14} />
            </Link>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="mb-3" style={{ color: NAVY }}>{v.icon}</div>
                <h3 className="font-bold text-sm mb-1" style={{ color: NAVY }}>{v.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 flex items-center gap-3" style={{ color: NAVY }}>
            <FaHistory /> Our History
          </h2>
          <div className="relative pl-8 border-l-2 border-gray-200 flex flex-col gap-8">
            {milestones.map((m) => (
              <div key={m.year} className="relative">
                <div className="absolute -left-[41px] w-5 h-5 rounded-full border-2 border-white" style={{ background: GREEN }}></div>
                <div className="flex items-start gap-4">
                  <span className="font-black text-lg flex-shrink-0 w-14" style={{ color: GREEN }}>{m.year}</span>
                  <p className="text-gray-600 text-sm leading-relaxed pt-0.5">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: NAVY }}>
            Leadership Team
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {leadership.map((l) => (
              <div key={l.name} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-black mb-3" style={{ background: NAVY }}>
                  {l.initials}
                </div>
                <h3 className="font-bold text-sm" style={{ color: NAVY }}>{l.name}</h3>
                <p className="text-gray-400 text-xs mt-1">{l.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Links */}
      <section className="py-10 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { label: "Investor Relations", icon: <FaBuilding />, link: "/about/investors" },
              { label: "Careers", icon: <FaBriefcase />, link: "/about/careers" },
              { label: "Press Room", icon: <FaUsers />, link: "/resources/press" },
              { label: "Sustainability", icon: <FaLeaf />, link: "/about/sustainability" },
              { label: "Contact Us", icon: <FaGlobe />, link: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.link}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all text-sm font-semibold bg-white"
                style={{ color: NAVY }}
              >
                {item.icon} {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
