"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaUser, FaBell, FaHistory, FaHeart, FaTools, FaSignInAlt, FaShieldAlt, FaEnvelope } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const features = [
  { icon: <FaHeart size={26} />, title: "Saved Products", desc: "Bookmark datasheets, parametric searches, and products for quick access." },
  { icon: <FaBell size={26} />, title: "Product Alerts", desc: "Get notified when stock becomes available, prices change, or PCNs are issued." },
  { icon: <FaHistory size={26} />, title: "Order History", desc: "View, track, and re-order past purchases from your account dashboard." },
  { icon: <FaTools size={26} />, title: "Design Tools Access", desc: "Access premium tools and beta features through your myicchips account." },
  { icon: <FaShieldAlt size={26} />, title: "Secure Documents", desc: "Request and download confidential design documents securely." },
  { icon: <FaEnvelope size={26} />, title: "Support Cases", desc: "Create, track, and manage your technical support cases in one place." },
];

export default function MyicchipsPage() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({ firstName: "", lastName: "", email: "", password: "", company: "" });

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">myicchips</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">myicchips</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Your personalised icchips portal — manage orders, saved products, alerts, and support cases.</p>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-12">
          {/* Auth Form */}
          <div className="lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              {/* Tabs */}
              <div className="flex">
                {(["login", "register"] as const).map(t => (
                  <button key={t} onClick={() => setTab(t)}
                    className={`flex-1 py-4 text-sm font-bold transition-colors ${tab === t ? "text-white" : "text-gray-500 bg-gray-50 hover:bg-gray-100"}`}
                    style={tab === t ? { background: NAVY } : {}}>
                    {t === "login" ? "Sign In" : "Create Account"}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {tab === "login" ? (
                  <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input type="email" value={loginData.email} onChange={e => setLoginData(p => ({ ...p, email: e.target.value }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="you@company.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                      <input type="password" value={loginData.password} onChange={e => setLoginData(p => ({ ...p, password: e.target.value }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="••••••••" />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded" /> Remember me</label>
                      <Link href="#" className="hover:underline" style={{ color: GREEN }}>Forgot password?</Link>
                    </div>
                    <button type="submit" className="w-full py-3 rounded-lg font-bold text-white transition-transform hover:scale-105 flex items-center justify-center gap-2" style={{ background: NAVY }}>
                      <FaSignInAlt size={16} /> Sign In
                    </button>
                    <p className="text-center text-xs text-gray-400">
                      Don't have an account?{" "}
                      <button onClick={() => setTab("register")} className="font-semibold hover:underline" style={{ color: GREEN }}>Create one free</button>
                    </p>
                  </form>
                ) : (
                  <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                        <input type="text" value={regData.firstName} onChange={e => setRegData(p => ({ ...p, firstName: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input type="text" value={regData.lastName} onChange={e => setRegData(p => ({ ...p, lastName: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Work Email</label>
                      <input type="email" value={regData.email} onChange={e => setRegData(p => ({ ...p, email: e.target.value }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none" placeholder="you@company.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                      <input type="text" value={regData.company} onChange={e => setRegData(p => ({ ...p, company: e.target.value }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                      <input type="password" value={regData.password} onChange={e => setRegData(p => ({ ...p, password: e.target.value }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none" placeholder="Min 8 characters" />
                    </div>
                    <button type="submit" className="w-full py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
                      Create Free Account
                    </button>
                    <p className="text-center text-xs text-gray-400">
                      Already have an account?{" "}
                      <button onClick={() => setTab("login")} className="font-semibold hover:underline" style={{ color: NAVY }}>Sign in</button>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-6" style={{ color: NAVY }}>What you get with myicchips</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map(f => (
                <div key={f.title} className="flex gap-4 p-5 rounded-xl border border-gray-200 bg-white">
                  <div className="flex-shrink-0 mt-0.5" style={{ color: GREEN }}>{f.icon}</div>
                  <div>
                    <h3 className="font-bold text-sm mb-1" style={{ color: NAVY }}>{f.title}</h3>
                    <p className="text-gray-500 text-xs">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
