import React, { useState, useEffect } from 'react';
import { Laptop, CartItem, ContactDetails, Category } from './types';
import { DEFAULT_LAPTOPS } from './data/defaultProducts';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import CategoriesList from './components/CategoriesList';
import ProductsPage from './components/ProductsPage';
import CartPage from './components/CartPage';
import ContactPage from './components/ContactPage';
import AdminPanel from './components/AdminPanel';
import LaptopDetails from './components/LaptopDetails';
import ProductCard from './components/ProductCard';
import { Sparkles, Laptop as LaptopIcon, MessageSquare, Instagram, Heart, ArrowRight, Database } from 'lucide-react';
import { getCloudLaptops, saveCloudLaptop, deleteCloudLaptop, overwriteCloudLaptops } from './lib/laptopService';
import { getContactDetails, saveContactDetails, DEFAULT_CONTACT_DETAILS } from './lib/contactService';
import { getCloudCategories, saveCloudCategory, deleteCloudCategory } from './lib/categoryService';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [laptops, setLaptops] = useState<Laptop[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedLaptopId, setSelectedLaptopId] = useState<string | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [contactDetails, setContactDetails] = useState<ContactDetails>(DEFAULT_CONTACT_DETAILS);

  // Load laptops, categories and contact info from Firestore, and cart from LocalStorage on mount
  useEffect(() => {
    async function loadCloudData() {
      setIsLoading(true);
      try {
        const cloudLaptops = await getCloudLaptops();
        setLaptops(cloudLaptops);
        localStorage.setItem('laptophub_laptops_inventory', JSON.stringify(cloudLaptops));

        const cloudCategories = await getCloudCategories();
        setCategories(cloudCategories);

        const cloudContact = await getContactDetails();
        setContactDetails(cloudContact);
      } catch (error) {
        console.error('Error in initial load:', error);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadCloudData();

    const storedCart = localStorage.getItem('laptophub_cart');
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        setCart([]);
      }
    }
  }, []);

  // Save cart to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('laptophub_cart', JSON.stringify(cart));
  }, [cart]);

  // Deep linking: navigate to specific product if laptopId query param is present
  useEffect(() => {
    if (laptops.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const laptopId = params.get('laptopId');
    if (laptopId) {
      const found = laptops.some((lap) => lap.id === laptopId);
      if (found) {
        setSelectedLaptopId(laptopId);
        setActiveTab('laptop-details');
      }
    }
  }, [laptops]);

  // Save inventory to LocalStorage whenever it changes
  const saveInventory = (updatedInventory: Laptop[]) => {
    setLaptops(updatedInventory);
    localStorage.setItem('laptophub_laptops_inventory', JSON.stringify(updatedInventory));
  };

  // Cart operations
  const handleAddToCart = (laptop: Laptop) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.laptop.id === laptop.id);
      if (existingItem) {
        const updated = prevCart.map((item) =>
          item.laptop.id === laptop.id ? { ...item, quantity: item.quantity + 1 } : item
        );
        return updated;
      }
      return [...prevCart, { laptop, quantity: 1 }];
    });
    
    // Auto trigger notification or redirect to cart if they want to check out
    setActiveTab('cart');
  };

  const handleUpdateQuantity = (laptopId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.laptop.id === laptopId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      })
    );
  };

  const handleRemoveFromCart = (laptopId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.laptop.id !== laptopId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Admin operations
  const handleAddProduct = async (newLaptop: Laptop) => {
    const updated = [newLaptop, ...laptops];
    saveInventory(updated);
    await saveCloudLaptop(newLaptop);
  };

  const handleUpdateProduct = async (updatedLaptop: Laptop) => {
    const updated = laptops.map((lap) => (lap.id === updatedLaptop.id ? updatedLaptop : lap));
    saveInventory(updated);
    await saveCloudLaptop(updatedLaptop);
  };

  const handleDeleteProduct = async (laptopId: string) => {
    const updated = laptops.filter((lap) => lap.id !== laptopId);
    saveInventory(updated);
    await deleteCloudLaptop(laptopId);
    
    // Also remove from cart if active
    handleRemoveFromCart(laptopId);
  };

  const handleResetToDefaults = async () => {
    if (window.confirm('Are you sure you want to restore the default high-fidelity laptops database? This will overwrite your current inventory modifications.')) {
      saveInventory(DEFAULT_LAPTOPS);
      await overwriteCloudLaptops(DEFAULT_LAPTOPS);
    }
  };

  const handleBulkImport = async (importedLaptops: Laptop[]) => {
    saveInventory(importedLaptops);
    await overwriteCloudLaptops(importedLaptops);
  };

  const handleUpdateContactDetails = async (newDetails: ContactDetails) => {
    setContactDetails(newDetails);
    await saveContactDetails(newDetails);
  };

  const handleAddCategory = async (newCategory: Category) => {
    const updated = [...categories, newCategory];
    setCategories(updated);
    await saveCloudCategory(newCategory);
  };

  const handleUpdateCategory = async (updatedCategory: Category) => {
    const updated = categories.map((c) => c.id === updatedCategory.id ? updatedCategory : c);
    setCategories(updated);
    await saveCloudCategory(updatedCategory);
  };

  const handleDeleteCategory = async (categoryId: string) => {
    const updated = categories.filter((c) => c.id !== categoryId);
    setCategories(updated);
    await deleteCloudCategory(categoryId);
  };

  // Click on a laptop image
  const handleLaptopImageClick = (id: string) => {
    setSelectedLaptopId(id);
    setActiveTab('laptop-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const newUrl = `${window.location.origin}${window.location.pathname}?laptopId=${id}`;
    window.history.pushState({ path: newUrl }, '', newUrl);
  };

  // Category selection on home page
  const handleCategorySelect = (category: string) => {
    setSelectedCategoryFilter(category);
    setActiveTab('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Computed properties
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const selectedLaptop = laptops.find((lap) => lap.id === selectedLaptopId);
  const newArrivals = laptops.filter((lap) => lap.isNewArrival);

  return (
    <div className="min-h-screen bg-[#060814] text-slate-200 font-sans flex flex-col justify-between selection:bg-indigo-500/30 selection:text-indigo-200 pb-16 md:pb-0">
      {/* Dynamic Navigation Bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'product') {
            setSelectedCategoryFilter('All');
          }
          if (tab !== 'laptop-details') {
            const newUrl = `${window.location.origin}${window.location.pathname}`;
            window.history.pushState({ path: newUrl }, '', newUrl);
          }
        }} 
        cartCount={cartCount} 
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
              <Database className="h-5 w-5 text-indigo-400 absolute animate-pulse" />
            </div>
            <p className="text-sm font-semibold text-slate-300 font-sans">Connecting to Cloud Firestore...</p>
            <p className="text-xs text-slate-500 font-mono">Synchronizing laptop catalog securely</p>
          </div>
        ) : (
          <>
            {activeTab === 'home' && (
              <div className="space-y-4">
                {/* Banner block */}
                <Banner 
                  onExploreClick={() => handleCategorySelect('All')} 
                  onCategoryClick={handleCategorySelect} 
                />

                {/* Laptop categories */}
                <CategoriesList categories={categories} onCategorySelect={handleCategorySelect} />

                {/* New arrivals block */}
                <div id="new-arrivals-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/60">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <div className="flex items-center space-x-1">
                        <Sparkles className="h-4.5 w-4.5 text-indigo-400" />
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest font-sans">Fresh Inventory</span>
                      </div>
                      <h2 className="font-display text-3xl font-bold tracking-tight text-white mt-1">
                        New Arrivals
                      </h2>
                    </div>
                    <button
                      onClick={() => handleCategorySelect('All')}
                      className="font-sans text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center space-x-1 cursor-pointer group"
                    >
                      <span>Explore Catalog</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>

                  {/* Row-based layout displaying 3 in a row on desktop */}
                  {newArrivals.length > 0 ? (
                    <div id="new-arrivals-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {newArrivals.slice(0, 6).map((laptop) => (
                        <ProductCard
                          key={laptop.id}
                          laptop={laptop}
                          onImageClick={handleLaptopImageClick}
                          onAddToCart={handleAddToCart}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="font-sans text-xs text-slate-500 text-center py-6">
                      No new arrivals configured. Add laptops in the Admin panel and mark them as "New Arrival"!
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'product' && (
              <ProductsPage 
                laptops={laptops} 
                categories={categories}
                onImageClick={handleLaptopImageClick} 
                onAddToCart={handleAddToCart} 
                initialSelectedCategory={selectedCategoryFilter}
              />
            )}

            {activeTab === 'laptop-details' && selectedLaptop && (
              <LaptopDetails 
                laptop={selectedLaptop} 
                onBack={() => {
                  setActiveTab('product');
                  setSelectedLaptopId(null);
                  const newUrl = `${window.location.origin}${window.location.pathname}`;
                  window.history.pushState({ path: newUrl }, '', newUrl);
                }} 
                onAddToCart={handleAddToCart} 
                contactDetails={contactDetails}
              />
            )}

            {activeTab === 'cart' && (
              <CartPage 
                cartItems={cart} 
                onUpdateQuantity={handleUpdateQuantity} 
                onRemoveFromCart={handleRemoveFromCart} 
                onClearCart={handleClearCart} 
                onContinueShopping={() => handleCategorySelect('All')}
              />
            )}

            {activeTab === 'contact' && (
              <ContactPage contactDetails={contactDetails} />
            )}

            {activeTab === 'admin' && (
              <AdminPanel 
                laptops={laptops} 
                categories={categories}
                onAddProduct={handleAddProduct} 
                onUpdateProduct={handleUpdateProduct} 
                onDeleteProduct={handleDeleteProduct} 
                onResetToDefaults={handleResetToDefaults}
                onBulkImport={handleBulkImport}
                contactDetails={contactDetails}
                onUpdateContactDetails={handleUpdateContactDetails}
                onAddCategory={handleAddCategory}
                onUpdateCategory={handleUpdateCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            )}
          </>
        )}
      </main>

      {/* Aesthetic Compact Footer */}
      <footer className="bg-[#04060f] text-slate-400 border-t border-slate-900 font-sans text-xs py-6 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-3.5 text-center">
            
            {/* Branding */}
            <div className="flex items-center space-x-2">
              <LaptopIcon className="h-4.5 w-4.5 text-indigo-400" />
              <span className="font-display font-bold text-sm tracking-tight text-white">
                Laptop<span className="text-indigo-400">Hub</span>
              </span>
            </div>

            {/* Social channels compact below branding */}
            <div className="flex items-center justify-center gap-2.5">
              {contactDetails.whatsappUrl && (
                <button
onClick={() =>
  window.open(
    "https://wa.me/971568519225",
    "_blank"
  )
}                  className="flex items-center space-x-1 px-3 py-1.5 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-600/30 rounded-lg transition-all text-[11px] cursor-pointer"
                  title="WhatsApp"
                >
                  <MessageSquare className="h-3 w-3" />
                  <span>WhatsApp</span>
                </button>
              )}
              {contactDetails.instagramUrl && (
                <button
onClick={() =>
  window.open(
    "https://www.instagram.com/computer_shop_online?igsh=MXUxc3ZvN25tNHU0dw%3D%3D&utm_source=qr",
    "_blank"
  )
}                  className="flex items-center space-x-1 px-3 py-1.5 bg-purple-600/10 border border-purple-500/20 text-purple-400 hover:bg-purple-600/30 rounded-lg transition-all text-[11px] cursor-pointer"
                  title="Instagram"
                >
                  <Instagram className="h-3 w-3" />
                  <span>Instagram</span>
                </button>
              )}
            </div>

          </div>

          <hr className="border-slate-900 my-4" />

          <div className="flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[10px] gap-2">
            <p>© {new Date().getFullYear()} LaptopHub Store. All rights reserved.</p>
            <div className="flex items-center space-x-1">
              <span>Tech Reseller Hub</span>
              <Heart className="h-2.5 w-2.5 text-rose-500/50 fill-current" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
