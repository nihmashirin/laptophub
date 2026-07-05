import React, { useState } from 'react';
import { CartItem } from '../types';
import { Trash2, Plus, Minus, ShoppingBag, CreditCard, MessageSquare, ShieldCheck, Sparkles, Mail, MapPin, FileText } from 'lucide-react';

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (laptopId: string, delta: number) => void;
  onRemoveFromCart: (laptopId: string) => void;
  onClearCart: () => void;
  onContinueShopping: () => void;
}

export default function CartPage({
  cartItems,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onContinueShopping
}: CartPageProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingPostal, setShippingPostal] = useState('');
  const [shippingNotes, setShippingNotes] = useState('');
  const [enquiryMethod, setEnquiryMethod] = useState<'checkout' | 'whatsapp'>('checkout');
  const [formError, setFormError] = useState<string | null>(null);
  const [savedOrderText, setSavedOrderText] = useState('');
  const [savedWhatsAppUrl, setSavedWhatsAppUrl] = useState('');

  const copyTextToClipboard = (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      console.warn('Navigator clipboard failed, trying fallback', err);
    }

    try {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.width = "2em";
      textArea.style.height = "2em";
      textArea.style.padding = "0";
      textArea.style.border = "none";
      textArea.style.outline = "none";
      textArea.style.boxShadow = "none";
      textArea.style.background = "transparent";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    } catch (err) {
      console.error('Fallback copy failed', err);
      return false;
    }
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.laptop.price * item.quantity, 0);
  const estTax = subtotal * 0.08; // 8% mock tax
  const grandTotal = subtotal + estTax;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerEmail || !shippingAddress || !shippingCity || !shippingPostal) return;

    const waUrl = getWhatsAppCartEnquiryUrl();
    setSavedWhatsAppUrl(waUrl);

    setIsCheckingOut(true);
    setEnquiryMethod('checkout');
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutStep('success');
    }, 1500);
  };

  const getWhatsAppCartEnquiryUrl = () => {
    const header = `*New Order Enquiry from LaptopHub Website* \n\n`;
    const details = `*Customer Details:* \nName: ${customerName || 'Customer'}\nPhone: ${customerPhone || 'N/A'}\nEmail: ${customerEmail || 'N/A'}\n\n*Delivery Address:* \nStreet: ${shippingAddress || 'N/A'}\nCity: ${shippingCity || 'N/A'}\nPostal Code: ${shippingPostal || 'N/A'}${shippingNotes ? `\n\n*Delivery Notes:* \n${shippingNotes}` : ''}\n\n`;
    
    const itemsList = cartItems.map((item, index) => {
      const p = item.laptop;
      const productLink = `${window.location.origin}${window.location.pathname}?laptopId=${p.id}`;
      return `${index + 1}. *Product details:*
   - Brand: ${p.brand}
   - Product Name: ${p.name}
   - Model: ${p.name}
   - Price: AED ${p.price.toLocaleString()} each (Qty: ${item.quantity})
   - Link: ${productLink}`;
    }).join('\n\n');
    
    const footer = `\n\n*Total Order Value:* AED ${grandTotal.toLocaleString()} (incl. tax)\n\nIs this order ready for processing?`;
    
    return `https://wa.me/971568519225?text=${encodeURIComponent(header + details + itemsList + footer)}`;
  };

  const handleWhatsAppEnquiry = () => {
    if (!customerName.trim() || !customerPhone.trim() || !customerEmail.trim() || !shippingAddress.trim() || !shippingCity.trim() || !shippingPostal.trim()) {
      const errorMsg = 'Please fill in all customer and shipping details before sending your order.';
      setFormError(errorMsg);
      alert('Please fill in all customer and shipping details (Name, Phone, Email, Address, City, and Postal Code) before sending your order to WhatsApp.');
      return;
    }
    setFormError(null);
    setEnquiryMethod('whatsapp');
    const waUrl = getWhatsAppCartEnquiryUrl();
    setSavedWhatsAppUrl(waUrl);
    window.open(waUrl, '_blank');
    onClearCart();
    setCheckoutStep('success');
  };

  if (checkoutStep === 'success') {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center animate-fade-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-950/40 text-indigo-400 border border-indigo-900/30 mb-6 shadow-md shadow-indigo-500/10">
          <ShieldCheck className="h-8 w-8 text-indigo-400" />
        </div>
        <h2 className="font-display text-3xl font-extrabold text-white">Enquiry Submitted!</h2>
        <p className="mt-3 font-sans text-xs leading-relaxed text-slate-300">
          Thank you for choosing <strong>LaptopHub</strong>. Your enquiry has been captured. Our customer success team will contact you via phone or WhatsApp shortly to verify your order and arrange shipment details.
        </p>

        {/* Dynamic Recipient details summary */}
        <div className="mt-6 bg-[#0D1220] border border-slate-800 rounded-2xl p-5 text-left font-sans text-xs space-y-3.5 shadow-xl">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block border-b border-slate-800/80 pb-1.5">
            Captured Contact & Shipment Details
          </span>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Recipient Name</span>
              <span className="font-semibold text-slate-200 mt-0.5 block">{customerName}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Phone Number</span>
              <span className="font-semibold text-slate-200 mt-0.5 block">{customerPhone}</span>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Email Address</span>
              <span className="font-semibold text-slate-200 mt-0.5 block">{customerEmail}</span>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Delivery Address</span>
              <span className="font-semibold text-slate-200 mt-0.5 block">
                {shippingAddress}, {shippingCity} - {shippingPostal}
              </span>
            </div>
            {shippingNotes && (
              <div className="col-span-2">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Special Delivery Notes</span>
                <span className="text-slate-300 mt-0.5 block leading-relaxed italic">
                  "{shippingNotes}"
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Formatted order copy box (Highly visible for manual clipboard pasting) */}
        {savedOrderText && (
          <div className="mt-6 bg-[#080d19] border border-slate-800/80 rounded-2xl p-4 text-left font-sans text-xs shadow-inner">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                📋 Formatted Order Details (Copied to Clipboard)
              </span>
              <button
                onClick={() => {
                  copyTextToClipboard(savedOrderText);
                  alert("📋 Order details copied successfully to your clipboard!");
                }}
                className="text-[10px] px-2.5 py-1 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 border border-indigo-500/20 rounded font-bold transition-all cursor-pointer"
              >
                Copy Again
              </button>
            </div>
            <pre className="font-mono text-[10px] text-slate-300 leading-relaxed max-h-40 overflow-y-auto whitespace-pre-wrap bg-black/30 p-3 rounded-lg border border-slate-900 select-all">
              {savedOrderText}
            </pre>
          </div>
        )}

        <div className="mt-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 text-left">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-2">Order Actions</span>
          <p className="font-sans text-xs text-slate-400 mb-4 leading-relaxed">
            Want to speed up processing or enquire directly? Connect with our sales agent on WhatsApp:
          </p>
          <div className="max-w-xs mx-auto sm:mx-0">
            <button
              onClick={() => window.open(savedWhatsAppUrl || getWhatsAppCartEnquiryUrl(), '_blank')}
              className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white py-3 transition-colors cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Message via WhatsApp</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => {
              onClearCart();
              setCheckoutStep('cart');
              onContinueShopping();
            }}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
          >
            Shop More Laptops
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div id="empty-cart-view" className="mx-auto max-w-md px-4 py-16 text-center animate-fade-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-950/40 text-indigo-400 mb-5 border border-indigo-900/30 shadow-md">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h2 className="font-display text-2xl font-extrabold text-white">Your Cart is Empty</h2>
        <p className="mt-2 font-sans text-xs text-slate-400">
          Looks like you haven't added any high-performance laptops to your cart yet. Explore our top-tier collections and pick one today.
        </p>
        <button
          onClick={onContinueShopping}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white px-6 py-3.5 transition-all hover:scale-[1.01] cursor-pointer"
        >
          Browse Laptops Now
        </button>
      </div>
    );
  }

  return (
    <div id="shopping-cart-page" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-white mb-8">
        Your Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart items list (lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#0D1220] border border-slate-800/80 rounded-2xl shadow-xl overflow-hidden">
            <div className="p-4 bg-slate-950/45 border-b border-slate-800 hidden sm:grid sm:grid-cols-12 text-xs font-bold uppercase text-slate-400 tracking-wider">
              <span className="sm:col-span-6">Laptop Description</span>
              <span className="sm:col-span-2 text-center">Unit Price</span>
              <span className="sm:col-span-2 text-center">Quantity</span>
              <span className="sm:col-span-2 text-right">Total Price</span>
            </div>

            <div className="divide-y divide-slate-800/60">
              {cartItems.map((item) => (
                <div 
                  id={`cart-item-${item.laptop.id}`}
                  key={item.laptop.id} 
                  className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-12 items-center gap-4"
                >
                  {/* Image, Name, Category */}
                  <div className="flex items-center space-x-4 col-span-1 sm:col-span-6">
                    <img
                      src={item.laptop.imageUrl}
                      alt={item.laptop.name}
                      className="h-16 w-24 object-cover rounded-lg border border-slate-800 shrink-0 brightness-90"
                    />
                    <div className="min-w-0 text-left">
                      <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                        {item.laptop.brand}
                      </span>
                      <h3 className="font-display font-bold text-sm text-white truncate">
                        {item.laptop.name}
                      </h3>
                      <span className="font-sans text-[11px] text-slate-400">
                        {item.laptop.category}
                      </span>
                    </div>
                  </div>

                  {/* Unit price */}
                  <div className="flex sm:flex-col items-center justify-between sm:justify-center col-span-1 sm:col-span-2 sm:text-center">
                    <span className="sm:hidden font-sans text-xs text-slate-400">Unit Price</span>
                    <span className="font-display font-semibold text-slate-200 text-sm">
                      AED {item.laptop.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Increment/Decrement controls */}
                  <div className="flex items-center justify-between sm:justify-center col-span-1 sm:col-span-2">
                    <span className="sm:hidden font-sans text-xs text-slate-400">Quantity</span>
                    <div className="flex items-center space-x-1.5 bg-slate-950/40 border border-slate-800 rounded-lg p-1">
                      <button
                        onClick={() => onUpdateQuantity(item.laptop.id, -1)}
                        className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono text-xs font-bold text-white px-2 min-w-[1.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.laptop.id, 1)}
                        className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal price & Remove button */}
                  <div className="flex sm:flex-row items-center justify-between sm:justify-end col-span-1 sm:col-span-2 space-x-3 text-right">
                    <span className="sm:hidden font-sans text-xs text-slate-400">Subtotal</span>
                    <div className="flex items-center space-x-3.5">
                      <span className="font-display font-extrabold text-amber-400 text-sm">
                        AED {(item.laptop.price * item.quantity).toLocaleString()}
                      </span>
                      <button
                        onClick={() => onRemoveFromCart(item.laptop.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 rounded-md hover:bg-rose-950/20 transition-colors cursor-pointer"
                        title="Remove product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={onContinueShopping}
              className="px-5 py-2.5 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900 rounded-xl font-semibold text-xs transition-colors cursor-pointer"
            >
              &larr; Add More Laptops
            </button>
            <button
              onClick={onClearCart}
              className="text-xs font-semibold text-rose-400 hover:text-rose-300 hover:underline transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Invoice Summary Card & Checkout Panel (lg:col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#0D1220] border border-slate-800 rounded-3xl p-5 shadow-xl">
            <h2 className="font-display font-extrabold text-white text-lg mb-4">Invoice Summary</h2>
            <div className="space-y-3 font-sans text-xs pb-4 border-b border-slate-800/80">
              <div className="flex justify-between text-slate-400">
                <span>Items Subtotal</span>
                <span className="font-semibold text-slate-200">AED {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Tax (8%)</span>
                <span className="font-semibold text-slate-200">AED {estTax.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-baseline pt-4 mb-6">
              <span className="font-display font-extrabold text-slate-200 text-sm">Estimated Total</span>
              <span className="font-display font-black text-2xl text-amber-400">AED {grandTotal.toLocaleString()}</span>
            </div>

            {/* Direct Checkout form */}
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block border-b border-slate-800/80 pb-1.5">
                Customer Info
              </span>

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="text-left">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Mobile Phone</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+1 (555) 019-2834"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div className="text-left">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block border-b border-slate-800/80 pb-1.5 pt-2">
                Shipping Destination
              </span>

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="123 Main St, Apt 4B"
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="text-left">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    placeholder="San Francisco"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div className="text-left">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={shippingPostal}
                    onChange={(e) => setShippingPostal(e.target.value)}
                    placeholder="94105"
                    className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2.5 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="text-left">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Delivery Notes (Optional)</label>
                <textarea
                  value={shippingNotes}
                  onChange={(e) => setShippingNotes(e.target.value)}
                  placeholder="E.g. Ring doorbell twice, leave with receptionist..."
                  rows={2}
                  className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3.5 py-2 font-sans text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                />
              </div>

              {formError && (
                <div className="p-3 bg-rose-950/40 border border-rose-900/40 text-rose-300 rounded-xl font-sans text-[11px] text-center leading-relaxed animate-pulse">
                  ⚠️ {formError}
                </div>
              )}

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  disabled={isCheckingOut || !customerName || !customerPhone || !customerEmail || !shippingAddress || !shippingCity || !shippingPostal}
                  className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-900 disabled:opacity-40 disabled:text-slate-500 text-xs font-bold text-white py-3.5 transition-colors cursor-pointer shadow-lg shadow-indigo-950/40"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>{isCheckingOut ? 'Processing Checkout...' : 'Simulate Standard Checkout'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppEnquiry}
                  className="w-full inline-flex items-center justify-center space-x-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-3.5 transition-colors cursor-pointer shadow-lg shadow-emerald-950/40"
                >
                  <MessageSquare className="h-4 w-4 text-white" />
                  <span>Send Order to WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
