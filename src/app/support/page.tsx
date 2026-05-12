"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaComments, FaTicketAlt, FaPhone, FaSearch, FaFileAlt,
  FaCheckCircle, FaTools, FaShoppingCart, FaFlask, FaBuilding,
  FaChevronRight, FaExternalLinkAlt, FaShieldAlt, FaBell,
  FaClipboardList, FaGraduationCap, FaUsers, FaQuestionCircle,
  FaEnvelope, FaGlobe, FaBook, FaMicrochip, FaChevronDown,
} from "react-icons/fa";

// ── colour tokens ────────────────────────────────────────────────
const NAVY = "#1C355E";
const GREEN = "#6DB341";
const LIGHT_GRAY = "#F5F5F5";

// ── data ─────────────────────────────────────────────────────────

const techSupportCards = [
  {
    icon: <FaTicketAlt size={28} />,
    title: "Technical Support Portal",
    description:
      "Create, manage and track your technical support cases online.",
    link: "/support/portal",
    cta: "Go to Support Portal",
  },
  {
    icon: <FaTools size={28} />,
    title: "MicroCHECK Design Services",
    description:
      "Professional hardware and software design-check services for FPGAs and MCUs.",
    link: "/support/microcheck",
    cta: "Learn More",
  },
  {
    icon: <FaSearch size={28} />,
    title: "Knowledge Base",
    description:
      "Search thousands of articles, FAQs and technical notes to self-solve quickly.",
    link: "/support/knowledge-base",
    cta: "Search Articles",
  },
  {
    icon: <FaFileAlt size={28} />,
    title: "Secure Document Request",
    description:
      "Request access to confidential design documents via our secure portal.",
    link: "/support/documents",
    cta: "Request Documents",
  },
  {
    icon: <FaBuilding size={28} />,
    title: "Professional Services",
    description:
      "Work with certified design partners for embedded systems expertise.",
    link: "/support/professional-services",
    cta: "Find a Partner",
  },
  {
    icon: <FaCheckCircle size={28} />,
    title: "Design Check",
    description:
      "Submit your design for an expert review and get actionable recommendations.",
    link: "/support/design-check",
    cta: "Submit Design",
  },
];

const purchaseSupportCards = [
  {
    icon: <FaMicrochip size={28} />,
    title: "Product Selection",
    description:
      "Use parametric search and device selectors to find the right part for your application.",
    link: "/products",
    cta: "Browse Products",
  },
  {
    icon: <FaFlask size={28} />,
    title: "Samples",
    description:
      "Request free samples of Microchip products for evaluation and prototyping.",
    link: "/purchase/samples",
    cta: "Request Samples",
  },
  {
    icon: <FaSearch size={28} />,
    title: "Cross-Reference Search",
    description:
      "Find icchips equivalents for competitor parts using our cross-reference tool.",
    link: "/search/cross-reference",
    cta: "Start Cross-Reference",
  },
  {
    icon: <FaGlobe size={28} />,
    title: "Distribution Directory",
    description:
      "Locate authorised distributors and sales offices worldwide.",
    link: "/purchase/distributors",
    cta: "Find a Distributor",
  },
  {
    icon: <FaShoppingCart size={28} />,
    title: "Procurement Services",
    description:
      "Streamline purchasing with direct e-commerce, API ordering, and volume pricing.",
    link: "/purchase",
    cta: "Shop Now",
  },
  {
    icon: <FaTools size={28} />,
    title: "Dev Tool Replacement",
    description:
      "Enquire about replacement services for development tools still under warranty.",
    link: "/support/dev-tools",
    cta: "Learn More",
  },
];

const qualityItems = [
  {
    icon: <FaShieldAlt size={22} />,
    title: "RoHS / REACH / Material Declarations",
    description: "Access environmental compliance documentation for all products.",
    link: "/support/quality/rohs",
  },
  {
    icon: <FaBell size={22} />,
    title: "Product Change Notifications (PCNs)",
    description: "Stay informed about product changes, discontinuations, and alternatives.",
    link: "/support/quality/pcn",
  },
  {
    icon: <FaClipboardList size={22} />,
    title: "End-of-Life (EOL) Policy",
    description: "Review our product longevity commitments and EOL procedures.",
    link: "/support/quality/eol",
  },
  {
    icon: <FaFileAlt size={22} />,
    title: "Package Drawings & Specifications",
    description: "Download detailed mechanical drawings and package data for all parts.",
    link: "/support/quality/packages",
  },
  {
    icon: <FaCheckCircle size={22} />,
    title: "Qualification Summaries & Reliability",
    description: "Access MTBF, FIT rate, and qualification test summaries.",
    link: "/support/quality/reliability",
  },
  {
    icon: <FaGlobe size={22} />,
    title: "Export Control & CCATS",
    description: "Download export classification data and CCATS letters.",
    link: "/support/quality/export",
  },
];

const selfServiceLinks = [
  { icon: <FaUsers size={22} />, title: "Community Forums", desc: "Discuss designs, share code, and get peer help.", link: "/support/forums" },
  { icon: <FaGraduationCap size={22} />, title: "icchips University", desc: "Free and paid online courses and certifications.", link: "/technical-learning" },
  { icon: <FaBook size={22} />, title: "Developer Wiki", desc: "Code examples, libraries, and integration guides.", link: "/resources/wiki" },
  { icon: <FaQuestionCircle size={22} />, title: "FAQs", desc: "Quick answers to the most common questions.", link: "/support/faq" },
];

// ── FAQ accordion ─────────────────────────────────────────────────
const faqs = [
  {
    q: "How do I create a technical support case?",
    a: "Log in to your myicchips account and navigate to the Technical Support Portal. Click 'Create New Case', fill in the product details and problem description, then submit.",
  },
  {
    q: "Can I chat with a support engineer live?",
    a: "Yes. Click the 'Chat with a Live Agent' button in the Immediate Help section above. Live chat is available Monday–Friday, 8 AM – 5 PM US Mountain Time.",
  },
  {
    q: "How do I request a free sample?",
    a: "Log in to myicchips, search for the part number you need, and click 'Request Sample' on the product page. Samples are subject to eligibility criteria.",
  },
  {
    q: "Where can I find RoHS compliance documents?",
    a: "Go to the Quality & Component Data section on this page and click 'RoHS / REACH / Material Declarations' to access environmental compliance data for all products.",
  },
  {
    q: "How do I find an authorised distributor near me?",
    a: "Use the Distribution Directory tool in the Purchasing & Sales Support section. Filter by country and product category.",
  },
];

// ── Component ─────────────────────────────────────────────────────
export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* ── HERO BANNER ─────────────────────────────────── */}
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Support</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            Support
          </h1>
          <p className="mt-3 text-blue-200 text-base md:text-lg max-w-2xl">
            Get the help you need — from live agent chat and support tickets to
            design resources, quality documentation, and community forums.
          </p>
        </div>
      </section>

      {/* ── IMMEDIATE HELP ──────────────────────────────── */}
      <section className="bg-white border-b border-gray-200 py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-xl md:text-2xl font-bold mb-6" style={{ color: NAVY }}>
            Get Immediate Help
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Chat */}
            <div className="flex flex-col gap-3 p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white" style={{ background: GREEN }}>
                  <FaComments size={22} />
                </div>
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>Chat with Us</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Connect instantly with a live support agent for real-time technical assistance.
              </p>
              <button
                className="mt-auto px-5 py-2.5 rounded-lg text-white font-semibold text-sm transition-transform hover:scale-105"
                style={{ background: GREEN }}
              >
                Start Live Chat
              </button>
            </div>

            {/* Create Ticket */}
            <div className="flex flex-col gap-3 p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white" style={{ background: NAVY }}>
                  <FaTicketAlt size={22} />
                </div>
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>Create a Support Case</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Submit a detailed support request and track its status through our portal.
              </p>
              <div className="mt-auto flex flex-col gap-2">
                <Link
                  href="/support/portal"
                  className="px-5 py-2.5 rounded-lg text-white font-semibold text-sm text-center transition-transform hover:scale-105"
                  style={{ background: NAVY }}
                >
                  Create a Case
                </Link>
                <Link
                  href="/support/portal/cases"
                  className="px-5 py-2.5 rounded-lg font-semibold text-sm text-center border-2 hover:bg-gray-50 transition-colors"
                  style={{ color: NAVY, borderColor: NAVY }}
                >
                  View My Cases
                </Link>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-3 p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white" style={{ background: "#6B7280" }}>
                  <FaPhone size={20} />
                </div>
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>Call or Email Us</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Reach our support team directly by phone or schedule a call at your convenience.
              </p>
              <div className="mt-auto flex flex-col gap-2 text-sm">
                <a href="tel:+18005483954" className="flex items-center gap-2 font-semibold hover:underline" style={{ color: GREEN }}>
                  <FaPhone size={14} /> +1 (800) 548-3954
                </a>
                <a href="mailto:support@icchips.com" className="flex items-center gap-2 font-semibold hover:underline" style={{ color: GREEN }}>
                  <FaEnvelope size={14} /> support@icchips.com
                </a>
                <p className="text-gray-400 text-xs mt-1">Mon–Fri, 8 AM – 5 PM US Mountain Time</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TECHNICAL & DESIGN SUPPORT ──────────────────── */}
      <section className="py-14" style={{ background: LIGHT_GRAY }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: NAVY }}>
              Technical &amp; Design Support
            </h2>
            <p className="text-gray-500 mt-2">
              Tools, portals, and services to support your engineering and design workflow.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techSupportCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="mb-4" style={{ color: NAVY }}>
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: NAVY }}>
                  {card.title}
                </h3>
                <p className="text-gray-500 text-sm flex-grow">{card.description}</p>
                <Link
                  href={card.link}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                  style={{ color: GREEN }}
                >
                  {card.cta} <FaChevronRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PURCHASING & SALES SUPPORT ───────────────────── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: NAVY }}>
              Purchasing &amp; Sales Support
            </h2>
            <p className="text-gray-500 mt-2">
              Find the right part, request samples, or connect with a distributor.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchaseSupportCards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="mb-4" style={{ color: GREEN }}>
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: NAVY }}>
                  {card.title}
                </h3>
                <p className="text-gray-500 text-sm flex-grow">{card.description}</p>
                <Link
                  href={card.link}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                  style={{ color: NAVY }}
                >
                  {card.cta} <FaChevronRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUALITY & COMPONENT DATA ─────────────────────── */}
      <section className="py-14" style={{ background: LIGHT_GRAY }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: NAVY }}>
              Quality &amp; Component Data
            </h2>
            <p className="text-gray-500 mt-2">
              Compliance documentation, reliability data, and product lifecycle information.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualityItems.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className="bg-white rounded-xl p-5 border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 flex gap-4 group"
              >
                <div className="flex-shrink-0 mt-1" style={{ color: NAVY }}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-1 group-hover:underline" style={{ color: NAVY }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.description}</p>
                </div>
                <FaExternalLinkAlt size={11} className="ml-auto flex-shrink-0 mt-1 text-gray-300 group-hover:text-gray-500 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SELF SERVICE / COMMUNITY ─────────────────────── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold" style={{ color: NAVY }}>
              Self-Service &amp; Community
            </h2>
            <p className="text-gray-500 mt-2">
              Access learning resources, forums, and developer tools — any time.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {selfServiceLinks.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className="flex flex-col items-center text-center p-6 rounded-xl border border-gray-200 hover:shadow-xl hover:border-green-200 transition-all duration-300 group"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-4 text-white transition-transform group-hover:scale-110"
                  style={{ background: NAVY }}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: NAVY }}>{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ACCORDION ────────────────────────────────── */}
      <section className="py-14" style={{ background: LIGHT_GRAY }}>
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center" style={{ color: NAVY }}>
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-sm md:text-base"
                  style={{ color: NAVY }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{faq.q}</span>
                  <FaChevronDown
                    size={14}
                    className={`flex-shrink-0 ml-4 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section className="py-14" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-blue-200 mb-8 text-base">
            Our engineering team is here to help. Create a support case or reach out directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/support/portal"
              className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105"
              style={{ background: GREEN }}
            >
              Create Support Case
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 rounded-lg font-bold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
