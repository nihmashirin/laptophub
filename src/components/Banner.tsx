import React from 'react';
import { ArrowRight, Sparkles, ShoppingCart, ShieldCheck, Zap, Award } from 'lucide-react';

interface BannerProps {
  onExploreClick: () => void;
  onCategoryClick: (category: string) => void;
}

export default function Banner({ onExploreClick, onCategoryClick }: BannerProps) {
  return (
    <div id="hero-banner" className="relative overflow-hidden bg-gradient-to-br from-[#090C16] via-[#121727] to-[#060814] px-6 py-16 sm:px-8 sm:py-24 lg:px-12 rounded-3xl mx-4 my-6 border border-slate-800/80 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
      {/* Background radial accent */}
      <div className="absolute top-0 right-0 -mt-24 -mr-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -mb-24 -ml-24 h-96 w-96 rounded-full bg-[#D4AF37]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-12 lg:items-center">
          {/* Text content block */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase text-indigo-300 ring-1 ring-indigo-400/20 animate-pulse">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>Premium Tech Hub</span>
            </div>
            
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Elevate Your Power with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-amber-300">LaptopHub</span>
            </h1>
            
            <p className="max-w-xl text-base sm:text-lg text-slate-300 font-sans font-light leading-relaxed">
              Discover industry-leading notebooks engineered for high-performance gaming, elite academic research, ultra-reliable business workflows, and fluid creative design.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-950/60 cursor-pointer group"
              >
                <span>Browse Inventory</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={() => onCategoryClick('Gaming Laptop')}
                className="inline-flex items-center justify-center rounded-xl bg-slate-900/60 border border-slate-800 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-800/80 hover:text-white hover:border-slate-700 transition-all cursor-pointer backdrop-blur-sm"
              >
                View Gaming Beasts
              </button>
            </div>

            {/* Quick mini stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-300">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-slate-300 font-sans">100% Genuine</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-300">
                  <Zap className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-slate-300 font-sans">Express Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-300">
                  <Award className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-slate-300 font-sans">Premium Warranty</span>
              </div>
            </div>
          </div>

          {/* Visual card grid/mock image */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[400px] lg:max-w-none rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950/60 p-2.5">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80" 
                alt="Elite Gaming Laptop"
                className="w-full h-auto object-cover rounded-xl shadow-inner brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none rounded-xl" />
              <div className="absolute bottom-5 left-5 right-5 text-left bg-[#090C16]/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-800">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest font-sans">Hot Deal</span>
                    <h3 className="font-display font-bold text-sm text-white">ROG Zephyrus G14</h3>
                  </div>
                  <span className="text-xs font-black text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md ring-1 ring-amber-400/20">AED 5,999</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
