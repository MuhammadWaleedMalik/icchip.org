import Link from "next/link";
import Image from "next/image";
import {
  FaMicrochip, FaMemory, FaWifi, FaBolt, FaCar, FaIndustry,
  FaHeartbeat, FaPlane, FaChevronRight, FaSearch,
} from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const productCategories = [
  {
    icon: <FaMicrochip size={32} />,
    name: "Microcontrollers",
    desc: "8, 16, and 32-bit MCUs for every application",
    count: "2,800+ devices",
    link: "/products/microcontrollers",
  },
  {
    icon: <FaMemory size={32} />,
    name: "Memory",
    desc: "Flash, EEPROM, SRAM, and DRAM solutions",
    count: "500+ devices",
    link: "/products/memory",
  },
  {
    icon: <FaWifi size={32} />,
    name: "Wireless Connectivity",
    desc: "Bluetooth, Wi-Fi, Zigbee, and LoRa modules",
    count: "300+ devices",
    link: "/products/wireless",
  },
  {
    icon: <FaBolt size={32} />,
    name: "Analog & Interface",
    desc: "Op-amps, ADCs, DACs, and interface ICs",
    count: "1,200+ devices",
    link: "/products/analog",
  },
  {
    icon: <FaMicrochip size={32} />,
    name: "FPGAs & SoCs",
    desc: "Programmable logic from low power to high density",
    count: "150+ devices",
    link: "/products/fpga",
  },
  {
    icon: <FaBolt size={32} />,
    name: "Power Management",
    desc: "Regulators, controllers, and energy harvesting",
    count: "800+ devices",
    link: "/products/power",
  },
  {
    icon: <FaMicrochip size={32} />,
    name: "Security ICs",
    desc: "Hardware security, authentication, and crypto",
    count: "120+ devices",
    link: "/products/security",
  },
  {
    icon: <FaWifi size={32} />,
    name: "Timing & Synchronisation",
    desc: "Oscillators, PLLs, and timing controllers",
    count: "200+ devices",
    link: "/products/timing",
  },
];

const markets = [
  { icon: <FaCar size={24} />, name: "Automotive", link: "/solutions/automotive" },
  { icon: <FaIndustry size={24} />, name: "Industrial", link: "/solutions/industrial" },
  { icon: <FaHeartbeat size={24} />, name: "Medical", link: "/solutions/medical" },
  { icon: <FaPlane size={24} />, name: "Aerospace & Defence", link: "/solutions/aerospace" },
  { icon: <FaWifi size={24} />, name: "Communications", link: "/solutions/communications" },
  { icon: <FaMicrochip size={24} />, name: "IoT & Consumer", link: "/solutions/iot" },
];

export default function ProductsPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* Hero */}
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Products</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Products</h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-base md:text-lg">
            Explore our comprehensive portfolio of microcontrollers, analog, memory, wireless, and security solutions.
          </p>
          {/* Search bar */}
          <div className="mt-8 flex max-w-xl">
            <input
              type="text"
              placeholder="Search by part number, keyword..."
              className="flex-1 px-4 py-3 rounded-l-lg text-sm text-gray-800 focus:outline-none"
            />
            <button className="px-5 py-3 rounded-r-lg text-white font-semibold text-sm" style={{ background: GREEN }}>
              <FaSearch />
            </button>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-14" style={{ background: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: NAVY }}>
            Product Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productCategories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.link}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col group"
              >
                <div className="mb-3" style={{ color: NAVY }}>{cat.icon}</div>
                <h3 className="font-bold text-lg mb-1 group-hover:underline" style={{ color: NAVY }}>{cat.name}</h3>
                <p className="text-gray-500 text-sm flex-grow">{cat.desc}</p>
                <span className="mt-3 text-xs font-semibold px-2 py-1 rounded-full w-fit" style={{ background: "#E8F5E9", color: GREEN }}>
                  {cat.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: NAVY }}>
            Products by Market
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {markets.map((m) => (
              <Link
                key={m.name}
                href={m.link}
                className="flex flex-col items-center text-center p-5 rounded-xl border border-gray-200 hover:shadow-lg hover:border-green-200 transition-all group"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 text-white group-hover:scale-110 transition-transform" style={{ background: NAVY }}>
                  {m.icon}
                </div>
                <span className="text-sm font-semibold" style={{ color: NAVY }}>{m.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tools CTA */}
      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Need help selecting the right product?</h2>
            <p className="text-blue-200">Use our parametric search and cross-reference tools.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/tools" className="px-6 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
              Parametric Search
            </Link>
            <Link href="/search/cross-reference" className="px-6 py-3 rounded-lg font-bold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-colors">
              Cross-Reference
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
