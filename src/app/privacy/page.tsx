import Link from "next/link";
import { FaChevronRight, FaShieldAlt } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const sections = [
  {
    title: "1. Information We Collect",
    content: `We collect information you provide directly (such as name, email, company, and phone when you register or contact us), information collected automatically when you use our Services (such as IP address, browser type, pages visited, and device information via cookies and similar technologies), and information from third parties (such as analytics providers and business partners).`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use your information to: provide and improve our Services; process orders and transactions; send account and order confirmations; respond to your questions and support requests; send marketing communications (where you have opted in); personalise your experience; detect and prevent fraud; and comply with legal obligations.`,
  },
  {
    title: "3. Cookies & Tracking Technologies",
    content: `We use cookies, web beacons, and similar technologies to recognise your browser, remember preferences, and analyse how our Services are used. You can control cookies through your browser settings or our cookie preference centre. Some features may not function correctly if cookies are disabled. We use both session cookies (deleted when you close your browser) and persistent cookies.`,
  },
  {
    title: "4. Sharing Your Information",
    content: `We do not sell your personal information. We may share your information with: service providers who perform services on our behalf (hosting, analytics, payment processing); business partners with your consent; law enforcement or government authorities when required by law; and successor entities in the event of a merger, acquisition, or sale of assets.`,
  },
  {
    title: "5. Data Retention",
    content: `We retain your personal information for as long as necessary to fulfil the purposes described in this notice, comply with legal obligations, resolve disputes, and enforce our agreements. When information is no longer needed, we securely delete or anonymise it.`,
  },
  {
    title: "6. Your Rights",
    content: `Depending on your location, you may have the right to: access the personal information we hold about you; correct inaccurate information; request deletion of your information; object to or restrict processing; data portability; and withdraw consent at any time. To exercise these rights, contact privacy@icchips.com. We will respond within 30 days.`,
  },
  {
    title: "7. International Transfers",
    content: `icchips is headquartered in the United States. If you are located outside the US, your information may be transferred to and processed in the US. We use appropriate safeguards (such as Standard Contractual Clauses) for cross-border transfers of personal data from the EEA, UK, and Switzerland.`,
  },
  {
    title: "8. Security",
    content: `We implement technical and organisational measures to protect your information against unauthorised access, alteration, disclosure, or destruction. These include encryption, access controls, and regular security assessments. However, no internet transmission is completely secure, and we cannot guarantee absolute security.`,
  },
  {
    title: "9. Children's Privacy",
    content: `Our Services are not directed to children under the age of 16. We do not knowingly collect personal information from children under 16. If you believe we have inadvertently collected information from a child, please contact contact@icchip.invalid and we will promptly delete it.`,
  },
  {
    title: "10. Contact & Complaints",
    content: `For privacy-related questions, contact our Data Protection Officer at: privacy@icchips.com. EU/UK residents may lodge a complaint with their local Data Protection Authority. icchips Technology Inc., 2355 West Chandler Blvd., Chandler, Arizona 85224, USA.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Privacy Notice</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <FaShieldAlt size={32} className="text-green-400" />
            <h1 className="text-3xl md:text-5xl font-bold text-white">Privacy Notice</h1>
          </div>
          <p className="mt-1 text-blue-200 text-sm">Last updated: 1 April 2026 &nbsp;·&nbsp; Applies to all icchips websites and services</p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          {/* Intro highlight */}
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-10">
            <p className="text-sm text-green-800 leading-relaxed">
              <strong>icchips is committed to protecting your privacy.</strong> This notice explains what personal information we collect, how we use it, and your rights regarding that information. We do not sell your personal data to third parties.
            </p>
          </div>

          {/* Table of Contents */}
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 mb-10">
            <h2 className="font-bold text-sm mb-3" style={{ color: NAVY }}>Table of Contents</h2>
            <ol className="flex flex-col gap-1.5">
              {sections.map((s, i) => (
                <li key={i}><a href={`#priv-${i}`} className="text-sm hover:underline" style={{ color: GREEN }}>{s.title}</a></li>
              ))}
            </ol>
          </div>

          {/* Sections */}
          <div className="flex flex-col gap-10">
            {sections.map((s, i) => (
              <div key={i} id={`priv-${i}`}>
                <h2 className="text-lg font-bold mb-3" style={{ color: NAVY }}>{s.title}</h2>
                <p className="text-gray-600 leading-relaxed text-sm">{s.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 flex flex-wrap gap-4">
            <Link href="/privacy-choices" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Manage Privacy Choices →</Link>
            <Link href="/terms" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Terms of Use →</Link>
            <Link href="/contact" className="text-sm font-semibold hover:underline" style={{ color: GREEN }}>Contact DPO →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
