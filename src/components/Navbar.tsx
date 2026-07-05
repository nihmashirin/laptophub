import React from 'react';
import { Laptop as LaptopIcon, Home, ShoppingBag, ShoppingCart, Mail, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
}

export default function Navbar({ activeTab, setActiveTab, cartCount }: NavbarProps) {
  return (
    <header id="main-header" className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#060814]/85 backdrop-blur-md">
      <div id="navbar-container" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div 
          id="logo-brand" 
          className="flex cursor-pointer items-center space-x-2 group"
          onClick={() => setActiveTab('home')}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white transition-all group-hover:bg-indigo-500 shadow-lg shadow-indigo-500/20">
            <LaptopIcon className="h-5.5 w-5.5 transition-transform group-hover:rotate-6" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Laptop<span className="text-indigo-400">Hub</span>
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav id="nav-menu" className="hidden md:flex items-center space-x-8">
          <button
            id="nav-link-home"
            onClick={() => setActiveTab('home')}
            className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'home' 
                ? 'text-indigo-400 font-semibold' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            id="nav-link-product"
            onClick={() => setActiveTab('product')}
            className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'product' || activeTab === 'laptop-details'
                ? 'text-indigo-400 font-semibold' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Products
          </button>
          <button
            id="nav-link-cart"
            onClick={() => setActiveTab('cart')}
            className={`relative font-sans text-sm font-medium transition-colors cursor-pointer flex items-center space-x-1 ${
              activeTab === 'cart' 
                ? 'text-indigo-400 font-semibold' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-[#060814] animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
          <button
            id="nav-link-contact"
            onClick={() => setActiveTab('contact')}
            className={`font-sans text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'contact' 
                ? 'text-indigo-400 font-semibold' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Contact
          </button>
          <span className="h-4 w-px bg-slate-800"></span>
          <button
            id="nav-link-admin"
            onClick={() => setActiveTab('admin')}
            className={`flex items-center space-x-1 rounded-lg px-3 py-1.5 font-sans text-xs font-semibold tracking-wide uppercase transition-all cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white ring-1 ring-slate-800'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Admin Control</span>
          </button>
        </nav>

        {/* Mobile Action Buttons */}
        <div id="mobile-actions" className="flex items-center space-x-3 md:hidden">
          <button
            id="mobile-nav-cart"
            onClick={() => setActiveTab('cart')}
            className={`relative p-2 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'cart' ? 'bg-indigo-950/50 text-indigo-400' : 'text-slate-400'
            }`}
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            id="mobile-nav-admin"
            onClick={() => setActiveTab('admin')}
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'admin' ? 'bg-amber-950/50 text-amber-400' : 'text-slate-400'
            }`}
            title="Admin Panel"
          >
            <ShieldAlert className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Nav Sub-bar */}
      <div id="mobile-subbar" className="flex md:hidden items-center justify-around border-t border-slate-800/80 bg-[#090C19]/90 backdrop-blur-md px-2 py-2">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center space-y-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
            activeTab === 'home' ? 'text-indigo-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Home className="h-4.5 w-4.5" />
          <span>Home</span>
        </button>
        <button
          onClick={() => setActiveTab('product')}
          className={`flex flex-col items-center space-y-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
            activeTab === 'product' || activeTab === 'laptop-details' ? 'text-indigo-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          <span>Products</span>
        </button>
        <button
          onClick={() => setActiveTab('contact')}
          className={`flex flex-col items-center space-y-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
            activeTab === 'contact' ? 'text-indigo-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Mail className="h-4.5 w-4.5" />
          <span>Contact</span>
        </button>
      </div>
    </header>
  );
}
