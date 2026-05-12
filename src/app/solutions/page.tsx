import Link from "next/link";
import {
  FaCar, FaIndustry, FaHeartbeat, FaPlane, FaWifi, FaMicrochip,
  FaHome, FaBolt, FaChevronRight,
} from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const solutions = [
  {
    icon: <FaCar size={36} />,
    name: "Automotive",
    desc: "AUTOSAR-ready MCUs, LIN/CAN transceivers, ADAS, and functional safety solutions for next-generation vehicles.",
    features: ["Functional Safety (ISO 26262)", "AUTOSAR Compatible", "AEC-Q100 Qualified", "CAN FD & LIN"],
    link: "/solutions/automotive",
    color: "#1a73e8",
  },
  {
    icon: <FaIndustry size={36} />,
    name: "Industrial",
    desc: "Rugged, long-lifecycle MCUs, motor control, power management, and wired/wireless connectivity for IIoT.",
    features: ["Motor Control", "IO-Link & Modbus", "Functional Safety", "Long Lifecycle"],
    link: "/solutions/industrial",
    color: "#E65100",
  },
  {
    icon: <FaHeartbeat size={36} />,
    name: "Medical",
    desc: "Low-power, high-precision analog and mixed-signal devices meeting IEC 60601 for medical instruments.",
    features: ["IEC 60601 Ready", "Ultra-Low Power", "High-Precision ADC", "FDA Support"],
    link: "/solutions/medical",
    color: "#C62828",
  },
  {
    icon: <FaPlane size={36} />,
    name: "Aerospace & Defence",
    desc: "Radiation-tolerant FPGAs, MCUs, and power management for demanding avionics and defence systems.",
    features: ["Rad-Hard Devices", "DO-254 / DO-178", "MIL-SPEC Qualified", "Secure Boot"],
    link: "/solutions/aerospace",
    color: "#37474F",
  },
  {
    icon: <FaWifi size={36} />,
    name: "Communications",
    desc: "High-speed networking, timing, and synchronisation ICs for 5G, data centres, and optical transport.",
    features: ["5G & O-RAN", "IEEE 1588 PTP", "Optical Networking", "PCIe & Ethernet"],
    link: "/solutions/communications",
    color: "#6A1B9A",
  },
  {
    icon: <FaMicrochip size={36} />,
    name: "IoT & Consumer",
    desc: "Secure, energy-efficient wireless SoCs for smart home, wearables, and connected consumer products.",
    features: ["Matter & Thread", "BLE 5.3", "Wi-Fi 6", "TrustZone Security"],
    link: "/solutions/iot",
    color: "#00695C",
  },
  {
    icon: <FaHome size={36} />,
    name: "Smart Home & Building",
    desc: "Energy management, lighting control, and building automation with best-in-class wireless stacks.",
    features: ["Zigbee & Z-Wave", "Energy Metering", "HVAC Control", "Smart Lighting"],
    link: "/solutions/smart-home",
    color: "#F57F17",
  },
  {
    icon: <FaBolt size={36} />,
    name: "Energy & Power",
    desc: "Grid-tied inverters, solar converters, battery management, and EV charging solutions.",
    features: ["Grid-Tied Inverters", "Battery BMS", "EV Charging", "Smart Metering"],
    link: "/solutions/energy",
    color: "#2E7D32",
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* Hero */}
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Solutions</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Solutions</h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-base md:text-lg">
            End-to-end solutions for every market vertical — from automotive and industrial to IoT and aerospace.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-14" style={{ background: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: NAVY }}>
            Solutions by Market
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {solutions.map((sol) => (
              <Link
                key={sol.name}
                href={sol.link}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 flex gap-5 group"
              >
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-white"
                  style={{ background: sol.color }}
                >
                  {sol.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 group-hover:underline" style={{ color: NAVY }}>{sol.name}</h3>
                  <p className="text-gray-500 text-sm mb-3">{sol.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {sol.features.map((f) => (
                      <span key={f} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">{f}</span>
                    ))}
                  </div>
                </div>
                <FaChevronRight size={16} className="flex-shrink-0 mt-1 text-gray-300 group-hover:text-gray-600 transition-colors self-center" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Not sure which solution fits?</h2>
          <p className="text-blue-200 mb-6">Our application engineers are ready to help you select the right products.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/support" className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
              Talk to an Engineer
            </Link>
            <Link href="/products" className="px-8 py-3 rounded-lg font-bold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-colors">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
