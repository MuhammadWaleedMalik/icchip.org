import Link from "next/link";
import { FaChevronRight, FaChartLine, FaFileAlt, FaCalendarAlt, FaDownload, FaUsers } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const financials = [
  { metric: "$5.79B", label: "FY2025 Net Sales" },
  { metric: "$2.24B", label: "FY2025 Net Income" },
  { metric: "~20,000", label: "Employees Worldwide" },
  { metric: "MCHP", label: "NASDAQ Symbol" },
];

const filings = [
  { title: "Annual Report FY2025 (Form 10-K)", date: "May 2025", type: "Annual" },
  { title: "Q3 FY2026 Earnings Release", date: "Feb 6, 2026", type: "Quarterly" },
  { title: "Q2 FY2026 Earnings Release", date: "Nov 7, 2025", type: "Quarterly" },
  { title: "Q1 FY2026 Earnings Release", date: "Aug 1, 2025", type: "Quarterly" },
  { title: "Proxy Statement FY2025", date: "Jul 2025", type: "Proxy" },
  { title: "Q4 FY2025 Earnings Release", date: "May 8, 2025", type: "Quarterly" },
];

const irContacts = [
  { name: "Eric Bjornholt", role: "Senior VP & CFO", email: "ir@icchips.com" },
  { name: "Kim Lund", role: "VP, Investor Relations", email: "ir@icchips.com" },
];

const upcomingEvents = [
  { event: "Q4 FY2026 Earnings Call", date: "May 8, 2026", time: "5:00 PM ET" },
  { event: "Annual Shareholder Meeting", date: "Aug 19, 2026", time: "10:00 AM MT" },
  { event: "Bank of America Tech Conference", date: "Jun 4, 2026", time: "TBD" },
];

export default function InvestorRelationsPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Investor Relations</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Investor Relations</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Financial results, SEC filings, investor events, and stock information for icchips Technology Inc. (NASDAQ: MCHP).</p>
        </div>
      </section>

      {/* Key Financials */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {financials.map(f => (
              <div key={f.label} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-3xl font-black mb-1" style={{ color: GREEN }}>{f.metric}</div>
                <div className="text-sm text-gray-500">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap gap-4">
            {[
              { icon: <FaChartLine />, label: "Stock Quote" },
              { icon: <FaFileAlt />, label: "SEC Filings" },
              { icon: <FaCalendarAlt />, label: "Investor Events" },
              { icon: <FaDownload />, label: "Annual Reports" },
              { icon: <FaUsers />, label: "Governance" },
            ].map(item => (
              <button key={item.label} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm font-semibold hover:shadow-md transition" style={{ color: NAVY }}>
                <span style={{ color: GREEN }}>{item.icon}</span> {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filings & Events */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Filings */}
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ color: NAVY }}>Recent Filings</h2>
              <div className="flex flex-col gap-3">
                {filings.map(f => (
                  <div key={f.title} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:shadow-md transition group">
                    <div>
                      <h3 className="font-semibold text-sm group-hover:underline" style={{ color: NAVY }}>{f.title}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">{f.date} · {f.type}</p>
                    </div>
                    <Link href="#" className="flex items-center gap-1 text-xs font-semibold flex-shrink-0 ml-4" style={{ color: GREEN }}>
                      <FaDownload size={11} /> Download
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Events & Contacts */}
            <div className="flex flex-col gap-10">
              <div>
                <h2 className="text-2xl font-bold mb-6" style={{ color: NAVY }}>Upcoming Events</h2>
                <div className="flex flex-col gap-3">
                  {upcomingEvents.map(e => (
                    <div key={e.event} className="flex gap-4 p-4 border border-gray-200 rounded-xl hover:shadow-md transition">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white flex-shrink-0" style={{ background: GREEN }}>
                        <FaCalendarAlt size={16} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm" style={{ color: NAVY }}>{e.event}</h3>
                        <p className="text-xs text-gray-400">{e.date} · {e.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold mb-4" style={{ color: NAVY }}>IR Contacts</h2>
                {irContacts.map(c => (
                  <div key={c.name} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl mb-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: NAVY }}>
                      {c.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-bold text-sm" style={{ color: NAVY }}>{c.name}</p>
                      <p className="text-gray-400 text-xs">{c.role}</p>
                      <a href={`mailto:${c.email}`} className="text-xs font-semibold" style={{ color: GREEN }}>{c.email}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
