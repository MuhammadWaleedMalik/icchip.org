import Link from "next/link";
import { FaChevronRight, FaDownload, FaMicrochip, FaWifi, FaBolt, FaCar, FaIndustry, FaHeartbeat } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const designs = [
  { id: 1, title: "USB-C PD 3.1 Sink Controller (100W)", category: "Power", mcu: "PIC32CM LS60", complexity: "Advanced", downloads: "3.2K", icon: <FaBolt size={24} />, color: "#F59E0B" },
  { id: 2, title: "BLE 5.3 Smart Sensor Node with Low-Power RTOS", category: "Wireless/IoT", mcu: "PIC32WM BZ3", complexity: "Intermediate", downloads: "5.1K", icon: <FaWifi size={24} />, color: "#6DB341" },
  { id: 3, title: "Automotive LIN Slave Node with Diagnostics", category: "Automotive", mcu: "PIC18F56Q71", complexity: "Intermediate", downloads: "2.4K", icon: <FaCar size={24} />, color: "#1C355E" },
  { id: 4, title: "3-Phase PMSM Motor Drive with FOC Algorithm", category: "Motor Control", mcu: "dsPIC33CK256MP508", complexity: "Advanced", downloads: "8.7K", icon: <FaMicrochip size={24} />, color: "#7C3AED" },
  { id: 5, title: "Industrial Modbus RTU Slave over RS-485", category: "Industrial", mcu: "PIC18F57Q43", complexity: "Beginner", downloads: "12.3K", icon: <FaIndustry size={24} />, color: "#D97706" },
  { id: 6, title: "ECG / Pulse-Oximeter Signal Chain", category: "Medical", mcu: "PIC32CM LS00", complexity: "Advanced", downloads: "1.9K", icon: <FaHeartbeat size={24} />, color: "#DC2626" },
  { id: 7, title: "Smart Energy Meter with Tamper Detection", category: "Energy", mcu: "SAMD21", complexity: "Intermediate", downloads: "4.5K", icon: <FaBolt size={24} />, color: "#059669" },
  { id: 8, title: "Secure OTA Firmware Update over BLE", category: "Wireless/IoT", mcu: "WFI32E01", complexity: "Advanced", downloads: "6.2K", icon: <FaWifi size={24} />, color: "#0070BA" },
];

const complexityColors: Record<string, string> = { Beginner: "#059669", Intermediate: "#D97706", Advanced: "#DC2626" };

export default function ReferenceDesignsPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Reference Designs</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Reference Designs</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Production-ready reference designs with full schematics, firmware, BOM, and documentation to accelerate your project.</p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-3 gap-6">
          {[["800+", "Reference Designs"], ["50+", "Application Categories"], ["Free", "Download All"]].map(([v, l]) => (
            <div key={l} className="text-center">
              <div className="text-2xl font-black" style={{ color: GREEN }}>{v}</div>
              <div className="text-xs text-gray-500 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Designs */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Featured Reference Designs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {designs.map(d => (
              <div key={d.id} className="flex gap-4 p-5 rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ background: d.color }}>
                  {d.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm mb-1 group-hover:underline cursor-pointer" style={{ color: NAVY }}>{d.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{d.category}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{d.mcu}</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: complexityColors[d.complexity] }}>{d.complexity}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <FaDownload size={10} /> {d.downloads} downloads
                  </div>
                </div>
                <Link href={`/reference-designs/${d.id}`} className="flex-shrink-0 self-center px-4 py-2 rounded-lg border-2 text-xs font-bold hover:text-white hover:bg-[#1C355E] transition" style={{ borderColor: NAVY, color: NAVY }}>
                  Download
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="#" className="px-8 py-3 rounded-lg font-bold text-white inline-block transition-transform hover:scale-105" style={{ background: GREEN }}>
              Browse All 800+ Designs
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Can't find the right reference design?</h2>
          <p className="text-blue-200 mb-6">Our application engineers can help you adapt an existing design or create a custom reference.</p>
          <Link href="/support" className="px-8 py-3 rounded-lg font-bold text-white inline-block transition-transform hover:scale-105" style={{ background: GREEN }}>
            Request Custom Design Help
          </Link>
        </div>
      </section>
    </div>
  );
}
