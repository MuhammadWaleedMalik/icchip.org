import Link from "next/link";
import {
  FaBook, FaFileAlt, FaVideo, FaNewspaper, FaBlog, FaPodcast,
  FaGithub, FaChevronRight, FaDatabase, FaMicrochip,
} from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const resourceSections = [
  {
    heading: "Documentation",
    items: [
      { icon: <FaBook size={24} />, title: "Datasheets", desc: "Complete electrical specifications and application notes for every device.", link: "/resources/datasheets" },
      { icon: <FaFileAlt size={24} />, title: "Application Notes", desc: "Expert guidance and design examples from our engineering team.", link: "/resources/app-notes" },
      { icon: <FaFileAlt size={24} />, title: "Reference Manuals", desc: "In-depth hardware and peripheral reference documentation.", link: "/resources/manuals" },
      { icon: <FaDatabase size={24} />, title: "SPICE Models", desc: "Simulation models for analog and mixed-signal ICs.", link: "/resources/spice" },
    ],
  },
  {
    heading: "Videos & Webinars",
    items: [
      { icon: <FaVideo size={24} />, title: "Product Videos", desc: "Quick overviews, demos, and deep-dive technical videos.", link: "/resources/videos" },
      { icon: <FaVideo size={24} />, title: "On-Demand Webinars", desc: "Watch recorded training sessions and product launches.", link: "/resources/webinars" },
      { icon: <FaVideo size={24} />, title: "How-To Guides", desc: "Step-by-step video tutorials for common design challenges.", link: "/resources/how-to" },
      { icon: <FaMicrochip size={24} />, title: "Virtual Events", desc: "Register for upcoming online conferences and technical summits.", link: "/resources/events" },
    ],
  },
  {
    heading: "News & Blog",
    items: [
      { icon: <FaNewspaper size={24} />, title: "Press Releases", desc: "Official announcements, new product launches, and company news.", link: "/resources/press" },
      { icon: <FaBlog size={24} />, title: "Engineering Blog", desc: "Technical insights, design tips, and opinion pieces from our engineers.", link: "/resources/blog" },
      { icon: <FaPodcast size={24} />, title: "Podcast", desc: "Listen to industry experts discuss embedded design trends and challenges.", link: "/resources/podcast" },
      { icon: <FaNewspaper size={24} />, title: "Newsletter", desc: "Subscribe to our monthly digest of product news and tech content.", link: "/resources/newsletter" },
    ],
  },
  {
    heading: "Developer Resources",
    items: [
      { icon: <FaGithub size={24} />, title: "GitHub Repositories", desc: "Open-source firmware, drivers, and code examples on GitHub.", link: "https://github.com", external: true },
      { icon: <FaBook size={24} />, title: "Developer Wiki", desc: "Community-maintained technical knowledge base and tutorials.", link: "/resources/wiki" },
      { icon: <FaFileAlt size={24} />, title: "Errata & Revisions", desc: "Stay up to date on known issues and silicon errata for all devices.", link: "/resources/errata" },
      { icon: <FaDatabase size={24} />, title: "CAD Models & Symbols", desc: "Download PCB footprints, 3D models, and schematic symbols.", link: "/resources/cad" },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* Hero */}
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Resources</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Resources</h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-base md:text-lg">
            Datasheets, application notes, videos, developer tools, and everything you need to bring your design to life.
          </p>
        </div>
      </section>

      {/* Resource Sections */}
      {resourceSections.map((section, si) => (
        <section key={section.heading} className={`py-12 ${si % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-xl md:text-2xl font-bold mb-6" style={{ color: NAVY }}>{section.heading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {section.items.map((item) => (
                <Link
                  key={item.title}
                  href={item.link}
                  target={(item as any).external ? "_blank" : undefined}
                  rel={(item as any).external ? "noopener noreferrer" : undefined}
                  className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-lg hover:border-blue-100 transition-all duration-300 flex flex-col gap-3 group"
                >
                  <div style={{ color: NAVY }}>{item.icon}</div>
                  <h3 className="font-bold text-base group-hover:underline" style={{ color: NAVY }}>{item.title}</h3>
                  <p className="text-gray-500 text-sm flex-grow">{item.desc}</p>
                  <div className="flex items-center gap-1 text-sm font-semibold mt-2" style={{ color: GREEN }}>
                    View <FaChevronRight size={10} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Looking for something specific?</h2>
          <p className="text-blue-200 mb-6">Use our AI-powered search to find exactly what you need.</p>
          <Link href="/" className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105 inline-block" style={{ background: GREEN }}>
            Search Resources
          </Link>
        </div>
      </section>
    </div>
  );
}
