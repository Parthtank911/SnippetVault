import React from 'react';

export default function Textarea({
  id,
  label,
  error,
  maxLength,
  value = '',
  className = '',
  onChange,
  ...props
}) {
  const textareaId = id || 'textarea-' + Math.floor(Math.random() * 1000);
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      <div className="flex justify-between items-center">
        {label && (
          <label htmlFor={textareaId} className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
            {label}
          </label>
        )}
        {maxLength && (
          <span className="text-[10px] font-mono text-slate-400">
            {currentLength} / {maxLength}
          </span>
        )}
      </div>
      <textarea
        id={textareaId}
        maxLength={maxLength}
        value={value}
        className={`w-full bg-white text-slate-900 placeholder-slate-400 border rounded-lg p-4 transition-all duration-200 outline-hidden text-sm resize-y min-h-[100px]
          ${error 
            ? 'border-rose-300 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10' 
            : 'border-slate-200 focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5'
          }
        `}
        onChange={(e) => onChange && onChange(e.target.value)}
        {...props}
      />
      {error && (
        <span className="text-xs font-medium text-rose-600">
          {error}
        </span>
      )}
    </div>
  );
}
