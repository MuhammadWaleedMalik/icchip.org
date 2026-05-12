"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaSearch, FaBell, FaDownload, FaFilter } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const pcnTypes = ["All Types", "Process Change", "Package Change", "End of Life", "Material Change", "Assembly Change", "Facility Change"];
const categories = ["All Categories", "Microcontrollers", "Analog", "FPGAs", "Memory", "Wireless", "Power Management"];

const pcns = [
  { id: "PCN-2026-0412", title: "PIC18F-Q Series — Assembly Facility Transition to Malaysia", type: "Facility Change", category: "Microcontrollers", date: "Apr 12, 2026", affected: "PIC18F57Q43, PIC18F47Q10, PIC18F26Q71" },
  { id: "PCN-2026-0389", title: "MCP9808 — Raw Wafer Die Revision from Rev B to Rev C", type: "Process Change", category: "Analog", date: "Mar 28, 2026", affected: "MCP9808-E/MS, MCP9808T-E/MS" },
  { id: "PCN-2026-0344", title: "AT25SF081 — End of Life Notification", type: "End of Life", category: "Memory", date: "Mar 15, 2026", affected: "AT25SF081-SSHD-T" },
  { id: "PCN-2026-0301", title: "dsPIC33CK256 — Substrate Material Change for VQFN Packages", type: "Material Change", category: "Microcontrollers", date: "Feb 27, 2026", affected: "dsPIC33CK256MP508" },
  { id: "PCN-2026-0280", title: "PolarFire SoC — Package Marking Update (Lot Code Format)", type: "Package Change", category: "FPGAs", date: "Feb 14, 2026", affected: "MPFS025T, MPFS095T, MPFS160T" },
  { id: "PCN-2026-0255", title: "WFI32E01 — Module Antenna Supplier Change", type: "Assembly Change", category: "Wireless", date: "Jan 30, 2026", affected: "WFI32E01PC" },
];

export default function PCNsPage() {
  const [type, setType] = useState("All Types");
  const [cat, setCat] = useState("All Categories");
  const [search, setSearch] = useState("");

  const filtered = pcns.filter(p =>
    (type === "All Types" || p.type === type) &&
    (cat === "All Categories" || p.category === cat) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()))
  );

  const typeColor: Record<string, string> = {
    "Process Change": "#0070BA",
    "Package Change": "#7C3AED",
    "End of Life": "#DC2626",
    "Material Change": "#D97706",
    "Assembly Change": "#059669",
    "Facility Change": "#6B7280",
  };

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <Link href="/support" className="hover:text-white">Support</Link>
            <FaChevronRight size={10} />
            <span className="text-white">PCNs</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Product Change Notifications</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Stay informed about upcoming changes to icchips products — process, package, material, and end-of-life notifications.</p>
          <div className="mt-6 flex items-center gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
              <FaBell size={14} /> Subscribe to PCN Alerts
            </button>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input value={search} onChange={e => setSearch(e.target.value)} type="text" placeholder="Search PCN title or ID..." className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none" />
            </div>
            <select value={type} onChange={e => setType(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none">
              {pcnTypes.map(t => <option key={t}>{t}</option>)}
            </select>
            <select value={cat} onChange={e => setCat(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none">
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          {/* PCN List */}
          <div className="flex flex-col gap-4">
            {filtered.length === 0 ? (
              <p className="text-gray-400 text-sm py-10 text-center">No PCNs match your filters.</p>
            ) : filtered.map(pcn => (
              <div key={pcn.id} className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md transition group">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-gray-400">{pcn.id}</span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: typeColor[pcn.type] || NAVY }}>{pcn.type}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{pcn.category}</span>
                    </div>
                    <h3 className="font-bold text-sm group-hover:underline cursor-pointer mb-2" style={{ color: NAVY }}>{pcn.title}</h3>
                    <p className="text-xs text-gray-400"><strong>Affected Products:</strong> {pcn.affected}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs text-gray-400">{pcn.date}</span>
                    <Link href="#" className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition" style={{ color: NAVY, borderColor: NAVY }}>
                      <FaDownload size={10} /> PDF
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
