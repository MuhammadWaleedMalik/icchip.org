"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaYoutube, FaInstagram, FaWeibo } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();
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

  const footerLinks = [
    {
      title: "About",
      links: [
        { label: "Company", href: "/company" },
        { label: "Careers", href: "/careers" },
        { label: "Contact Us", href: "/contact" },
        { label: "Media Center", href: "/media-center" },
        { label: "Investor Relations", href: "/investor-relations" },
        { label: "Corporate Responsibility", href: "/corporate-responsibility" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "icchips Forums", href: "/icchips-forums" },
        { label: "Design Help", href: "/design-help" },
        { label: "Technical Support", href: "/support" },
        { label: "Export Control Data", href: "/export-control-data" },
        { label: "PCNs", href: "/pcns" },
      ],
    },
    {
      title: "Quick Links",
      links: [
        { label: "icchipsDIRECT.com", href: "/purchase" },
        { label: "icchips University", href: "/technical-learning" },
        { label: "myicchips", href: "/myicchips" },
        { label: "Blogs", href: "/blogs" },
        { label: "Reference Designs", href: "/reference-designs" },
        { label: "Parametric Search", href: "/parametric-search" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Link Columns */}
          {footerLinks.map((column) => (
            <div key={column.title} className="flex flex-col gap-6">
              <h3 className="font-bold text-lg border-b border-white/20 pb-2 inline-block self-start">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Right Section: Branding & Info */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold italic text-xl">i</span>
                </div>
                <span className="text-2xl font-black uppercase tracking-tighter">
                  ic<span className="text-primary italic">chips</span>
                </span>
              </div>
              <div className="text-sm text-gray-300 space-y-1">
                <p className="font-bold text-white">{config.companyName}</p>
                <p>{config.addressLine1}</p>
                <p>{config.addressLine2}</p>
                <p className="pt-2 text-primary">{config.contactEmail}</p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {[
                { icon: <FaFacebookF />, label: "Facebook" },
                { icon: <FaLinkedinIn />, label: "LinkedIn" },
                { icon: <FaXTwitter />, label: "X" },
                { icon: <FaYoutube />, label: "YouTube" },
                { icon: <FaInstagram />, label: "Instagram" },
                { icon: <FaWeibo />, label: "Weibo" },
              ].map((social, idx) => (
                <Link
                  key={idx}
                  href="#"
                  className="w-8 h-8 bg-white/10 hover:bg-primary transition-all rounded-full flex items-center justify-center text-sm"
                  aria-label={social.label}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-400">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <p>© Copyright 1998-{currentYear} {config.companyName} All rights reserved.</p>
          </div>
          <div className="flex items-center gap-4 divide-x divide-white/20">
            <Link href="/terms" className="hover:text-white px-2 first:pl-0">
              Terms Of Use
            </Link>
            <Link href="/privacy" className="hover:text-white px-2">
              Privacy Notice
            </Link>
            <Link href="/legal" className="hover:text-white px-2">
              Legal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
