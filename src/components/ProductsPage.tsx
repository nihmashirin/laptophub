import React, { useState, useMemo } from 'react';
import { Laptop, Category } from '../types';
import ProductCard from './ProductCard';
import { Laptop as LaptopIcon, Gamepad2, GraduationCap, Briefcase, Apple, Search, SlidersHorizontal, ArrowUpDown, HelpCircle } from 'lucide-react';

interface ProductsPageProps {
  laptops: Laptop[];
  categories: Category[];
  onImageClick: (laptopId: string) => void;
  onAddToCart: (laptop: Laptop) => void;
  initialSelectedCategory?: string;
}

export default function ProductsPage({ 
  laptops, 
  categories,
  onImageClick, 
  onAddToCart, 
  initialSelectedCategory = 'All' 
}: ProductsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialSelectedCategory);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>('featured');

  // Sync category state if initial category prop changes
  React.useEffect(() => {
    setSelectedCategory(initialSelectedCategory);
  }, [initialSelectedCategory]);

  // Filter & sort laptops
  const filteredAndSortedLaptops = useMemo(() => {
    let result = [...laptops];

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(laptop => laptop.category === selectedCategory);
    }

    // Filter by Search Text
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(laptop => 
        laptop.name.toLowerCase().includes(term) ||
        laptop.brand.toLowerCase().includes(term) ||
        laptop.description.toLowerCase().includes(term) ||
        laptop.specs.processor.toLowerCase().includes(term)
      );
    }

    // Sort Laptops
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [laptops, selectedCategory, searchTerm, sortBy]);

  return (
    <div id="products-catalog-page" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in text-left">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
            Explore All Laptops
          </h1>
          <p className="mt-1.5 font-sans text-xs text-slate-400">
            Showing {filteredAndSortedLaptops.length} high quality laptops in our catalog
          </p>
        </div>

        {/* Category quick tabs in header */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`inline-flex items-center space-x-1.5 px-4.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 border border-indigo-500'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LaptopIcon className="h-3.5 w-3.5 shrink-0" />
            <span>All Laptops</span>
          </button>
          {categories.map((cat) => {
            const getCategoryIcon = (id: string) => {
              switch (id) {
                case 'Gaming Laptop':
                  return <Gamepad2 className="h-3.5 w-3.5 shrink-0" />;
                case 'Student Laptop':
                  return <GraduationCap className="h-3.5 w-3.5 shrink-0" />;
                case 'Business Laptop':
                  return <Briefcase className="h-3.5 w-3.5 shrink-0" />;
                case 'MacBook':
                  return <Apple className="h-3.5 w-3.5 shrink-0" />;
                default:
                  return <LaptopIcon className="h-3.5 w-3.5 shrink-0" />;
              }
            };

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center space-x-1.5 px-4.5 py-2.5 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 border border-indigo-500'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {getCategoryIcon(cat.id)}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-8 bg-slate-900/40 backdrop-blur border border-slate-800 p-4 rounded-2xl shadow-xl">
        {/* Search Input */}
        <div className="relative md:col-span-7">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by laptop name, processor, brand..."
            className="w-full rounded-xl border border-slate-800 bg-[#060814] pl-10 pr-4 py-3 font-sans text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white font-semibold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Sort selector */}
        <div className="relative md:col-span-5 flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 text-slate-400 shrink-0">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="font-sans text-xs font-semibold">Sort by:</span>
          </div>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="w-full rounded-xl border border-slate-800 bg-[#060814] px-3 py-3 font-sans text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="featured">Featured / New Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Alphabetical (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Row-based Layout: exactly 3 products in a row on desktops (lg:grid-cols-3) */}
      {filteredAndSortedLaptops.length > 0 ? (
        <div id="catalog-products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAndSortedLaptops.map((laptop) => (
            <ProductCard
              key={laptop.id}
              laptop={laptop}
              onImageClick={onImageClick}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center border border-slate-800 bg-slate-900/30 rounded-3xl p-12 text-center shadow-xl">
          <div className="h-14 w-14 flex items-center justify-center rounded-2xl bg-indigo-950/40 text-indigo-400 mb-4">
            <HelpCircle className="h-7 w-7" />
          </div>
          <h3 className="font-display font-extrabold text-lg text-white">No Laptops Found</h3>
          <p className="mt-1 font-sans text-xs text-slate-400 max-w-sm">
            We couldn't find any laptops matching your current search "{searchTerm}" or filter criteria. Try adjusting your keywords.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
            }}
            className="mt-5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
