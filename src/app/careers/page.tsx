"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaBriefcase, FaMapMarkerAlt, FaSearch } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const departments = ["All", "Engineering", "Sales & Marketing", "Operations", "Finance", "HR", "IT", "Legal"];
const locations = ["All", "Chandler, AZ", "Austin, TX", "Munich, Germany", "Shanghai, China", "Bangalore, India", "Tokyo, Japan"];

const openRoles = [
  { title: "Senior Embedded Software Engineer", dept: "Engineering", location: "Chandler, AZ", type: "Full-time" },
  { title: "Analog Design Engineer", dept: "Engineering", location: "Austin, TX", type: "Full-time" },
  { title: "FPGA Design Engineer", dept: "Engineering", location: "Chandler, AZ", type: "Full-time" },
  { title: "Field Application Engineer – Automotive", dept: "Sales & Marketing", location: "Munich, Germany", type: "Full-time" },
  { title: "Product Marketing Manager – MCU", dept: "Sales & Marketing", location: "Chandler, AZ", type: "Full-time" },
  { title: "Supply Chain Analyst", dept: "Operations", location: "Chandler, AZ", type: "Full-time" },
  { title: "IC Layout Engineer", dept: "Engineering", location: "Bangalore, India", type: "Full-time" },
  { title: "Technical Support Engineer", dept: "Engineering", location: "Chandler, AZ", type: "Full-time" },
  { title: "Regional Sales Manager – Asia", dept: "Sales & Marketing", location: "Shanghai, China", type: "Full-time" },
  { title: "HR Business Partner", dept: "HR", location: "Chandler, AZ", type: "Full-time" },
];

const perks = [
  { icon: "🏥", title: "Comprehensive Health Benefits", desc: "Medical, dental, and vision coverage for you and your family." },
  { icon: "🎓", title: "Education Reimbursement", desc: "Tuition assistance and access to icchips University for continuous learning." },
  { icon: "💰", title: "Competitive Compensation", desc: "Market-leading salaries, bonuses, and equity programmes." },
  { icon: "🌍", title: "Global Opportunities", desc: "Work across 50+ offices in 30+ countries worldwide." },
  { icon: "🕐", title: "Flexible Working", desc: "Hybrid and remote options available for many roles." },
  { icon: "🌿", title: "Wellness Programs", desc: "Mental health support, gym membership, and wellness stipends." },
];

export default function CareersPage() {
  const [dept, setDept] = useState("All");
  const [loc, setLoc] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = openRoles.filter(r =>
    (dept === "All" || r.dept === dept) &&
    (loc === "All" || r.location === loc) &&
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Careers</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Careers at icchips</h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-base md:text-lg">
            Join a team of engineers, innovators, and problem-solvers shaping the future of embedded technology.
          </p>
          <div className="mt-8 flex max-w-lg">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search roles..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-l-lg text-gray-800 text-sm focus:outline-none"
              />
            </div>
            <button className="px-6 py-3 rounded-r-lg text-white font-semibold text-sm" style={{ background: GREEN }}>Search</button>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Why Work at icchips?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map(p => (
              <div key={p.title} className="bg-white rounded-xl p-6 border border-gray-200 flex gap-4">
                <div className="text-3xl">{p.icon}</div>
                <div>
                  <h3 className="font-bold text-sm mb-1" style={{ color: NAVY }}>{p.title}</h3>
                  <p className="text-gray-500 text-xs">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-6" style={{ color: NAVY }}>Open Positions</h2>
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <select value={dept} onChange={e => setDept(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none">
              {departments.map(d => <option key={d}>{d}</option>)}
            </select>
            <select value={loc} onChange={e => setLoc(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none">
              {locations.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-3">
            {filtered.length === 0 ? (
              <p className="text-gray-400 text-sm">No roles match your filters.</p>
            ) : filtered.map(role => (
              <div key={role.title} className="flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:shadow-md transition group">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0" style={{ background: NAVY }}>
                    <FaBriefcase size={16} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm group-hover:underline" style={{ color: NAVY }}>{role.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-1">
                      <span className="text-xs text-gray-400 flex items-center gap-1"><FaMapMarkerAlt size={10} /> {role.location}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{role.dept}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: GREEN }}>{role.type}</span>
                    </div>
                  </div>
                </div>
                <Link href="#" className="flex-shrink-0 px-4 py-2 rounded-lg border-2 text-sm font-semibold hover:text-white hover:bg-[#1C355E] transition" style={{ borderColor: NAVY, color: NAVY }}>
                  Apply
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Don't see the right role?</h2>
          <p className="text-blue-200 mb-6">Submit your CV and we'll reach out when a suitable position opens up.</p>
          <Link href="/contact" className="px-8 py-3 rounded-lg font-bold text-white inline-block transition-transform hover:scale-105" style={{ background: GREEN }}>
            Send Your CV
          </Link>
        </div>
      </section>
    </div>
  );
}
