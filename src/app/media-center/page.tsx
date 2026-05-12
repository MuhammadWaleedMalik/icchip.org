import Link from "next/link";
import { FaChevronRight, FaNewspaper, FaVideo, FaDownload, FaCalendarAlt } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const pressReleases = [
  { date: "Apr 24, 2026", title: "icchips Expands Post-Quantum Ready Root of Trust Controller Family", tag: "Product Launch" },
  { date: "Apr 16, 2026", title: "icchips Introduces New Timing Module for Data Centers and 5G Networks", tag: "Product Launch" },
  { date: "Apr 10, 2026", title: "icchips Reports Fiscal Q2 2026 Financial Results", tag: "Financial" },
  { date: "Mar 28, 2026", title: "icchips Announces MASTERs 2026 Conference — August 10–13", tag: "Events" },
  { date: "Mar 15, 2026", title: "icchips Launches AI-Powered Search Across Product Portfolio", tag: "Innovation" },
  { date: "Feb 20, 2026", title: "icchips Receives Global Supplier Award from Top Automotive OEM", tag: "Awards" },
];

const tagColors: Record<string, string> = {
  "Product Launch": GREEN,
  "Financial": "#6B7280",
  "Events": "#7C3AED",
  "Innovation": "#0070BA",
  "Awards": "#D97706",
};

const mediaContacts = [
  { name: "Sarah Mitchell", role: "Global PR Director", email: "pr@icchips.com", region: "Americas" },
  { name: "Klaus Bauer", role: "PR Manager EMEA", email: "pr.emea@icchips.com", region: "Europe" },
  { name: "Lin Wei", role: "PR Manager APAC", email: "pr.apac@icchips.com", region: "Asia Pacific" },
];

export default function MediaCenterPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Media Center</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Media Center</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Press releases, media assets, videos, and contacts for journalists and media professionals.</p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <FaNewspaper size={22} />, label: "Press Releases" },
              { icon: <FaVideo size={22} />, label: "Videos & B-Roll" },
              { icon: <FaDownload size={22} />, label: "Brand Assets" },
              { icon: <FaCalendarAlt size={22} />, label: "Events Calendar" },
            ].map(item => (
              <button key={item.label} className="flex flex-col items-center gap-2 p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md transition">
                <div style={{ color: NAVY }}>{item.icon}</div>
                <span className="text-sm font-semibold" style={{ color: NAVY }}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Latest Press Releases</h2>
          <div className="flex flex-col gap-4">
            {pressReleases.map(pr => (
              <div key={pr.title} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 border border-gray-200 rounded-xl hover:shadow-md transition group gap-3">
                <div className="flex gap-4 items-start">
                  <span className="text-xs text-gray-400 flex-shrink-0 w-24">{pr.date}</span>
                  <h3 className="font-semibold text-sm group-hover:underline" style={{ color: NAVY }}>{pr.title}</h3>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs font-bold px-2 py-1 rounded-full text-white" style={{ background: tagColors[pr.tag] || NAVY }}>{pr.tag}</span>
                  <Link href="#" className="text-xs font-semibold" style={{ color: GREEN }}>Read →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contacts */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Media Contacts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaContacts.map(c => (
              <div key={c.name} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg mb-3" style={{ background: NAVY }}>
                  {c.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-bold" style={{ color: NAVY }}>{c.name}</h3>
                <p className="text-gray-400 text-sm">{c.role}</p>
                <p className="text-xs mt-1 text-gray-400">{c.region}</p>
                <a href={`mailto:${c.email}`} className="mt-3 text-sm font-semibold hover:underline block" style={{ color: GREEN }}>{c.email}</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
