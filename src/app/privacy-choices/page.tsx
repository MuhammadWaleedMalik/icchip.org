"use client";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaShieldAlt, FaToggleOn, FaToggleOff } from "react-icons/fa";

const NAVY = "#1C355E";
const GREEN = "#6DB341";

interface Preference { id: string; title: string; desc: string; required: boolean; enabled: boolean }

const defaultPrefs: Preference[] = [
  { id: "essential", title: "Essential / Strictly Necessary", desc: "Required for the website to function correctly. These cannot be disabled.", required: true, enabled: true },
  { id: "functional", title: "Functional / Preference Cookies", desc: "Allow us to remember your choices (e.g., language, region) to provide a more personalised experience.", required: false, enabled: true },
  { id: "analytics", title: "Analytics & Performance", desc: "Help us understand how visitors interact with our website by collecting and reporting anonymous usage data.", required: false, enabled: false },
  { id: "advertising", title: "Targeting & Advertising", desc: "Used to deliver relevant advertisements on our website and across other platforms based on your interests.", required: false, enabled: false },
  { id: "social", title: "Social Media Cookies", desc: "Set by social media services embedded in our pages to enable sharing of content.", required: false, enabled: false },
];

export default function PrivacyChoicesPage() {
  const [prefs, setPrefs] = useState<Preference[]>(defaultPrefs);
  const [saved, setSaved] = useState(false);

  const toggle = (id: string) => {
    setPrefs(prev => prev.map(p => p.id === id && !p.required ? { ...p, enabled: !p.enabled } : p));
    setSaved(false);
  };

  const acceptAll = () => { setPrefs(prev => prev.map(p => ({ ...p, enabled: true }))); setSaved(false); };
  const rejectAll = () => { setPrefs(prev => prev.map(p => ({ ...p, enabled: p.required }))); setSaved(false); };
  const save = () => setSaved(true);

  return (
    <div className="bg-white min-h-screen font-sans text-gray-800">
      <section style={{ background: NAVY }} className="py-10 md:py-14">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={10} />
            <span className="text-white">Your Privacy Choices</span>
          </nav>
          <div className="flex items-center gap-3 mb-3">
            <FaShieldAlt size={32} className="text-green-400" />
            <h1 className="text-3xl md:text-5xl font-bold text-white">Your Privacy Choices</h1>
          </div>
          <p className="mt-2 text-blue-200 text-sm max-w-xl">Control how icchips collects and uses your data. Your preferences are saved to your browser.</p>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          {/* Global actions */}
          <div className="flex flex-wrap gap-3 mb-8">
            <button onClick={acceptAll} className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white transition-transform hover:scale-105" style={{ background: GREEN }}>
              Accept All
            </button>
            <button onClick={rejectAll} className="px-5 py-2.5 rounded-lg font-semibold text-sm border-2 hover:bg-gray-100 transition" style={{ borderColor: NAVY, color: NAVY }}>
              Reject Non-Essential
            </button>
          </div>

          {/* Preference cards */}
          <div className="flex flex-col gap-4 mb-8">
            {prefs.map(pref => (
              <div key={pref.id} className={`bg-white rounded-2xl p-5 border-2 transition-all ${pref.enabled ? "border-green-300" : "border-gray-200"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-sm" style={{ color: NAVY }}>{pref.title}</h3>
                      {pref.required && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">Always Active</span>
                      )}
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed">{pref.desc}</p>
                  </div>
                  <button
                    onClick={() => toggle(pref.id)}
                    disabled={pref.required}
                    className={`flex-shrink-0 text-3xl transition-colors ${pref.required ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
                    style={{ color: pref.enabled ? GREEN : "#9CA3AF" }}
                    aria-label={pref.enabled ? `Disable ${pref.title}` : `Enable ${pref.title}`}
                  >
                    {pref.enabled ? <FaToggleOn /> : <FaToggleOff />}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Save */}
          <div className="flex items-center gap-4">
            <button onClick={save} className="px-8 py-3 rounded-lg font-bold text-white transition-transform hover:scale-105" style={{ background: NAVY }}>
              Save My Preferences
            </button>
            {saved && (
              <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
                ✅ Preferences saved!
              </div>
            )}
          </div>

          {/* Info */}
          <div className="mt-10 pt-8 border-t border-gray-200 text-sm text-gray-500 space-y-2">
            <p>Your choices apply to this browser only. They may be reset if you clear your browser cookies or use a different device.</p>
            <p>For more information, read our <Link href="/privacy" className="font-semibold hover:underline" style={{ color: GREEN }}>Privacy Notice</Link>.</p>
            <p>To exercise data rights (access, deletion, portability), contact <a href="mailto:contact@icchip.invalid" className="font-semibold hover:underline" style={{ color: GREEN }}>contact@icchip.invalid</a>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
