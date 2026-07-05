import React, { useState } from 'react';
import { Laptop, ContactDetails } from '../types';
import { ShoppingCart, MessageSquare, ArrowLeft, CheckCircle, ShieldCheck, Truck, RefreshCw, Smartphone, Instagram, Share2, X } from 'lucide-react';

interface LaptopDetailsProps {
  laptop: Laptop;
  onBack: () => void;
  onAddToCart: (laptop: Laptop) => void;
  contactDetails?: ContactDetails;
}

export default function LaptopDetails({ laptop, onBack, onAddToCart, contactDetails }: LaptopDetailsProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [showEnquiryModal, setShowEnquiryModal] = useState<'none' | 'whatsapp' | 'instagram'>('none');
  const getProductMsg = () => {
    const productLink = `${window.location.origin}${window.location.pathname}?laptopId=${laptop.id}`;
    return `Hi! I would like to enquire about this product:
- Brand: ${laptop.brand}
- Product Name: ${laptop.name}
- Model: ${laptop.name}
- Price: AED ${laptop.price.toLocaleString()}
- Link: ${productLink}`;
  };

  const [customMsg, setCustomMsg] = useState(getProductMsg());

  const shareProduct = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?laptopId=${laptop.id}`);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const [copiedInstaMessage, setCopiedInstaMessage] = useState(false);

  const handleWhatsAppRedirect = () => {
    const finalUrl = `https://wa.me/971568519225?text=${encodeURIComponent(customMsg)}`;
    window.open(finalUrl, '_blank');
    setShowEnquiryModal('none');
  };

  const handleInstagramRedirect = () => {
    try {
      navigator.clipboard.writeText(customMsg);
    } catch (e) {
      console.warn("Clipboard copy failed:", e);
    }
    const instaProfileUrl = 'https://www.instagram.com/computer_shop_online?igsh=MXUxc3ZvN25tNHU0dw%3D%3D&utm_source=qr';
    window.open(instaProfileUrl, '_blank');
    setShowEnquiryModal('none');
  };

  return (
    <div id="laptop-details-section" className="mx-auto max-w-3xl px-3 sm:px-6 py-4 sm:py-8 animate-fade-in">
      {/* Back button and breadcrumbs */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to products</span>
        </button>
        <span className="font-mono text-[10px] sm:text-xs text-slate-500">ID: {laptop.id}</span>
      </div>

      {/* Main Grid: Left is Photo, Right is Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 bg-[#0D1220] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-slate-800 shadow-2xl">
        {/* Left column: High Quality Photo & Quick Badges (lg:col-span-6) */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] sm:aspect-[16/11] max-h-52 sm:max-h-72 lg:max-h-none overflow-hidden rounded-xl sm:rounded-2xl bg-slate-950 border border-slate-800 shadow-inner group">
            <img
              src={laptop.imageUrl}
              alt={laptop.name}
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105 transform-gpu brightness-90 hover:brightness-100"
            />
            {laptop.isNewArrival && (
              <span className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center rounded-md bg-indigo-600 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                New Arrival
              </span>
            )}
          </div>
        </div>


        {/* Right column: Specs, Description, and the 3 Buttons (lg:col-span-6) */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            {/* Header: Brand & Name */}
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-block font-sans text-[10px] sm:text-xs font-bold uppercase tracking-wider text-indigo-400">
                  {laptop.brand}
                </span>
                <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-0.5">
                  {laptop.name}
                </h1>
                <span className="inline-block mt-1.5 rounded-md bg-indigo-950/40 border border-indigo-900/40 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-indigo-300">
                  {laptop.category}
                </span>
              </div>
              
              <button
                onClick={shareProduct}
                className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
                title="Copy share link"
              >
                {copiedLink ? (
                  <span className="text-[10px] font-bold text-emerald-400">Copied!</span>
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Price Box */}
            <div className="mt-3.5 sm:mt-5 flex items-baseline space-x-2.5 bg-slate-950/40 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-800">
              <span className="font-display text-2xl sm:text-3xl font-black text-amber-400">
                AED {laptop.price.toLocaleString()}
              </span>
              {laptop.originalPrice && (
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-sans text-xs sm:text-sm font-medium text-slate-500 line-through">
                    AED {laptop.originalPrice.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-bold text-rose-400 bg-rose-950/40 border border-rose-900/30 px-1.5 py-0.5 rounded">
                    Save AED {(laptop.originalPrice - laptop.price).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            {/* Laptop Description */}
            <div className="mt-4 sm:mt-5">
              <h3 className="font-display font-bold text-xs sm:text-sm text-white">Overviews</h3>
              <p className="mt-1 sm:mt-2 font-sans text-[11px] sm:text-xs leading-relaxed text-slate-400">
                {laptop.description}
              </p>
            </div>

            {/* Specifications Details List */}
            <div className="mt-4 sm:mt-5 border-t border-slate-800/60 pt-4 sm:pt-5">
              <h3 className="font-display font-bold text-xs sm:text-sm text-white mb-2.5 sm:mb-3.5">Technical Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 sm:gap-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <div className="font-sans text-[11px] sm:text-xs">
                    <span className="text-slate-400 block text-[9px] sm:text-[10px]">Processor</span>
                    <span className="font-medium text-slate-200">{laptop.specs.processor}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <div className="font-sans text-[11px] sm:text-xs">
                    <span className="text-slate-400 block text-[9px] sm:text-[10px]">RAM / Memory</span>
                    <span className="font-medium text-slate-200">{laptop.specs.ram}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <div className="font-sans text-[11px] sm:text-xs">
                    <span className="text-slate-400 block text-[9px] sm:text-[10px]">Storage Unit</span>
                    <span className="font-medium text-slate-200">{laptop.specs.storage}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <div className="font-sans text-[11px] sm:text-xs">
                    <span className="text-slate-400 block text-[9px] sm:text-[10px]">Graphics Adaptor</span>
                    <span className="font-medium text-slate-200">{laptop.specs.graphics}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 sm:col-span-2">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <div className="font-sans text-[11px] sm:text-xs">
                    <span className="text-slate-400 block text-[9px] sm:text-[10px]">Display / Screen Resolution</span>
                    <span className="font-medium text-slate-200">{laptop.specs.screen}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons Block - The 3 Buttons Requested! */}
          <div className="mt-5 sm:mt-6 border-t border-slate-800/60 pt-4 sm:pt-5 space-y-2.5">
            {/* 1. Add to Cart Button */}
            <button
              onClick={() => onAddToCart(laptop)}
              className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs sm:text-sm font-bold text-white py-3 sm:py-3.5 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-indigo-950/40 cursor-pointer"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>

            {/* Social Enquiry Buttons Wrapper */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {/* 2. Enquiry in WhatsApp */}
              <button
                onClick={handleWhatsAppRedirect}
                className="inline-flex items-center justify-center space-x-2 rounded-xl bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/30 text-emerald-400 font-semibold text-[11px] sm:text-xs py-2.5 sm:py-3 transition-all cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
                <span>Enquiry in WhatsApp</span>
              </button>

              {/* 3. Enquiry in Instagram */}
              <button
                onClick={handleInstagramRedirect}
                className="inline-flex items-center justify-center space-x-2 rounded-xl bg-purple-600/15 hover:bg-purple-600/25 border border-purple-500/30 text-purple-400 font-semibold text-[11px] sm:text-xs py-2.5 sm:py-3 transition-all cursor-pointer"
              >
                <Instagram className="h-3.5 w-3.5 text-purple-400" />
                <span>Enquiry in Instagram</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Dialog Modals for Social Enquiries inside application to ensure no breakage if users have no WP app */}
      {showEnquiryModal !== 'none' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 animate-fade-in">
          <div className="relative w-full max-w-md bg-[#0D1220] rounded-3xl p-6 shadow-2xl border border-slate-800">
            {/* Header */}
            <div className="flex items-center space-x-3 mb-4">
              {showEnquiryModal === 'whatsapp' ? (
                <div className="p-2 bg-emerald-950/60 text-emerald-400 border border-emerald-900/40 rounded-xl">
                  <MessageSquare className="h-6 w-6" />
                </div>
              ) : (
                <div className="p-2 bg-purple-950/60 text-purple-400 border border-purple-900/40 rounded-xl">
                  <Instagram className="h-6 w-6" />
                </div>
              )}
              <div>
                <h3 className="font-display font-extrabold text-white">
                  {showEnquiryModal === 'whatsapp' ? 'WhatsApp Instant Enquiry' : 'Instagram Direct Message'}
                </h3>
                <p className="font-sans text-[10px] text-slate-400">Secure Direct Message connection to LaptopHub</p>
              </div>
            </div>

            {/* Customization instruction */}
            <p className="font-sans text-xs text-slate-400 mb-3 leading-relaxed">
              We have generated a custom message for your enquiry. You can review and customize it below:
            </p>

            <textarea
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="w-full h-32 rounded-xl border border-slate-800 bg-slate-950 p-3 font-sans text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none mb-4"
              placeholder="Type your message here..."
            />

            {copiedInstaMessage && (
              <div className="mb-4 bg-purple-950/40 border border-purple-900/30 text-purple-300 rounded-xl p-3 text-[11px] text-left flex items-start space-x-2 animate-pulse">
                <CheckCircle className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
                <span>Product details copied to clipboard! Opening Instagram... Paste this details in Direct Messages.</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center justify-end space-x-2.5">
              <button
                onClick={() => setShowEnquiryModal('none')}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              {showEnquiryModal === 'whatsapp' ? (
                <button
                  onClick={handleWhatsAppRedirect}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Send WhatsApp</span>
                </button>
              ) : (
                <button
                  onClick={handleInstagramRedirect}
                  disabled={copiedInstaMessage}
                  className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-rose-500 hover:from-purple-500 hover:to-rose-400 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center space-x-1.5 disabled:opacity-50"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>{copiedInstaMessage ? 'Copied Details!' : 'Open Instagram'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
