import React from 'react';
import { SlidersHorizontal, ChevronDown, ListFilter } from 'lucide-react';

export default function Filter({
  id,
  selectedLanguage = 'all',
  setSelectedLanguage,
  selectedCategory = 'all',
  setSelectedCategory,
  selectedSort = 'newest',
  setSelectedSort,
  showFavoritesOnly = false,
  setShowFavoritesOnly,
  className = ''
}) {
  const filterId = id || 'filter-' + Math.floor(Math.random() * 1000);

  const languages = [
    { value: 'all', label: 'All Languages' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'css', label: 'CSS' },
    { value: 'rust', label: 'Rust' },
    { value: 'sql', label: 'SQL' },
    { value: 'devops', label: 'DevOps / Docker' },
    { value: 'html', label: 'HTML' }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Frontend', label: 'Frontend' },
    { value: 'Backend', label: 'Backend' },
    { value: 'Database', label: 'Database' },
    { value: 'Utilities', label: 'Utilities' },
    { value: 'DevOps', label: 'DevOps' },
    { value: 'Security', label: 'Security' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'alphabetical', label: 'A-Z (Title)' }
  ];

  return (
    <div id={filterId} className={`w-full flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border border-slate-100 rounded-xl bg-slate-55/10 bg-white/70 backdrop-blur-md shadow-xs ${className}`}>
      <div className="flex flex-wrap items-center gap-3">
        {/* Language Select */}
        <div className="flex flex-col gap-1 min-w-[140px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Language</span>
          <div className="relative">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg py-2 pl-3 pr-8 border border-slate-200/60 outline-hidden transition-all focus:border-slate-900 focus:ring-2 focus:ring-slate-900/5 cursor-pointer appearance-none"
            >
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Category Select */}
        <div className="flex flex-col gap-1 min-w-[140px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Category</span>
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg py-2 pl-3 pr-8 border border-slate-200/60 outline-hidden transition-all focus:border-slate-900 focus:ring-2 focus:ring-slate-900/5 cursor-pointer appearance-none"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Sort Select */}
        <div className="flex flex-col gap-1 min-w-[140px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Sort By</span>
          <div className="relative">
            <select
              value={selectedSort}
              onChange={(e) => setSelectedSort(e.target.value)}
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg py-2 pl-3 pr-8 border border-slate-200/60 outline-hidden transition-all focus:border-slate-900 focus:ring-2 focus:ring-slate-900/5 cursor-pointer appearance-none"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Favorites Toggle Checkbox / Button */}
      <div className="flex items-center gap-2 self-end md:self-center h-full pt-4 md:pt-0">
        <button
          type="button"
          onClick={() => setShowFavoritesOnly(prev => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all border
            ${showFavoritesOnly 
              ? 'bg-amber-50 border-amber-200 text-amber-700 shadow-xs' 
              : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
            }
          `}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Favorites Only
        </button>
      </div>
    </div>
  );
}
