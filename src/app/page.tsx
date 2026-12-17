"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

// ============================================================================
// PAGE 1: SLIDER DATA
// ============================================================================
const sliderData = [
  {
    id: 1,
    heading: "Automate Your Purchasing With the ICChip purchasing API",
    subheading: "Reduce manual steps and accelerate procurement with a secure, scalable Purchasing API built to integrate seamlessly with your sourcing tools.",
    ctaText: "Sign Up Now",
    ctaLink: "/register",
    backgroundImage: "https://www.microchip.com/content/dam/mchp/mrt-dam/banners/corp/gr-25-109764-251103-corp-bnr-mcpserveratmicrochip-hpbanner-1440x280.jpg",
  },
  {
    id: 2,
    heading: "Get Answers Faster With Our New AI-Powered Search",
    subheading: "Find the right components, documentation, and support instantly with intelligent search that learns from your preferences.",
    ctaText: "Try AI Search",
    ctaLink: "/register",
    backgroundImage: "https://www.microchip.com/content/dam/mchp/mrt-dam/banners/md/gr-26-111164-260414-md-bnr-purchasing-api-hpbanner-bg-1440x280.jpg",
  },
  {
    id: 3,
    heading: "MASTERs 2026 – August 10-13",
    subheading: "JW Marriott Phoenix Desert Ridge Resort, Early Bird Pricing Still Available",
    ctaText: "Register Now",
    ctaLink: "/register",
    backgroundImage: "https://www.microchip.com/content/dam/mchp/mrt-dam/banners/corp/gr-25-109764-251103-corp-bnr-mcpserveratmicrochip-hpbanner-1440x280.jpg",
  },
  {
    id: 4,
    heading: "MASTERs 2026 – August 10-13",
    subheading: "JW Marriott Phoenix Desert Ridge Resort, Early Bird Pricing Still Available",
    ctaText: "Register Now",
    ctaLink: "/register",
    backgroundImage: "https://www.microchip.com/content/dam/mchp/mrt-dam/banners/corp/gr-25-109764-251103-corp-bnr-mcpserveratmicrochip-hpbanner-1440x280.jpg",
  }
];

// ============================================================================
// PAGES 2-7: FULL WIDTH IMAGES (with gaps between them)
// page 5 is clickable to signup, page 7 is clickable to signup
// ============================================================================
const imagePagesData = [
  {
    id: 1,
    imageUrl: "/1.png",
    alt: "Microchip Technology Showcase 1",
    isClickable: false,
    link: null,
  },
  {
    id: 2,
    imageUrl: "/2.png",
    alt: "Microchip Technology Showcase 2",
    isClickable: false,
    link: null,
  },
  {
    id: 3,
      imageUrl: "/3.png",
  alt: "Microchip Technology Showcase 3",
    isClickable: false,
    link: null,
  },
  {
    id: 4,
      imageUrl: "/4.png",
  alt: "Microchip Technology Showcase 4",
    isClickable: false,
    link: null,
  },
  {
    id: 5,
    imageUrl: "/5.png",
    alt: "Special Offer - Sign Up Today",
    isClickable: true,
    link: "/register",
  },
];

//<div class="ytmVideoCoverThumbnail" style="background-image: url(&quot;https://i.ytimg.com/vi/wshYak1G5iI/sddefault.jpg&quot;);"></div>
// ============================================================================
// PAGE 7: VIDEO SECTION (Text Left, Video Right)
// ============================================================================
const videoSectionData = {
  heading: "Experience Microchip Technology in Action",
  subheading: "See how our innovative solutions are transforming the electronics industry",
  paragraph: "Microchip Technology Inc. is committed to making innovative design easier through total system solutions that address critical challenges at the intersection of emerging technologies and durable end markets. Its easy-to-use development tools and comprehensive product portfolio support customers throughout the design process, from concept to completion. Headquartered in Chandler, Arizona, Microchip offers outstanding technical support and delivers solutions across the industrial, automotive, consumer, aerospace and defense, communications and computing markets.",
  videoUrl: "https://www.youtube.com/embed/wshYak1G5iI", // Using embed URL format for iframe compatibility
  videoTitle: "Microchip Technology Overview",
};

// ============================================================================
// PAGE 8: BLOG SECTION
// ============================================================================
const blogData = {
  heading: "Latest News & Insights",
  subheading: "Stay updated with Microchip's latest innovations and industry trends",
  posts: [
    {
      id: 1,
      title: "Microchip Expands its Family of Post-Quantum Ready Root of Trust Controllers",
      subheading: "Platform Root of Trust and secure boot controllers help system architects prepare for emerging mandates across data center and infrastructure platforms",
      description: "New controllers provide cryptographic agility and post-quantum readiness for next-generation systems requiring enhanced security.",
      imageUrl: "https://www.microchip.com/content/dam/mchp/mrt-dam/press-releases/2026/april/gr-26-113074-260415-scg-pr-ts1800-ts50xcontrollers-9x5-mrt494793.jpg",
      link: "/blog/post-quantum-trust-controllers",
      ctaText: "Learn more",
    },
    {
      id: 2,
      title: "New Plug-In Timing Module Delivers Precise, Reliable Synchronization",
      subheading: "For Data Centers and 5G Networks to Meet the Demands of AI and Next-Generation Connectivity",
      description: "Microchip's MD-990-0011-B timing module redefines the role of timing in transformative markets, making it possible for customers to seamlessly integrate advanced synchronization at any stage of development.",
      imageUrl: "https://www.microchip.com/content/dam/mchp/mrt-dam/press-releases/2026/april/gr-26-111587-260402-fts-bnr-timingmodule-prweb-628x628-mrt493651.jpg",
      link: "/blog/timing-module-precision",
      ctaText: "Learn more",
    },
    {
      id: 3,
      title: "Programmable Logic Redefined for Simpler, Smarter, Fully Integrated Designs",
      subheading: "Programmable Logic Redefined for Simpler, Smarter, Fully Integrated Designs",
      description: "Microchip's CLB-based PIC® MCUs combine programmable logic and embedded control in a single device to help reduce latency, cost and design complexity.",
      imageUrl: "https://www.microchip.com/content/dam/mchp/mrt-dam/press-releases/2026/april/gr-26-112953-260416-mcu-bnr-pic16f12376-pic18-prweb-628x628-mrt494862.jpg",
      link: "/blog/programmable-logic-redefined",
      ctaText: "Learn more",
    },
  ],
};

// ============================================================================
// LAST PAGE: CLICKABLE IMAGE TO SIGNUP
// ============================================================================
const lastImageData = {
  imageUrl: "/6.png",
  alt: "Join Microchip Community - Sign Up Today",
  link: "/register",
};

export default function MicrochipLandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play slider
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % sliderData.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      

      {/* ===== PAGE 1: SLIDER SECTION ===== */}
      <section className="relative h-84 overflow-hidden">
        {sliderData.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image with Next.js Image optimization */}
            <div className="relative w-full h-full">
              <Image
                src={slide.backgroundImage}
                alt={slide.heading}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
                quality={85}
              />
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
            
            {/* Content */}
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="max-w-5xl mx-auto px-0 text-left text-white">
                <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight">
                  {slide.heading}
                </h1>
                <p className="text-base md:text-lg lg:text-xl text-gray-200 mb-8 max-w-2xl">
                  {slide.subheading}
                </p>
                <Link
                  href={slide.ctaLink}
                  className="inline-block px-8 py-3 rounded-lg font-semibold text-base transition transform hover:scale-105"
                  style={{ backgroundColor: "white", color: "green" }}
                >
                  {slide.ctaText} →
                </Link>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition z-30"
          aria-label="Previous slide"
        >
          <FaChevronLeft className="text-white text-xl" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition z-30"
          aria-label="Next slide"
        >
          <FaChevronRight className="text-white text-xl" />
        </button>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {sliderData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === index ? "w-8 bg-[#6DB341]" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ===== PAGES 2-7: FULL WIDTH IMAGES WITH GAPS ===== */}
      {imagePagesData.map((imagePage) => (
        <section key={imagePage.id} className="w-full py-6 md:py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="relative w-full h-auto rounded-xl overflow-hidden ">
              {imagePage.isClickable ? (
                <Link href={imagePage.link || "/register"} className="block cursor-pointer">
                  <Image
                    src={imagePage.imageUrl}
                    alt={imagePage.alt}
                    width={1920}
                    height={600}
                    className="w-full h-auto object-cover hover:opacity-95 transition-opacity"
                    quality={85}
                    loading="lazy"
                  />
                </Link>
              ) : (
                <Image
                  src={imagePage.imageUrl}
                  alt={imagePage.alt}
                  width={1920}
                  height={600}
                  className="w-full h-auto object-cover"
                  quality={85}
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </section>
      ))}

      {/* ===== PAGE 8: VIDEO SECTION (Text Left, Video Right) ===== */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl bg-[#1C355E] mx-4 md:mx-auto p-6 md:p-12 rounded-2xl flex flex-col lg:flex-row items-center gap-8 md:gap-12">
          <div className="flex-1 w-full">
           
            <p className="text-gray-200 leading-relaxed">
              {videoSectionData.paragraph}
            </p>
          </div>
          <div className="flex-1 w-full">
            <div className="relative pb-[56.25%] h-0 rounded-xl overflow-hidden shadow-xl">
              <iframe
                src={videoSectionData.videoUrl}
                title={videoSectionData.videoTitle}
                className="absolute top-0 left-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 9: BLOG SECTION ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              {blogData.heading}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {blogData.subheading}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogData.posts.map((post) => (
              <article 
                key={post.id} 
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    quality={80}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-3 leading-tight line-clamp-2 hover:underline cursor-pointer" style={{ color: PRIMARY_COLOR }}>
                    {post.title}
                  </h3>
                  <p className="text-sm font-semibold text-gray-500 mb-2">
                    {post.subheading}
                  </p>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.description}
                  </p>
                  <Link 
                    href={post.link}
                    className="mt-auto inline-flex items-center gap-1 text-sm font-medium hover:gap-2 transition-all"
                    style={{ color: ACCENT_COLOR }}
                  >
                    {post.ctaText} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LAST PAGE: CLICKABLE IMAGE TO SIGNUP ===== */}
      <section className="w-full py-6 md:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Link href={lastImageData.link} className="block cursor-pointer">
            <div className="relative w-full h-auto rounded-xl overflow-hidden shadow-lg">
              <Image
                src={lastImageData.imageUrl}
                alt={lastImageData.alt}
                width={1920}
                height={400}
                className="w-full h-auto object-cover hover:opacity-95 transition-opacity"
                quality={85}
                loading="lazy"
              />
            </div>
          </Link>
        </div>
      </section>
      
    </div>
  );
}