import Link from "next/link";
import { FaChevronRight, FaBalanceScale, FaTrademark, FaFileAlt } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const legalSections = [
  {
    icon: <FaTrademark size={24} />,
    title: "Trademarks",
    content: `icchips®, the icchips logo, PIC®, dsPIC®, MPLAB®, KEELOQ®, PolarFire®, and other marks used on this website are registered trademarks or trademarks of icchips Technology Inc. in the USA and other countries. Third-party trademarks are the property of their respective owners and used here for identification purposes only. Use of any icchips trademark without written permission is strictly prohibited.`,
  },
  {
    icon: <FaFileAlt size={24} />,
    title: "Copyright Notice",
    content: `© Copyright 1998–2026 icchips Technology Inc. All Rights Reserved. Unauthorised reproduction, modification, distribution, transmission, republication, display, or performance of the content on this website is strictly prohibited. Limited permission is granted to download or print a single copy of the materials on this website for personal, non-commercial use only, provided all copyright notices are retained.`,
  },
  {
    icon: <FaBalanceScale size={24} />,
    title: "Patents",
    content: `icchips Technology products are protected by one or more patents. For a complete list of patents covering our products, please visit our patent notice page. The absence of a patent number on a product or documentation does not imply that it is not protected by patent. Products may be covered by patents in more than one jurisdiction.`,
  },
  {
    icon: <FaFileAlt size={24} />,
    title: "Disclaimer of Liability for Third-Party Content",
    content: `This website may contain links to third-party websites or reference third-party materials. icchips makes no representation or warranty regarding the accuracy, legality, or content of third-party websites. Links are provided for convenience only and do not imply endorsement. icchips is not responsible for any third-party website content.`,
  },
  {
    icon: <FaBalanceScale size={24} />,
    title: "Open Source Software",
    content: `Some icchips software and tools incorporate open source software licensed under various open source licences (e.g., GPL, LGPL, MIT, Apache). Where required, source code for open source components is available upon request. Contact contact@icchip.invalid with any open source enquiries.`,
  },
  {
    icon: <FaFileAlt size={24} />,
    title: "Export Control Compliance",
    content: `Products, technology, and software exported from the United States must be in accordance with the Export Administration Regulations. Diversion contrary to U.S. law is prohibited. By using this website, you represent that you are not listed on any U.S. Government restricted parties list and are not subject to any export prohibition.`,
  },
];

export default function LegalPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Legal</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Legal Information</h1>
          <p className="mt-3 text-blue-200 text-sm">Trademarks, copyrights, patents, and compliance notices for icchips Technology Inc.</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-8">
            {legalSections.map((s) => (
              <div key={s.title} className="rounded-xl p-6 border border-gray-200 hover:shadow-md transition flex gap-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-white mt-0.5" style={{ background: NAVY }}>
                  {s.icon}
                </div>
                <div>
                  <h2 className="text-lg font-bold mb-2" style={{ color: NAVY }}>{s.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gray-50 rounded-2xl p-6 border border-gray-200">
            <h2 className="font-bold mb-3" style={{ color: NAVY }}>Legal Contact</h2>
            <p className="text-gray-600 text-sm mb-4">For all legal enquiries including trademark, patent, copyright, and licensing questions:</p>
            <div className="flex flex-col gap-1 text-sm">
              <p><strong>Email:</strong> <a href="mailto:contact@icchip.invalid" className="hover:underline" style={{ color: GREEN }}>contact@icchip.invalid</a></p>
              <p><strong>Mail:</strong> General Counsel, icchips Technology Inc., 2355 West Chandler Blvd., Chandler, AZ 85224, USA</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/terms" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Terms of Use →</Link>
            <Link href="/privacy" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Privacy Notice →</Link>
            <Link href="/privacy-choices" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Privacy Choices →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
