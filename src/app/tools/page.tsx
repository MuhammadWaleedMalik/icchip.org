import Link from "next/link";
import {
  FaCode, FaDesktop, FaSearch, FaCalculator, FaDownload,
  FaMicrochip, FaChevronRight, FaFlask, FaSync, FaTools,
} from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const toolGroups = [
  {
    heading: "Development & IDE",
    tools: [
      {
        icon: <FaCode size={28} />,
        name: "MPLAB® X IDE",
        desc: "The free, open-source IDE for all icchips MCUs and DSPs. Supports Windows, macOS, Linux.",
        link: "/tools/mplab-x",
        badge: "Free Download",
      },
      {
        icon: <FaDesktop size={28} />,
        name: "MPLAB® Harmony",
        desc: "Flexible, interoperable firmware and driver framework for 32-bit PIC® and SAM devices.",
        link: "/tools/mplab-harmony",
        badge: "Free",
      },
      {
        icon: <FaCode size={28} />,
        name: "MPLAB® Code Configurator",
        desc: "Graphical code generator for peripherals, middleware, and RTOS — zero hand-coding required.",
        link: "/tools/mcc",
        badge: "Plugin",
      },
    ],
  },
  {
    heading: "Parametric Search & Selection",
    tools: [
      {
        icon: <FaSearch size={28} />,
        name: "Parametric Product Search",
        desc: "Filter thousands of parts by voltage, temperature, package, and hundreds of other specs.",
        link: "/tools/parametric-search",
        badge: "Online Tool",
      },
      {
        icon: <FaSync size={28} />,
        name: "Cross-Reference Search",
        desc: "Find icchips equivalents for competitor parts in seconds.",
        link: "/search/cross-reference",
        badge: "Online Tool",
      },
      {
        icon: <FaMicrochip size={28} />,
        name: "Device Selector",
        desc: "Answer a few questions about your design and get a recommended shortlist of devices.",
        link: "/tools/device-selector",
        badge: "Online Tool",
      },
    ],
  },
  {
    heading: "Simulation & Calculation",
    tools: [
      {
        icon: <FaCalculator size={28} />,
        name: "Power Design Tools",
        desc: "Simulate and optimise power supply designs for regulators, converters, and battery chargers.",
        link: "/tools/power-designer",
        badge: "Online Tool",
      },
      {
        icon: <FaFlask size={28} />,
        name: "SPICE Simulator",
        desc: "Simulate analog and mixed-signal designs using SPICE models for all icchips analog ICs.",
        link: "/tools/spice",
        badge: "Free Download",
      },
      {
        icon: <FaCalculator size={28} />,
        name: "BOM & Cost Estimator",
        desc: "Estimate your bill of materials cost in real time as you configure your design.",
        link: "/tools/bom-estimator",
        badge: "Online Tool",
      },
    ],
  },
  {
    heading: "Downloads & Libraries",
    tools: [
      {
        icon: <FaDownload size={28} />,
        name: "Drivers & Firmware",
        desc: "Download the latest device drivers, firmware libraries, and protocol stacks.",
        link: "/tools/downloads",
        badge: "Free",
      },
      {
        icon: <FaTools size={28} />,
        name: "Dev Kits & Hardware Tools",
        desc: "Browse evaluation kits, debuggers, programmers, and development boards.",
        link: "/products/dev-tools",
        badge: "Shop",
      },
      {
        icon: <FaDownload size={28} />,
        name: "PACKS & Content Manager",
        desc: "Manage device packs and content directly from inside MPLAB® X IDE.",
        link: "/tools/content-manager",
        badge: "Plugin",
      },
    ],
  },
];

export default function ToolsPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* Hero */}
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Tools</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Tools</h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-base md:text-lg">
            Powerful development tools, IDEs, simulators, and selection utilities to accelerate your design cycle.
          </p>
        </div>
      </section>

      {/* Tool Groups */}
      <div className="py-14" style={{ background: "#F5F5F5" }}>
        {toolGroups.map((group, gi) => (
          <div key={group.heading} className={`${gi % 2 === 0 ? "bg-gray-50" : "bg-white"} py-10`}>
            <div className="max-w-7xl mx-auto px-4 md:px-8">
              <h2 className="text-xl md:text-2xl font-bold mb-6" style={{ color: NAVY }}>
                {group.heading}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.tools.map((tool) => (
                  <Link
                    key={tool.name}
                    href={tool.link}
                    className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div style={{ color: NAVY }}>{tool.icon}</div>
                      <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ background: "#E8F5E9", color: GREEN }}>
                        {tool.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-2 group-hover:underline" style={{ color: NAVY }}>{tool.name}</h3>
                    <p className="text-gray-500 text-sm flex-grow">{tool.desc}</p>
                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all" style={{ color: GREEN }}>
                      Learn More <FaChevronRight size={11} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Can't find the right tool?</h2>
          <p className="text-blue-200 mb-6">Our support team can point you to the exact resource you need.</p>
          <Link href="/support" className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105 inline-block" style={{ background: GREEN }}>
            Contact Support
          </Link>
        </div>
      </section>
    </div>
  );
}
