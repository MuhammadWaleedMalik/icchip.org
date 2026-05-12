"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaSearch, FaThumbsUp, FaThumbsDown, FaReply, FaUser, FaClock, FaTag } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const categories = ["All", "Microcontrollers", "Analog", "FPGAs", "Wireless", "Memory", "Tools & IDE", "Power Management", "Security"];

const threads = [
  { id: 1, title: "PIC18F57Q43 — UART3 RX interrupt not firing on first byte", category: "Microcontrollers", author: "embeddev42", replies: 7, views: 312, time: "2h ago", solved: true },
  { id: 2, title: "MPLAB X IDE 6.20 — Project fails to compile after update", category: "Tools & IDE", author: "fpga_builder", replies: 14, views: 891, time: "4h ago", solved: false },
  { id: 3, title: "dsPIC33CK — ADC trigger from PWM not working as expected", category: "Microcontrollers", author: "motor_ctrl", replies: 3, views: 145, time: "6h ago", solved: false },
  { id: 4, title: "PolarFire SoC — Linux boot hangs at 'Starting kernel...'", category: "FPGAs", author: "risc_dev", replies: 21, views: 1204, time: "1d ago", solved: true },
  { id: 5, title: "MCP9808 — Temperature reading offset at high voltages", category: "Analog", author: "sens_eng", replies: 5, views: 267, time: "1d ago", solved: true },
  { id: 6, title: "WFI32E01 — Wi-Fi drops after ~10 mins when using RTOS", category: "Wireless", author: "iot_connect", replies: 9, views: 432, time: "2d ago", solved: false },
  { id: 7, title: "CryptoAuthLib — ATECC608A attestation fails on ESP32 host", category: "Security", author: "sec_archi", replies: 6, views: 378, time: "3d ago", solved: true },
  { id: 8, title: "MCP16251 — Boost converter output ripple higher than expected", category: "Power Management", author: "pwr_eng", replies: 11, views: 543, time: "3d ago", solved: false },
];

export default function ForumsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = threads.filter(t =>
    (category === "All" || t.category === category) &&
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">icchips Forums</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">icchips Forums</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Ask questions, share solutions, and connect with thousands of engineers in our community.</p>
          <div className="mt-6 flex max-w-xl">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} type="text" placeholder="Search threads..." className="w-full pl-10 pr-4 py-3 rounded-l-lg text-sm text-gray-800 focus:outline-none" />
            </div>
            <button className="px-5 py-3 rounded-r-lg text-white font-semibold text-sm" style={{ background: GREEN }}>Search</button>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[["45,000+", "Members"], ["180,000+", "Posts"], ["12,000+", "Solved Threads"]].map(([v, l]) => (
              <div key={l} className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                <div className="text-2xl font-black" style={{ color: GREEN }}>{v}</div>
                <div className="text-xs text-gray-500 mt-1">{l}</div>
              </div>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map(c => (
              <button key={c} onClick={() => setCategory(c)} className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition ${category === c ? "text-white border-transparent" : "border-gray-300 text-gray-600 hover:border-gray-400"}`}
                style={category === c ? { background: NAVY } : {}}>
                {c}
              </button>
            ))}
          </div>

          {/* Threads */}
          <div className="flex flex-col gap-3">
            {filtered.map(t => (
              <div key={t.id} className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md transition group">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex gap-3 items-start flex-1">
                    {t.solved && <span className="flex-shrink-0 mt-0.5 text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: GREEN }}>SOLVED</span>}
                    <div>
                      <h3 className="font-semibold text-sm group-hover:underline cursor-pointer" style={{ color: NAVY }}>{t.title}</h3>
                      <div className="flex flex-wrap gap-3 mt-1.5 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><FaUser size={10} /> {t.author}</span>
                        <span className="flex items-center gap-1"><FaTag size={10} /> {t.category}</span>
                        <span className="flex items-center gap-1"><FaClock size={10} /> {t.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 text-xs text-gray-400 flex-shrink-0">
                    <span className="flex items-center gap-1"><FaReply size={11} /> {t.replies} replies</span>
                    <span>{t.views} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link href="/register" className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105 inline-block" style={{ background: GREEN }}>
              Join the Community — Sign Up Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
