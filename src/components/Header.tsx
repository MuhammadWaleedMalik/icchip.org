"use client";

import React from "react";
import Link from "next/link";
import { FaSearch, FaEnvelope, FaChevronDown, FaUser, FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
  const { user, loading, setUser } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <header className="w-full flex flex-col bg-white">
        <div className="w-full bg-neutral-light py-2 text-center text-sm border-b border-gray-200">
          <p className="animate-pulse">Loading icchips experience...</p>
        </div>
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </header>
    );
  }

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) {
        setUser(null);
        toast.success("Logged out successfully");
        router.push("/");
      }
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <header className="w-full flex flex-col bg-white">
      {/* Top Bar */}
      <div className="w-full bg-neutral-light py-2 text-center text-sm border-b border-gray-200">
        {!user ? (
          <p>
            Log in to <span className="font-semibold text-secondary italic">myicchips</span> to access tools and benefits.{" "}
            <Link href="/signup" className="text-secondary underline hover:no-underline underline-offset-2">
              Sign up in just one minute.
            </Link>
          </p>
        ) : user.role === "admin" ? (
          <p className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="font-bold text-primary uppercase tracking-wider text-[10px]">Admin Access</span>
            <span className="text-gray-600">| Control panel active. Welcome back, </span>
            <span className="font-semibold text-secondary">{user.name}</span>
          </p>
        ) : (
          <p>
            You are logged in as <span className="font-semibold text-secondary">{user.name}</span>. Enjoy your premium access!
          </p>
        )}
      </div>

      {/* Middle Bar */}
      <div className="container mx-auto px-4 py-6 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-12 h-12 flex items-center justify-center bg-primary rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-110">
            <span className="text-white font-bold text-2xl italic leading-none">i</span>
            <div className="absolute inset-0 border-2 border-white/20 rounded-full"></div>
          </div>
          <span className="text-3xl font-black tracking-tighter text-neutral-dark uppercase">
            ic<span className="text-primary italic">chips</span>
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-grow max-w-3xl">
          <div className="relative flex">
            <input
              type="text"
              placeholder="AI-powered Search: find products, documentation or ask a question"
              className="w-full px-4 py-3 border border-gray-300 rounded-l focus:outline-none focus:ring-1 focus:ring-secondary text-sm"
            />
            <button className="bg-secondary text-white px-6 py-3 rounded-r hover:bg-opacity-90 transition-all flex items-center justify-center">
              <FaSearch size={18} />
            </button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {!user ? (
            <div className="flex items-center gap-4">
              <Link href="/login" className="flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary transition-colors">
                <FaUser size={14} />
                Login
              </Link>
              <Link href="/signup" className="bg-secondary text-white px-6 py-2.5 rounded shadow-sm text-sm font-bold hover:bg-opacity-90 transition-all uppercase tracking-wider">
                Signup
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <div className="relative group">
                <button className="flex items-center gap-2 text-sm font-bold text-secondary group-hover:text-primary transition-colors cursor-pointer">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary border border-primary/20">
                    <FaUser size={14} />
                  </div>
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-[10px] text-gray-500 uppercase tracking-tighter">Account</span>
                    <span>{user.name}</span>
                  </div>
                  <FaChevronDown size={10} className="mt-1 group-hover:rotate-180 transition-transform" />
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 py-2">
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <p className="text-xs text-gray-500 font-medium uppercase">Logged in as</p>
                    <p className="text-sm font-bold text-secondary truncate">{user.email}</p>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                      user.role === 'admin' ? 'bg-primary/20 text-primary' : 'bg-green-100 text-green-700'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                  
                  {user.role === "admin" ? (
                    <>
                      <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                        <FaTachometerAlt className="text-gray-400" /> Admin Dashboard
                      </Link>
                      <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                        <FaUser className="text-gray-400" /> Manage Users
                      </Link>
                    </>
                  ) : (
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                      <FaUser className="text-gray-400" /> My Profile
                    </Link>
                  )}
                  
                  <div className="border-t border-gray-50 mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
                    >
                      <FaSignOutAlt /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          <Link href="/contact" className="w-10 h-10 flex items-center justify-center text-secondary hover:text-primary hover:bg-gray-100 rounded-full transition-all ml-2">
            <FaEnvelope size={20} />
          </Link>
        </div>
      </div>

      {/* Bottom Bar (Navigation) */}
      <div className="w-full border-t border-b border-gray-100 shadow-sm overflow-x-auto">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 py-4 whitespace-nowrap">
            {[
              { label: "PRODUCTS", href: "/products" },
              { label: "SOLUTIONS", href: "/solutions" },
              { label: "TOOLS", href: "/tools" },
              { label: "RESOURCES", href: "/resources" },
              { label: "SUPPORT", href: "/support" },
              { label: "TECHNICAL LEARNING", href: "/technical-learning" },
              { label: "ABOUT", href: "/about" },
              { label: "PURCHASE", href: "/purchase" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
