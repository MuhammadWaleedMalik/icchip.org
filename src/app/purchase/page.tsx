"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight, FaSearch, FaPlus, FaShoppingCart, FaTimes, FaCheck, FaArrowRight, FaArrowLeft, FaEnvelope, FaPhone, FaBuilding, FaUser, FaMapMarkerAlt } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#0070BA";
const DARK_BLUE = "#002147";
const LIGHT_GRAY = "#F8F9FA";
const BORDER_GRAY = "#E5E7EB";
const SUCCESS_GREEN = "#28A745";

// ============================================================================
// SINGLE IMAGE ARRAY - All images come from this one array
// ============================================================================
const imagesArray = {
  product1: "/7.png",
  product2: "/7.png",
  product3: "/7.png",
  product10: "/7.png",
  product11: "/7.png",
  uploadCode: "/7.png",
  findProducts: "/7.png",
  crossReference: "/7.png",
};

// ============================================================================
// PRODUCT CATEGORIES DATA
// ============================================================================
const productCategories = [
  "Aerospace and Defense", "Analog", "Clock and Timing", "Development Tools",
  "Display and LED Drivers", "Embedded Controllers and Super I/O", "Field-Programmable Gate Arrays (FPGAs)",
  "High-Speed Networking and Video", "Interface and Connectivity", "Memory", "Microcontrollers and Microprocessors",
  "Power Management", "Power over Ethernet (PoE)", "Security Products", "Smart Energy/Metering",
  "Storage", "Touch and Gesture", "Wireless Connectivity",
];

// ============================================================================
// FEATURED PRODUCTS DATA
// ============================================================================
const featuredProducts = [
  { id: 1, name: "LAN96459F-I/8MW", description: "9 port Ethernet Switch with Full Features", imageKey: "product1", price: "$24.50", stock: "In Stock" },
  { id: 2, name: "MCP1781T-5002H/DCVAO", description: "200mA High Voltage Low drop out Regulator", imageKey: "product2", price: "$1.85", stock: "In Stock" },
  { id: 3, name: "MCP1781-3302H/DC", description: "200mA High Voltage Low drop out Regulator", imageKey: "product3", price: "$1.85", stock: "In Stock" },
  { id: 10, name: "PAC1711T-1E/3P", description: "12 Bit, 42V", imageKey: "product10", price: "$1.25", stock: "In Stock" },
  { id: 11, name: "PIC32CM6408PL10032-I/PT", description: "CM0+, 64KB, 24MHz, 5V", imageKey: "product11", price: "$4.95", stock: "In Stock" },
];

// ============================================================================
// TOOLS & RESOURCES DATA
// ============================================================================
const toolsData = [
  {
    id: 1,
    title: "Upload Your Code to a Microchip Device",
    description: "Save time and reduce costs by programming your devices and purchasing directly from Microchip—simple, fast, and reliable.",
    ctaText: "Start Programming Your Device",
    imageKey: "uploadCode",
  },
  {
    id: 2,
    title: "Find Products, Tools, and Resources Related to Your Device",
    description: "Easily discover compatible products, tools, reference designs, and resources—everything you need to complete your design.",
    ctaText: "Find Parts & Tools Related to Your Device",
    imageKey: "findProducts",
  },
  {
    id: 3,
    title: "Find Your Microchip Equivalent",
    description: "Provide a competitor's part number to receive equivalent Microchip parts, along with real-time inventory, pricing, and purchasing options.",
    ctaText: "Start Cross Reference Search",
    imageKey: "crossReference",
  },
];

// ============================================================================
// PURCHASE MODAL - MULTI-STEP FORM
// ============================================================================
type Step = 1 | 2 | 3 | 4;

interface PurchaseFormData {
  // Step 1: Product Info
  productName: string;
  quantity: string;
  
  // Step 2: Contact Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Step 3: Shipping Info
  company: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  
  // Step 4: Payment Info
  paymentMethod: "credit_card" | "purchase_order" | "bank_transfer";
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  poNumber?: string;
}

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: typeof featuredProducts[0] | null;
  onSubmit: (data: PurchaseFormData) => void;
}

function PurchaseModal({ isOpen, onClose, product, onSubmit }: PurchaseModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<PurchaseFormData>({
    productName: product?.name || "",
    quantity: "1",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    paymentMethod: "credit_card",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  if (!isOpen || !product) return null;

  const updateForm = (field: keyof PurchaseFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step === 1 && !formData.quantity) return;
    if (step === 2 && (!formData.firstName || !formData.lastName || !formData.email || !formData.phone)) return;
    if (step === 3 && (!formData.address || !formData.city || !formData.state || !formData.zipCode || !formData.country)) return;
    setStep(prev => (prev + 1) as Step);
  };

  const prevStep = () => {
    setStep(prev => (prev - 1) as Step);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    onSubmit(formData);
    setIsComplete(true);
    setIsSubmitting(false);
    
    // Close modal after 2 seconds
    setTimeout(() => {
      setIsComplete(false);
      setStep(1);
      setFormData({
        productName: "",
        quantity: "1",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        paymentMethod: "credit_card",
      });
      onClose();
    }, 2000);
  };

  const getTotalPrice = () => {
    const price = parseFloat(product.price.replace("$", ""));
    const qty = parseInt(formData.quantity) || 0;
    return `$${(price * qty).toFixed(2)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 transition-opacity" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>Purchase Product</h2>
              <p className="text-sm text-gray-500">Step {step} of 4</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
              <FaTimes size={24} />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="px-6 pt-4">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex flex-col items-center flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step >= s ? "text-white" : "bg-gray-200 text-gray-500"
                  }`} style={step >= s ? { backgroundColor: PRIMARY_COLOR } : {}}>
                    {step > s ? <FaCheck size={14} /> : s}
                  </div>
                  <span className="text-xs mt-1 hidden sm:block">
                    {s === 1 ? "Product" : s === 2 ? "Contact" : s === 3 ? "Shipping" : "Payment"}
                  </span>
                </div>
              ))}
            </div>
            <div className="relative mt-2">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-0 h-1 bg-[#0070BA] -translate-y-1/2 transition-all duration-300"
                style={{ width: `${(step - 1) * 33.33}%` }}></div>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6">
            {/* Step 1: Product Information */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-20 h-20 relative flex-shrink-0 bg-white rounded-lg flex items-center justify-center">
                    <Image
                      src={(imagesArray as any)[product.imageKey] || "/images/placeholder.png"}
                      alt={product.name}
                      width={70}
                      height={70}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{product.name}</h3>
                    <p className="text-sm text-gray-500">{product.description}</p>
                    <div className="flex gap-3 mt-1">
                      <span className="text-lg font-bold" style={{ color: PRIMARY_COLOR }}>{product.price}</span>
                      <span className={`text-sm ${product.stock === "In Stock" ? "text-green-600" : "text-orange-600"}`}>
                        {product.stock}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => updateForm("quantity", e.target.value)}
                    min="1"
                    className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                  />
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Order Summary</p>
                  <div className="flex justify-between mt-2">
                    <span>{formData.quantity} x {product.name}</span>
                    <span className="font-semibold">${(parseFloat(product.price.replace("$", "")) * parseInt(formData.quantity || "0")).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span style={{ color: PRIMARY_COLOR }}>{getTotalPrice()}</span>
                  </div>
                </div>
              </div>
            )}
            
            {/* Step 2: Contact Information */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => updateForm("firstName", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => updateForm("lastName", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      placeholder="you@company.com"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <div className="relative">
                    <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateForm("phone", e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <div className="relative">
                    <FaBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => updateForm("company", e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                </div>
              </div>
            )}
            
            {/* Step 3: Shipping Information */}
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => updateForm("address", e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => updateForm("city", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">State/Province *</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => updateForm("state", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ZIP/Postal Code *</label>
                    <input
                      type="text"
                      value={formData.zipCode}
                      onChange={(e) => updateForm("zipCode", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                    <select
                      value={formData.country}
                      onChange={(e) => updateForm("country", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="JP">Japan</option>
                      <option value="CN">China</option>
                      <option value="IN">India</option>
                      <option value="SG">Singapore</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
            
            {/* Step 4: Payment Information */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method *</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => updateForm("paymentMethod", "credit_card")}
                      className={`p-3 border rounded-lg text-center transition ${
                        formData.paymentMethod === "credit_card" 
                          ? "border-[#0070BA] bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      💳 Credit Card
                    </button>
                    <button
                      onClick={() => updateForm("paymentMethod", "purchase_order")}
                      className={`p-3 border rounded-lg text-center transition ${
                        formData.paymentMethod === "purchase_order" 
                          ? "border-[#0070BA] bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      📄 Purchase Order
                    </button>
                    <button
                      onClick={() => updateForm("paymentMethod", "bank_transfer")}
                      className={`p-3 border rounded-lg text-center transition ${
                        formData.paymentMethod === "bank_transfer" 
                          ? "border-[#0070BA] bg-blue-50" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      🏦 Bank Transfer
                    </button>
                  </div>
                </div>
                
                {formData.paymentMethod === "credit_card" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                        <input type="text" placeholder="MM/YY" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                        <input type="text" placeholder="123" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                      </div>
                    </div>
                  </div>
                )}
                
                {formData.paymentMethod === "purchase_order" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Order Number</label>
                    <input
                      type="text"
                      placeholder="PO-12345"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0070BA]"
                    />
                  </div>
                )}
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Amount Due:</span>
                    <span className="text-2xl font-bold" style={{ color: PRIMARY_COLOR }}>{getTotalPrice()}</span>
                  </div>
                </div>
              </div>
            )}
            
            {/* Success Message */}
            {isComplete && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheck size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Order Submitted Successfully!</h3>
                <p className="text-gray-600">Thank you for your purchase. You will receive a confirmation email shortly.</p>
              </div>
            )}
            
            {/* Navigation Buttons */}
            {!isComplete && (
              <div className="flex justify-between mt-8 pt-4 border-t">
                {step > 1 && (
                  <button
                    onClick={prevStep}
                    className="flex items-center gap-2 px-6 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    <FaArrowLeft size={14} /> Back
                  </button>
                )}
                <div className="flex-1"></div>
                {step < 4 ? (
                  <button
                    onClick={nextStep}
                    className="flex items-center gap-2 px-6 py-2 rounded-lg font-semibold text-white transition hover:opacity-90"
                    style={{ backgroundColor: PRIMARY_COLOR }}
                  >
                    Continue <FaArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-6 py-2 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                    style={{ backgroundColor: SUCCESS_GREEN }}
                  >
                    {isSubmitting ? "Processing..." : "Place Order"} <FaCheck size={14} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function MicrochipDirectClone() {
  const [orderRows, setOrderRows] = useState([
    { id: 1, partNumber: "", quantity: "1", requestDate: "", estimatedDelivery: "", pricePerUnit: "", subtotal: "" },
  ]);
  const [selectedProduct, setSelectedProduct] = useState<typeof featuredProducts[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePurchase = (product: typeof featuredProducts[0]) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleOrderSubmit = (data: any) => {
    console.log("Order submitted:", data);
    // Here you would typically send this to your backend API
  };

  const addAnotherPart = () => {
    setOrderRows([...orderRows, { id: orderRows.length + 1, partNumber: "", quantity: "1", requestDate: "", estimatedDelivery: "", pricePerUnit: "", subtotal: "" }]);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      
      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        
        {/* SECTION 1: SEARCH BY CATEGORY */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6 pb-2 border-b" style={{ color: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}>
            Search by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {productCategories.map((category, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:shadow-md transition cursor-pointer group">
                <span className="text-sm text-gray-700 group-hover:text-[#0070BA] transition">{category}</span>
              </div>
            ))}
          </div>
          <div className="text-right mt-4">
            <Link href="/contact" className="text-sm font-medium hover:underline" style={{ color: PRIMARY_COLOR }}>
              Need Help with Device Selection? Contact Us →
            </Link>
          </div>
        </div>

        {/* SECTION 2: FEATURED PRODUCTS */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>Featured Products for You</h2>
            <div className="flex gap-4 text-sm">
              <button className="font-medium hover:underline" style={{ color: PRIMARY_COLOR }}>Most Popular & New Products</button>
              <button className="font-medium hover:underline" style={{ color: PRIMARY_COLOR }}>Popular Development Tools & Software</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <div 
                key={product.id} 
                className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition cursor-pointer"
                onClick={() => handlePurchase(product)}
              >
                <div className="w-full h-32 relative mb-3 bg-gray-100 rounded flex items-center justify-center">
                  <Image
                    src={(imagesArray as any)[product.imageKey] || "/images/placeholder.png"}
                    alt={product.name}
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>
                <div className="text-xs font-semibold text-[#0070BA] mb-1">MICROCHIP</div>
                <h3 className="font-bold text-sm mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="font-bold text-[#0070BA]">{product.price}</span>
                  <button 
                    className="px-3 py-1 bg-[#0070BA] text-white text-xs rounded hover:bg-[#005a8c] transition"
                    onClick={(e) => { e.stopPropagation(); handlePurchase(product); }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: TOOLS & RESOURCES CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {toolsData.map((tool) => (
            <div key={tool.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
              <div className="w-full h-40 relative mb-4 bg-gray-50 rounded-lg flex items-center justify-center">
                <Image
                  src={(imagesArray as any)[tool.imageKey] || "/images/placeholder.png"}
                  alt={tool.title}
                  width={200}
                  height={150}
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-lg mb-3 line-clamp-2" style={{ color: DARK_BLUE }}>{tool.title}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">{tool.description}</p>
              <button className="text-sm font-semibold hover:underline flex items-center gap-1" style={{ color: PRIMARY_COLOR }}>
                {tool.ctaText} <FaChevronRight className="text-xs" />
              </button>
            </div>
          ))}
        </div>

        {/* SECTION 4: READY TO ORDER TABLE */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Ready to Order? Add to Cart Instantly</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 text-left text-sm font-semibold border">Part Number (Optional)</th>
                  <th className="p-3 text-left text-sm font-semibold border">Quantity</th>
                  <th className="p-3 text-left text-sm font-semibold border">Request Date</th>
                  <th className="p-3 text-left text-sm font-semibold border">Estimated Delivery</th>
                  <th className="p-3 text-left text-sm font-semibold border">Price Per Unit</th>
                  <th className="p-3 text-left text-sm font-semibold border">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {orderRows.map((row) => (
                  <tr key={row.id} className="border-b">
                    <td className="p-2 border"><input type="text" placeholder="Type 2 or more characters" className="w-full p-2 border rounded text-sm" /></td>
                    <td className="p-2 border"><input type="text" value={row.quantity} className="w-20 p-2 border rounded text-sm" /></td>
                    <td className="p-2 border"><input type="date" className="w-full p-2 border rounded text-sm" /></td>
                    <td className="p-2 border text-sm text-gray-500">—</td>
                    <td className="p-2 border text-sm text-gray-500">—</td>
                    <td className="p-2 border text-sm text-gray-500">—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="flex justify-between items-center mt-4">
            <button onClick={addAnotherPart} className="flex items-center gap-2 text-sm font-medium hover:underline" style={{ color: PRIMARY_COLOR }}>
              <FaPlus className="text-xs" /> Add Another Part
            </button>
            <button className="flex items-center gap-2 px-6 py-2 rounded font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
              <FaShoppingCart /> Add to Cart
            </button>
          </div>
        </div>

        {/* SECTION 5: WHY PURCHASING FACTORY-DIRECT IS EASIER */}
        <div>
          <h2 className="text-xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Why Purchasing Factory-Direct Is Easier</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Products Direct from the Factory",
              "Direct Support from Specialists",
              "Real-Time Production Availability",
              "Customizable Device Programming",
              "Quick & Easy Large-Quantity Price Quotes",
              "Flexible Order Scheduling & Management"
            ].map((title, idx) => (
              <div key={idx} className="p-4 border-l-4" style={{ borderLeftColor: PRIMARY_COLOR }}>
                <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
                <p className="text-sm text-gray-600">Purchase with confidence knowing you're receiving products straight from the factory with dedicated support.</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="px-6 py-2 rounded font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: DARK_BLUE }}>
              Upgrade to a Business Account
            </button>
          </div>
        </div>
        
      </div>

      {/* Purchase Modal */}
      <PurchaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct}
        onSubmit={handleOrderSubmit}
      />
    </div>
  );
}