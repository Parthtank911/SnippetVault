import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button.jsx';

export default function Pagination({
  id,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  totalItems = 0,
  itemsPerPage = 6,
  className = '',
  ...props
}) {
  const paginationId = id || 'pagination-' + Math.floor(Math.random() * 1000);

  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div
      id={paginationId}
      className={`flex flex-col sm:flex-row items-center justify-between gap-4 py-4 px-1 border-t border-slate-100 ${className}`}
      {...props}
    >
      {/* Description Summary */}
      <p className="text-xs text-slate-500 font-medium">
        Showing <span className="text-slate-800 font-semibold">{startItem}</span> to{' '}
        <span className="text-slate-800 font-semibold">{endItem}</span> of{' '}
        <span className="text-slate-800 font-semibold">{totalItems}</span> snippets
      </p>

      {/* Control Buttons */}
      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="p-1.5 h-8 min-w-8"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        {getPageNumbers().map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-8 min-w-8 rounded-lg text-xs font-semibold transition-all flex items-center justify-center border
              ${currentPage === page
                ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }
            `}
          >
            {page}
          </button>
        ))}

        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="p-1.5 h-8 min-w-8"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
