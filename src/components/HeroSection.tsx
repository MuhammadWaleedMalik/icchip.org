"use client";

import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(#c0272d 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="w-full md:w-1/2 flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              New Product Launch
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-neutral-dark leading-tight uppercase tracking-tighter">
              Empowering <br />
              <span className="text-primary italic">Innovation</span> <br />
              Everywhere.
            </h1>
            
            <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
              icchips Technology Inc. is a leading provider of smart, connected and secure embedded control solutions. 
              Our easy-to-use development tools and comprehensive product portfolio enable customers to create optimal designs while reducing risk and time to market.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Link 
                href="/products" 
                className="bg-secondary text-white px-8 py-4 rounded font-bold hover:bg-opacity-90 transition-all flex items-center gap-2 shadow-lg shadow-secondary/20"
              >
                Explore Products <FaArrowRight size={14} />
              </Link>
              <Link 
                href="/solutions" 
                className="border-2 border-secondary text-secondary px-8 py-3.5 rounded font-bold hover:bg-secondary hover:text-white transition-all"
              >
                Our Solutions
              </Link>
            </div>
          </div>

          {/* Visual Element (Abstract Chip Representation) */}
          <div className="w-full md:w-1/2 relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Chip Base */}
              <div className="absolute inset-0 bg-neutral-dark rounded-xl shadow-2xl overflow-hidden border border-white/10 transform rotate-6 scale-95 animate-pulse-slow">
                {/* Circuit Lines */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-1/4 left-0 w-full h-px bg-primary"></div>
                  <div className="absolute top-2/4 left-0 w-full h-px bg-primary"></div>
                  <div className="absolute top-3/4 left-0 w-full h-px bg-primary"></div>
                  <div className="absolute left-1/4 top-0 h-full w-px bg-primary"></div>
                  <div className="absolute left-2/4 top-0 h-full w-px bg-primary"></div>
                  <div className="absolute left-3/4 top-0 h-full w-px bg-primary"></div>
                </div>
                {/* Logo in Center */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-primary/90 p-6 rounded-lg backdrop-blur-sm transform -rotate-6">
                      <span className="text-4xl font-black text-white italic">ic</span>
                   </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl animate-bounce-slow"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Statistics Strip */}
      <div className="w-full bg-neutral-light border-t border-gray-100 py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Products", value: "125K+" },
              { label: "Customers", value: "120K+" },
              { label: "Patents", value: "16K+" },
              { label: "Employees", value: "22K+" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-3xl font-black text-secondary">{stat.value}</span>
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
