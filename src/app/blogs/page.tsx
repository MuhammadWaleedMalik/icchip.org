"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaSearch, FaTag, FaClock, FaUser, FaArrowRight } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const categories = ["All", "Engineering", "Products", "Innovation", "Industry News", "Events", "How-To"];

const posts = [
  {
    id: 1, category: "Products", title: "Introducing the PIC18-Q71 Family: Ultra-Low Power MCUs with On-Board Op-Amps",
    excerpt: "The new PIC18-Q71 family integrates op-amps, DACs, and a 12-bit ADC into a compact 8-bit MCU, reducing BOM cost and board space for edge sensing applications.",
    author: "Alex Torres", date: "Apr 24, 2026", readTime: "5 min read", image: null,
  },
  {
    id: 2, category: "Engineering", title: "Motor Control Without the Hassle: Using MPLAB® Drive to Get Running in Minutes",
    excerpt: "MPLAB® Drive abstracts the complexity of motor control tuning. In this post we show how to go from zero to spinning a BLDC motor in under 30 minutes.",
    author: "Priya Nair", date: "Apr 18, 2026", readTime: "8 min read", image: null,
  },
  {
    id: 3, category: "Innovation", title: "Post-Quantum Cryptography: Why Your Embedded Design Needs to Prepare Now",
    excerpt: "With NIST finalising its PQC standards, embedded systems must evolve. We explain what this means for your hardware security architecture.",
    author: "Marcus Lee", date: "Apr 12, 2026", readTime: "10 min read", image: null,
  },
  {
    id: 4, category: "How-To", title: "How to Implement USB-C PD 3.1 on a PIC32CM LS60",
    excerpt: "Step-by-step guide to implementing USB Power Delivery 3.1 with EPR voltages up to 48V using the PIC32CM LS60 microcontroller and MPLAB® Harmony 3.",
    author: "Sam Okafor", date: "Apr 5, 2026", readTime: "12 min read", image: null,
  },
  {
    id: 5, category: "Events", title: "MASTERs 2026 — What to Expect at This Year's Conference",
    excerpt: "Join thousands of engineers in Phoenix this August for 3 days of hands-on labs, technical sessions, and networking with icchips engineers.",
    author: "Editorial Team", date: "Mar 28, 2026", readTime: "4 min read", image: null,
  },
  {
    id: 6, category: "Industry News", title: "icchips Joins RISC-V International as a Premier Member",
    excerpt: "Reaffirming our commitment to the open RISC-V ecosystem, icchips joins RISC-V International at the Premier membership level.",
    author: "Editorial Team", date: "Mar 20, 2026", readTime: "3 min read", image: null,
  },
];

const catColors: Record<string, string> = {
  Engineering: "#0070BA", Products: GREEN, Innovation: "#7C3AED",
  "Industry News": "#6B7280", Events: "#D97706", "How-To": "#059669",
};

export default function BlogsPage() {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = posts.filter(p =>
    (cat === "All" || p.category === cat) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Blogs</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Engineering Blog</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Technical articles, product announcements, how-to guides, and industry news from the icchips engineering team.</p>
          <div className="mt-6 flex max-w-lg">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input value={search} onChange={e => setSearch(e.target.value)} type="text" placeholder="Search articles..." className="w-full pl-9 pr-4 py-3 rounded-l-lg text-sm text-gray-800 focus:outline-none" />
            </div>
            <button className="px-5 py-3 rounded-r-lg text-white font-semibold text-sm" style={{ background: GREEN }}>Search</button>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition ${cat === c ? "text-white border-transparent" : "border-gray-300 text-gray-600 hover:border-gray-400"}`}
                style={cat === c ? { background: NAVY } : {}}>
                {c}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map(post => (
              <article key={post.id} className="bg-white rounded-2xl border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col group overflow-hidden">
                {/* Image placeholder */}
                <div className="w-full h-44 flex items-center justify-center" style={{ background: `${catColors[post.category] || NAVY}22` }}>
                  <span className="text-5xl">📝</span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: catColors[post.category] || NAVY }}>{post.category}</span>
                  </div>
                  <h2 className="font-bold text-lg mb-3 leading-snug group-hover:underline cursor-pointer" style={{ color: NAVY }}>{post.title}</h2>
                  <p className="text-gray-500 text-sm flex-grow line-clamp-3">{post.excerpt}</p>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><FaUser size={10} /> {post.author}</span>
                      <span className="flex items-center gap-1"><FaClock size={10} /> {post.readTime}</span>
                    </div>
                    <Link href={`/blogs/${post.id}`} className="flex items-center gap-1 text-xs font-semibold" style={{ color: GREEN }}>
                      Read <FaArrowRight size={10} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && <p className="text-center text-gray-400 py-16">No articles match your search.</p>}

          <div className="mt-10 text-center">
            <button className="px-8 py-3 rounded-lg font-bold border-2 text-sm transition-colors hover:text-white" style={{ borderColor: NAVY, color: NAVY, background: "transparent" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = NAVY; (e.currentTarget as HTMLElement).style.color = "white"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = NAVY; }}>
              Load More Articles
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
