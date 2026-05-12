"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaSearch, FaFilter, FaDownload, FaTimes } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const families = ["All", "PIC18", "PIC32", "dsPIC33", "SAM D", "SAM E", "AVR", "PolarFire FPGA", "WFI32 Wi-Fi"];
const packages = ["All", "DIP", "SOIC", "TQFP", "QFN", "BGA", "VQFN"];
const voltages = ["All", "1.8V", "3.3V", "5V", "3.3-5V", "1.8-3.6V"];
const flashOptions = ["All", "≤32 KB", "64 KB", "128 KB", "256 KB", "512 KB", "≥1 MB"];
const pinOptions = ["All", "8-pin", "14-pin", "20-pin", "28-pin", "44-pin", "64-pin", "100-pin", "≥128-pin"];

const allProducts = [
  { pn: "PIC18F57Q43-I/PT", family: "PIC18", flash: "128 KB", ram: "8 KB", pins: "44-pin", voltage: "1.8-5.5V", package: "TQFP", price: "$2.45", temp: "-40 to 125°C" },
  { pn: "PIC32CM5164LS60100-I/AI", family: "PIC32", flash: "512 KB", ram: "64 KB", pins: "100-pin", voltage: "1.8-3.6V", package: "TQFP", price: "$4.20", temp: "-40 to 85°C" },
  { pn: "dsPIC33CK256MP508-I/PT", family: "dsPIC33", flash: "256 KB", ram: "24 KB", pins: "64-pin", voltage: "3.0-3.6V", package: "TQFP", price: "$3.75", temp: "-40 to 125°C" },
  { pn: "ATSAMD21G18A-MU", family: "SAM D", flash: "256 KB", ram: "32 KB", pins: "48-pin", voltage: "1.62-3.63V", package: "QFN", price: "$2.88", temp: "-40 to 85°C" },
  { pn: "PIC18F26Q71-I/SO", family: "PIC18", flash: "64 KB", ram: "4 KB", pins: "28-pin", voltage: "1.8-5.5V", package: "SOIC", price: "$1.65", temp: "-40 to 125°C" },
  { pn: "WFI32E01PC-I/RM", family: "WFI32 Wi-Fi", flash: "1 MB", ram: "256 KB", pins: "20-pin", voltage: "3.3V", package: "QFN", price: "$6.50", temp: "-40 to 85°C" },
  { pn: "PIC18F47Q10-I/PT", family: "PIC18", flash: "128 KB", ram: "8 KB", pins: "44-pin", voltage: "1.8-5.5V", package: "TQFP", price: "$2.10", temp: "-40 to 125°C" },
  { pn: "ATSAME54P20A-AU", family: "SAM E", flash: "1 MB", ram: "256 KB", pins: "128-pin", voltage: "1.71-3.6V", package: "TQFP", price: "$7.25", temp: "-40 to 85°C" },
  { pn: "PIC32MX274F256D-I/PT", family: "PIC32", flash: "256 KB", ram: "64 KB", pins: "44-pin", voltage: "2.3-3.6V", package: "TQFP", price: "$3.10", temp: "-40 to 85°C" },
  { pn: "AVR128DA48-I/PT", family: "AVR", flash: "128 KB", ram: "16 KB", pins: "48-pin", voltage: "1.8-5.5V", package: "TQFP", price: "$1.95", temp: "-40 to 105°C" },
  { pn: "PIC18F16Q40-I/SS", family: "PIC18", flash: "32 KB", ram: "2 KB", pins: "20-pin", voltage: "1.8-5.5V", package: "SOIC", price: "$0.98", temp: "-40 to 125°C" },
  { pn: "dsPIC33CH512MP508-I/PT", family: "dsPIC33", flash: "512 KB", ram: "48 KB", pins: "64-pin", voltage: "3.0-3.6V", package: "TQFP", price: "$5.40", temp: "-40 to 125°C" },
];

export default function ParametricSearchPage() {
  const [family, setFamily] = useState("All");
  const [pkg, setPkg] = useState("All");
  const [volt, setVolt] = useState("All");
  const [flash, setFlash] = useState("All");
  const [pinCount, setPinCount] = useState("All");
  const [search, setSearch] = useState("");
  const [compare, setCompare] = useState<string[]>([]);

  const toggleCompare = (pn: string) => {
    setCompare(prev => prev.includes(pn) ? prev.filter(p => p !== pn) : prev.length < 4 ? [...prev, pn] : prev);
  };

  const filtered = allProducts.filter(p => {
    const matchFamily = family === "All" || p.family === family;
    const matchPkg = pkg === "All" || p.package === pkg;
    const matchVolt = volt === "All" || p.voltage.includes(volt.replace("V", ""));
    const matchSearch = p.pn.toLowerCase().includes(search.toLowerCase()) || p.family.toLowerCase().includes(search.toLowerCase());
    return matchFamily && matchPkg && matchVolt && matchSearch;
  });

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Parametric Search</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Parametric Search</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Filter across 125,000+ products by flash, RAM, package, voltage, pin count, and more to find your perfect part.</p>
          <div className="mt-6 flex max-w-xl">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input value={search} onChange={e => setSearch(e.target.value)} type="text" placeholder="Search by part number or family..." className="w-full pl-9 pr-4 py-3 rounded-l-lg text-sm text-gray-800 focus:outline-none" />
            </div>
            <button className="px-5 py-3 rounded-r-lg text-white font-semibold text-sm" style={{ background: GREEN }}>Search</button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Filter Row */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <FaFilter size={14} style={{ color: NAVY }} />
            <span className="font-bold text-sm" style={{ color: NAVY }}>Filters</span>
            <button onClick={() => { setFamily("All"); setPkg("All"); setVolt("All"); setFlash("All"); setPinCount("All"); setSearch(""); }}
              className="ml-auto text-xs font-semibold flex items-center gap-1 text-gray-400 hover:text-gray-600 transition">
              <FaTimes size={10} /> Clear All
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: "Product Family", val: family, set: setFamily, opts: families },
              { label: "Package", val: pkg, set: setPkg, opts: packages },
              { label: "Voltage", val: volt, set: setVolt, opts: voltages },
              { label: "Flash Size", val: flash, set: setFlash, opts: flashOptions },
              { label: "Pin Count", val: pinCount, set: setPinCount, opts: pinOptions },
            ].map(f => (
              <div key={f.label}>
                <label className="block text-xs font-semibold text-gray-500 mb-1">{f.label}</label>
                <select value={f.val} onChange={e => f.set(e.target.value)} className="w-full border border-gray-300 rounded-lg px-2 py-2 text-xs focus:outline-none">
                  {f.opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Compare bar */}
        {compare.length > 0 && (
          <div className="flex items-center gap-3 mb-4 p-3 rounded-xl text-sm" style={{ background: "#E8F5E9" }}>
            <span className="font-semibold text-sm" style={{ color: NAVY }}>{compare.length} selected for comparison:</span>
            {compare.map(pn => (
              <span key={pn} className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-mono bg-white border border-gray-200">
                {pn} <button onClick={() => toggleCompare(pn)} className="ml-1 text-gray-400 hover:text-red-500"><FaTimes size={10} /></button>
              </span>
            ))}
            <button className="ml-auto px-4 py-1.5 rounded-lg text-xs font-bold text-white" style={{ background: NAVY }}>Compare →</button>
          </div>
        )}

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500"><strong style={{ color: NAVY }}>{filtered.length}</strong> products found</p>
          <button className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
            <FaDownload size={11} /> Export CSV
          </button>
        </div>

        {/* Results Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: NAVY }}>
                {["Compare", "Part Number", "Family", "Flash", "RAM", "Pins", "Voltage", "Package", "Temp", "Price", ""].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-white text-xs font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={p.pn} className={`border-b border-gray-100 hover:bg-blue-50 transition ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={compare.includes(p.pn)} onChange={() => toggleCompare(p.pn)} className="rounded" />
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold text-xs" style={{ color: NAVY }}>{p.pn}</td>
                  <td className="px-4 py-3 text-xs">{p.family}</td>
                  <td className="px-4 py-3 text-xs">{p.flash}</td>
                  <td className="px-4 py-3 text-xs">{p.ram}</td>
                  <td className="px-4 py-3 text-xs">{p.pins}</td>
                  <td className="px-4 py-3 text-xs">{p.voltage}</td>
                  <td className="px-4 py-3 text-xs">{p.package}</td>
                  <td className="px-4 py-3 text-xs">{p.temp}</td>
                  <td className="px-4 py-3 text-xs font-bold" style={{ color: GREEN }}>{p.price}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/products/${p.pn}`} className="text-xs font-semibold whitespace-nowrap hover:underline" style={{ color: NAVY }}>Details</Link>
                      <button className="text-xs font-semibold px-2 py-1 rounded text-white whitespace-nowrap" style={{ background: GREEN }}>Buy</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-gray-400">No products match your current filters.</div>
          )}
        </div>
      </div>
    </div>
  );
}
