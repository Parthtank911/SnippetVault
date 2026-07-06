import React from 'react';
import { AlertCircle } from 'lucide-react';
import Button from './Button.jsx';

export default function ErrorState({
  id,
  title = 'Something went wrong',
  description = 'An error occurred while loading content. Please check your connection and try again.',
  error,
  onRetry,
  className = '',
  ...props
}) {
  const errorId = id || 'error-' + Math.floor(Math.random() * 1000);

  return (
    <div
      id={errorId}
      className={`flex flex-col items-center justify-center text-center p-8 border border-rose-100 rounded-2xl bg-rose-50/30 ${className}`}
      {...props}
    >
      <div className="p-3 bg-rose-100 rounded-full text-rose-600 mb-4">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-rose-900">{title}</h3>
      <p className="text-xs text-rose-600/80 max-w-sm mt-1 mb-4 leading-relaxed">{description}</p>
      
      {error && (
        <pre className="text-left font-mono text-[10px] bg-slate-950 text-rose-400 p-3 rounded-lg max-w-md overflow-x-auto w-full mb-6">
          {error.message || String(error)}
        </pre>
      )}

      {onRetry && (
        <Button variant="outline" onClick={onRetry} size="sm" className="bg-white hover:bg-rose-50 border-rose-200 text-rose-700">
          Try Again
        </Button>
      )}
    </div>
  );
}
