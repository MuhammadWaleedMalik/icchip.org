"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { FaChevronRight, FaPhone, FaEnvelope, FaMapMarkerAlt, FaComments, FaClock } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

const contactMethods = [
  { icon: <FaComments size={28} />, title: "Live Chat", desc: "Chat with a support agent in real time.", action: "Start Chat", color: GREEN },
  { icon: <FaPhone size={28} />, title: "Phone", desc: "+1 (800) 548-3954 — Mon–Fri 8 AM–5 PM MT", action: "Call Now", color: NAVY },
  { icon: <FaEnvelope size={28} />, title: "Email", desc: "support@icchips.com — Response within 24 hours", action: "Send Email", color: "#6B7280" },
];

const departments = ["Technical Support", "Sales & Orders", "Press & Media", "Investor Relations", "Careers", "General Enquiry"];
const countries = ["United States", "United Kingdom", "Germany", "France", "Japan", "China", "India", "Australia", "Canada", "Other"];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", department: "", country: "", message: "" });
  const [config, setConfig] = useState({
    companyName: "icchips Technology Inc.",
    addressLine1: "2355 West Chandler Blvd.",
    addressLine2: "Chandler, Arizona, USA",
    contactEmail: "contact@icchips.com",
    phoneNumber: "+1 (480) 792-7200",
  });

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await fetch("/api/admin/config");
        const data = await res.json();
        if (data.config) {
          setConfig(data.config);
        }
      } catch (error) {
        console.error("Failed to fetch site config:", error);
      }
    };
    fetchConfig();
  }, []);

  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  const dynamicContactMethods = [
    { icon: <FaComments size={28} />, title: "Live Chat", desc: "Chat with a support agent in real time.", action: "Start Chat", color: GREEN },
    { icon: <FaPhone size={28} />, title: "Phone", desc: `${config.phoneNumber} — Mon–Fri 8 AM–5 PM MT`, action: "Call Now", color: NAVY },
    { icon: <FaEnvelope size={28} />, title: "Email", desc: `${config.contactEmail} — Response within 24 hours`, action: "Send Email", color: "#6B7280" },
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Contact Us</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Contact Us</h1>
          <p className="mt-3 text-blue-200 max-w-2xl">Get in touch — our team is here to help with technical questions, orders, partnerships, and more.</p>
        </div>
      </section>

      {/* Quick Contact Methods */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dynamicContactMethods.map(m => (
              <div key={m.title} className="bg-white rounded-xl p-6 border border-gray-200 flex flex-col gap-3">
                <div style={{ color: m.color }}>{m.icon}</div>
                <h3 className="font-bold text-lg" style={{ color: NAVY }}>{m.title}</h3>
                <p className="text-gray-500 text-sm flex-grow">{m.desc}</p>
                <button className="mt-2 px-5 py-2.5 rounded-lg font-semibold text-sm text-white transition-transform hover:scale-105" style={{ background: m.color }}>
                  {m.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-14 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>Send Us a Message</h2>
          {submitted ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-200">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>Message Sent!</h3>
              <p className="text-gray-500">We'll get back to you within 1 business day.</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 px-6 py-2 rounded-lg text-sm font-semibold text-white" style={{ background: GREEN }}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input required value={form.name} onChange={e => update("name", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2" style={{ "--tw-ring-color": GREEN } as any} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input required type="email" value={form.email} onChange={e => update("email", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <input value={form.company} onChange={e => update("company", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                  <select required value={form.department} onChange={e => update("department", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none">
                    <option value="">Select...</option>
                    {departments.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                <select required value={form.country} onChange={e => update("country", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none">
                  <option value="">Select country...</option>
                  {countries.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea required rows={5} value={form.message} onChange={e => update("message", e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none resize-none" />
              </div>
              <button type="submit" className="self-end px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Hours */}
      <section className="py-10 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap gap-8 justify-center text-center">
          <div className="flex items-center gap-3">
            <FaClock size={20} style={{ color: GREEN }} />
            <div>
              <p className="font-semibold text-sm" style={{ color: NAVY }}>Support Hours</p>
              <p className="text-gray-400 text-xs">Mon–Fri, 8 AM – 5 PM US Mountain Time</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt size={20} style={{ color: GREEN }} />
            <div>
              <p className="font-semibold text-sm" style={{ color: NAVY }}>Headquarters</p>
              <p className="text-gray-400 text-xs">{config.addressLine1}, {config.addressLine2}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
