import React from 'react';

export default function Input({
  id,
  label,
  error,
  icon: Icon,
  className = '',
  onChange,
  ...props
}) {
  const inputId = id || 'input-' + Math.floor(Math.random() * 1000);

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 text-slate-400 pointer-events-none">
            <Icon className="w-4.5 h-4.5" />
          </div>
        )}
        <input
          id={inputId}
          className={`w-full bg-white text-slate-900 placeholder-slate-400 border rounded-lg py-2.5 transition-all duration-200 outline-hidden text-sm
            ${Icon ? 'pl-10.5 pr-4' : 'px-4'}
            ${error 
              ? 'border-rose-300 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10' 
              : 'border-slate-200 focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5'
            }
          `}
          onChange={(e) => onChange && onChange(e.target.value)}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs font-medium text-rose-600 animate-slide-up">
          {error}
        </span>
      )}
    </div>
  );
}
