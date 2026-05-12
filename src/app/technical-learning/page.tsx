import Link from "next/link";
import {
  FaGraduationCap, FaVideo, FaCertificate, FaBook,
  FaUsers, FaChevronRight, FaCalendarAlt, FaMicrochip,
} from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const learningPaths = [
  { name: "Embedded Systems Fundamentals", level: "Beginner", modules: 12, hours: 8, link: "/technical-learning/embedded-fundamentals" },
  { name: "PIC® Microcontroller Programming", level: "Intermediate", modules: 18, hours: 14, link: "/technical-learning/pic-programming" },
  { name: "32-Bit ARM® Cortex®-M Development", level: "Intermediate", modules: 22, hours: 20, link: "/technical-learning/arm-cortex" },
  { name: "MPLAB® X IDE Masterclass", level: "Beginner", modules: 8, hours: 5, link: "/technical-learning/mplab-ide" },
  { name: "Motor Control Design", level: "Advanced", modules: 15, hours: 16, link: "/technical-learning/motor-control" },
  { name: "Wireless & IoT Connectivity", level: "Intermediate", modules: 20, hours: 18, link: "/technical-learning/wireless-iot" },
  { name: "Functional Safety (ISO 26262)", level: "Advanced", modules: 10, hours: 12, link: "/technical-learning/functional-safety" },
  { name: "FPGA Design with PolarFire®", level: "Advanced", modules: 25, hours: 24, link: "/technical-learning/fpga-polarfire" },
];

const levelColors: Record<string, string> = {
  Beginner: "#2E7D32",
  Intermediate: "#E65100",
  Advanced: "#6A1B9A",
};

const upcomingWebinars = [
  { title: "Designing with PIC18 Q-Series MCUs", date: "May 8, 2026", time: "10:00 AM MT", link: "/technical-learning/webinar/pic18-q" },
  { title: "Introduction to MPLAB® Harmony 3", date: "May 15, 2026", time: "11:00 AM MT", link: "/technical-learning/webinar/harmony3" },
  { title: "Secure Boot and TrustZone for IoT Devices", date: "May 22, 2026", time: "10:00 AM MT", link: "/technical-learning/webinar/secure-boot" },
  { title: "Motor Control with dsPIC® DSCs", date: "June 5, 2026", time: "1:00 PM MT", link: "/technical-learning/webinar/motor-dspic" },
];

export default function TechnicalLearningPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">

      {/* Hero */}
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Technical Learning</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Technical Learning</h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-base md:text-lg">
            Advance your embedded design skills with free courses, certifications, and live webinars from icchips University.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/technical-learning/courses" className="px-6 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
              Browse All Courses
            </Link>
            <Link href="/technical-learning/certifications" className="px-6 py-3 rounded-lg font-bold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-colors">
              View Certifications
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <FaVideo size={28} />, label: "On-Demand Courses", value: "200+", desc: "Self-paced video lessons" },
              { icon: <FaCalendarAlt size={28} />, label: "Live Webinars", value: "Monthly", desc: "Interactive sessions" },
              { icon: <FaCertificate size={28} />, label: "Certifications", value: "12", desc: "Industry-recognised" },
              { icon: <FaUsers size={28} />, label: "Learners Enrolled", value: "500K+", desc: "Engineers worldwide" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
                <div className="flex justify-center mb-3" style={{ color: NAVY }}>{stat.icon}</div>
                <div className="text-3xl font-black mb-1" style={{ color: GREEN }}>{stat.value}</div>
                <div className="font-semibold text-sm mb-1" style={{ color: NAVY }}>{stat.label}</div>
                <div className="text-gray-400 text-xs">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: NAVY }}>
            Learning Paths
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {learningPaths.map((path) => (
              <Link
                key={path.name}
                href={path.link}
                className="flex items-center justify-between p-5 rounded-xl border border-gray-200 hover:shadow-lg hover:border-blue-100 transition-all duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ background: NAVY }}>
                    <FaMicrochip size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm group-hover:underline" style={{ color: NAVY }}>{path.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full text-white font-medium" style={{ background: levelColors[path.level] }}>
                        {path.level}
                      </span>
                      <span className="text-xs text-gray-400">{path.modules} modules · {path.hours}h</span>
                    </div>
                  </div>
                </div>
                <FaChevronRight size={14} className="text-gray-300 group-hover:text-gray-600 transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Webinars */}
      <section className="py-14" style={{ background: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ color: NAVY }}>
            Upcoming Webinars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {upcomingWebinars.map((w) => (
              <Link
                key={w.title}
                href={w.link}
                className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-all duration-300 flex gap-4 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ background: GREEN }}>
                  <FaCalendarAlt size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-1 group-hover:underline" style={{ color: NAVY }}>{w.title}</h3>
                  <p className="text-gray-400 text-xs">{w.date} · {w.time}</p>
                  <span className="inline-block mt-2 text-xs font-semibold px-2 py-1 rounded-full text-white" style={{ background: NAVY }}>
                    Register Free
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12" style={{ background: NAVY }}>
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <FaGraduationCap size={48} className="text-white mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-3">Start Learning for Free</h2>
          <p className="text-blue-200 mb-6">Create a free myicchips account to access all courses and track your progress.</p>
          <Link href="/register" className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105 inline-block" style={{ background: GREEN }}>
            Sign Up Free
          </Link>
        </div>
      </section>
    </div>
  );
}
