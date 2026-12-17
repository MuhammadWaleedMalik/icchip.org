import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing or using any icchips Technology Inc. ("icchips") website, application, or service (collectively, the "Services"), you agree to be bound by these Terms of Use. If you do not agree, you must not use our Services. We reserve the right to update these terms at any time; continued use after changes constitutes your acceptance.`,
  },
  {
    title: "2. Intellectual Property",
    content: `All content on this site — including text, graphics, logos, icons, images, audio clips, and software — is the exclusive property of icchips Technology Inc. or its content suppliers and is protected by international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written consent.`,
  },
  {
    title: "3. Permitted Use",
    content: `You may use our Services solely for lawful, personal, and non-commercial purposes in accordance with these Terms. You agree not to: (a) use the Services for any unlawful purpose; (b) interfere with or disrupt the integrity or performance of the Services; (c) attempt to gain unauthorised access to any system or network connected to our Services; or (d) use any automated means to scrape, crawl, or extract data from our Services without prior written permission.`,
  },
  {
    title: "4. Product & Pricing Information",
    content: `icchips makes reasonable efforts to ensure that product information and pricing displayed on its website are accurate. However, errors may occur. icchips reserves the right to correct any errors, inaccuracies, or omissions and to change or update information at any time without prior notice. icchips is not responsible for typographical errors. All prices are subject to change without notice.`,
  },
  {
    title: "5. Disclaimer of Warranties",
    content: `THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. ICCHIPS DOES NOT WARRANT THAT THE SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.`,
  },
  {
    title: "6. Limitation of Liability",
    content: `TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, ICCHIPS AND ITS AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES — INCLUDING LOSS OF PROFITS, DATA, GOODWILL, OR BUSINESS — ARISING FROM YOUR USE OF OR INABILITY TO USE THE SERVICES.`,
  },
  {
    title: "7. Third-Party Links",
    content: `Our Services may contain links to third-party websites or services that are not owned or controlled by icchips. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites. We encourage you to review the privacy policy of every site you visit.`,
  },
  {
    title: "8. Export Compliance",
    content: `You agree to comply with all applicable export laws and regulations, including the U.S. Export Administration Regulations and the International Traffic in Arms Regulations. You represent that you are not located in a country subject to U.S. Government embargoes or export restrictions.`,
  },
  {
    title: "9. Governing Law",
    content: `These Terms of Use and any dispute arising under them shall be governed by and construed in accordance with the laws of the State of Arizona, USA, without regard to its conflict of law provisions. Any legal action must be brought in the courts of Maricopa County, Arizona.`,
  },
  {
    title: "10. Contact",
    content: `If you have any questions about these Terms, please contact us at: contact@icchip.invalid or write to: icchips Technology Inc., 2355 West Chandler Blvd., Chandler, Arizona 85224, USA.`,
  },
];

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Terms of Use</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Terms of Use</h1>
          <p className="mt-3 text-blue-200 text-sm">Last updated: 1 April 2026 &nbsp;·&nbsp; Effective: 1 April 2026</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          {/* Quick nav */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 mb-10">
            <h2 className="font-bold text-sm mb-3" style={{ color: NAVY }}>Table of Contents</h2>
            <ol className="flex flex-col gap-1.5">
              {sections.map((s, i) => (
                <li key={i}>
                  <a href={`#section-${i}`} className="text-sm hover:underline" style={{ color: GREEN }}>{s.title}</a>
                </li>
              ))}
            </ol>
          </div>

          {/* Sections */}
          <div className="flex flex-col gap-10">
            {sections.map((s, i) => (
              <div key={i} id={`section-${i}`}>
                <h2 className="text-lg font-bold mb-3" style={{ color: NAVY }}>{s.title}</h2>
                <p className="text-gray-600 leading-relaxed text-sm">{s.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 flex flex-wrap gap-4">
            <Link href="/privacy" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Privacy Notice →</Link>
            <Link href="/legal" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Legal Information →</Link>
            <Link href="/contact" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Contact Us →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
