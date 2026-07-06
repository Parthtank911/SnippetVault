import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  id,
  value = '',
  onChange,
  onClear,
  placeholder = 'Search snippets by title, description or tags...',
  className = '',
  ...props
}) {
  const searchId = id || 'search-' + Math.floor(Math.random() * 1000);

  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <div className="absolute left-4.5 text-slate-400 pointer-events-none">
        <Search className="w-5 h-5" />
      </div>
      <input
        id={searchId}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-slate-900 placeholder-slate-400 border border-slate-200/80 rounded-xl py-3 pl-12 pr-11 transition-all duration-200 outline-hidden focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 text-sm font-medium"
        {...props}
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-4 p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
