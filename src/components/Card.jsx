import React from 'react';

export default function Card({
  id,
  children,
  className = '',
  hoverEffect = false,
  glass = false,
  ...props
}) {
  const cardId = id || 'card-' + Math.floor(Math.random() * 1000);
  
  return (
    <div
      id={cardId}
      className={`
        rounded-xl border border-slate-100 bg-white p-6 shadow-xs transition-all duration-300
        ${hoverEffect ? 'hover:shadow-md hover:-translate-y-0.5' : ''}
        ${glass ? 'glass' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
