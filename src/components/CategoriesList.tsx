import React from 'react';
import { Category } from '../types';
import { Gamepad2, GraduationCap, Briefcase, Apple, Laptop } from 'lucide-react';

interface CategoriesListProps {
  categories: Category[];
  onCategorySelect: (categoryId: string) => void;
}

export default function CategoriesList({ categories, onCategorySelect }: CategoriesListProps) {
  // Map icons to categories dynamically
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'Gaming Laptop':
        return <Gamepad2 className="h-6 w-6 text-indigo-400" />;
      case 'Student Laptop':
        return <GraduationCap className="h-6 w-6 text-indigo-400" />;
      case 'Business Laptop':
        return <Briefcase className="h-6 w-6 text-indigo-400" />;
      case 'MacBook':
        return <Apple className="h-6 w-6 text-indigo-400" />;
      default:
        return <Laptop className="h-6 w-6 text-indigo-400" />;
    }
  };

  const getBadgeStyle = (id: string) => {
    switch (id) {
      case 'Gaming Laptop':
        return 'bg-red-950/30 text-red-400 border-red-900/30';
      case 'Student Laptop':
        return 'bg-emerald-950/30 text-emerald-400 border-emerald-900/30';
      case 'Business Laptop':
        return 'bg-blue-950/30 text-blue-400 border-blue-900/30';
      case 'MacBook':
        return 'bg-purple-950/30 text-purple-400 border-purple-900/30';
      default:
        return 'bg-indigo-950/30 text-indigo-400 border-indigo-900/30';
    }
  };

  return (
    <div id="categories-section" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-left">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Shop by Category
        </h2>
        <p className="mt-3 font-sans text-xs text-slate-400 leading-relaxed">
          Select a category to view high-performance machines engineered specifically for your lifestyle and workflow requirements.
        </p>
      </div>

      <div id="categories-grid" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <div
            id={`category-card-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
            key={cat.id}
            onClick={() => onCategorySelect(cat.id)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/35 p-6 shadow-md hover:shadow-2xl hover:border-indigo-500/40 hover:bg-[#0D121F]/60 transition-all duration-300 hover:-translate-y-1 cursor-pointer text-left"
          >
            <div>
              {/* Category Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-950/40 transition-colors group-hover:bg-indigo-900/50 mb-5">
                {getCategoryIcon(cat.id)}
              </div>
              
              {/* Name & Count badge */}
              <div className="flex items-center space-x-2">
                <h3 className="font-display font-bold text-lg text-white transition-colors group-hover:text-indigo-400">
                  {cat.name}
                </h3>
              </div>

              {/* Description */}
              <p className="mt-3 font-sans text-xs leading-relaxed text-slate-400">
                {cat.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium ${getBadgeStyle(cat.id)}`}>
                Browse Collections
              </span>
              <span className="font-sans text-xs font-semibold text-indigo-400 group-hover:translate-x-1 transition-transform inline-flex items-center space-x-1">
                <span>Explore</span>
                <span>&rarr;</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
