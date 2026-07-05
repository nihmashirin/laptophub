import React from 'react';
import { Laptop } from '../types';
import { Cpu, HardDrive, ShoppingCart, Info, Sparkles } from 'lucide-react';

interface ProductCardProps {
  key?: string | number;
  laptop: Laptop;
  onImageClick: (laptopId: string) => void;
  onAddToCart: (laptop: Laptop) => void;
}

export default function ProductCard({ laptop, onImageClick, onAddToCart }: ProductCardProps) {
  const discountPercent = laptop.originalPrice 
    ? Math.round(((laptop.originalPrice - laptop.price) / laptop.originalPrice) * 100) 
    : 0;

  return (
    <div 
      id={`product-card-${laptop.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0E1322] shadow-xl shadow-black/30 transition-all duration-300 hover:border-slate-700 hover:bg-[#12192D] hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:-translate-y-1"
    >
      {/* Laptop Image and Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#060814]">
        <img
          src={laptop.imageUrl}
          alt={laptop.name}
          onClick={() => onImageClick(laptop.id)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 cursor-pointer referrer-policy brightness-90 group-hover:brightness-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* Badges on image */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {laptop.isNewArrival && (
            <span className="inline-flex items-center space-x-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold tracking-wide uppercase text-white shadow-md">
              <Sparkles className="h-3 w-3" />
              <span>New</span>
            </span>
          )}
          {discountPercent > 0 && (
            <span className="inline-flex items-center rounded-lg bg-rose-500 px-2.5 py-1 text-xs font-semibold tracking-wide uppercase text-white shadow-md">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Category sticker on bottom right */}
        <div className="absolute bottom-3 right-3">
          <span className="rounded-lg bg-slate-950/80 border border-slate-800 backdrop-blur-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200">
            {laptop.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          {/* Brand */}
          <span className="font-sans text-xs font-bold tracking-wider uppercase text-indigo-400">
            {laptop.brand}
          </span>

          {/* Name - Clickable too */}
          <h3 
            onClick={() => onImageClick(laptop.id)}
            className="mt-1 font-display font-bold text-lg text-white line-clamp-1 hover:text-indigo-400 transition-colors cursor-pointer"
          >
            {laptop.name}
          </h3>

          {/* Specs Mini Icons Row */}
          <div className="my-3.5 grid grid-cols-2 gap-x-2 gap-y-1.5 border-t border-b border-slate-800/60 py-3 bg-slate-950/20 px-2 rounded-lg">
            <div className="flex items-center space-x-1.5 text-slate-300">
              <Cpu className="h-3.5 w-3.5 text-slate-500 shrink-0" />
              <span className="font-sans text-xs text-slate-300 truncate" title={laptop.specs.processor}>
                {laptop.specs.processor.split('(')[0]}
              </span>
            </div>
            <div className="flex items-center space-x-1.5 text-slate-300">
              <HardDrive className="h-3.5 w-3.5 text-slate-500 shrink-0" />
              <span className="font-sans text-xs text-slate-300 truncate" title={laptop.specs.storage}>
                {laptop.specs.storage} / {laptop.specs.ram}
              </span>
            </div>
          </div>

          {/* Description Snippet */}
          <p className="font-sans text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {laptop.description}
          </p>
        </div>

        {/* Price & Actions Footer */}
        <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-800/60">
          <div className="flex flex-col">
            {laptop.originalPrice && (
              <span className="font-sans text-xs font-medium text-slate-500 line-through">
                AED {laptop.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="font-display font-extrabold text-xl text-amber-400">
              AED {laptop.price.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => onImageClick(laptop.id)}
              className="p-2.5 rounded-xl border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              title="View Specifications & Enquire"
            >
              <Info className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={() => onAddToCart(laptop)}
              className="inline-flex items-center justify-center space-x-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 hover:shadow-md hover:shadow-indigo-500/20 transition-all active:scale-95 cursor-pointer"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
