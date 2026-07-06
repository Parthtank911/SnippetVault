import React from 'react';

export default function Loader({
  id,
  size = 'md', // 'sm' | 'md' | 'lg'
  fullscreen = false,
  message = '',
  className = '',
  ...props
}) {
  const loaderId = id || 'loader-' + Math.floor(Math.random() * 1000);

  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4'
  };

  const loaderElement = (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`} id={loaderId} {...props}>
      <div className={`animate-spin rounded-full border-t-slate-950 border-r-transparent border-b-slate-950 border-l-transparent ${sizeClasses[size]}`} />
      {message && <p className="text-sm font-medium text-slate-500 animate-pulse">{message}</p>}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-slate-950/20 backdrop-blur-md flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl flex flex-col items-center gap-3">
          {loaderElement}
        </div>
      </div>
    );
  }

  return loaderElement;
}
