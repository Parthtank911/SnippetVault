import React from 'react';

export default function Skeleton({
  id,
  variant = 'line', // 'line' | 'circle' | 'rect' | 'card'
  className = '',
  count = 1,
  ...props
}) {
  const skeletonId = id || 'skeleton-' + Math.floor(Math.random() * 1000);

  const baseStyle = 'animate-pulse bg-slate-200/80 rounded';

  const styles = {
    line: 'h-4 w-full my-2',
    circle: 'h-10 w-10 rounded-full',
    rect: 'h-24 w-full',
    card: 'h-48 w-full rounded-xl border border-slate-100 p-6 flex flex-col gap-4'
  };

  const renderSingle = (index) => {
    if (variant === 'card') {
      return (
        <div key={index} className={`${styles.card} bg-white animate-pulse`} id={`${skeletonId}-${index}`} {...props}>
          <div className="flex gap-3 items-center">
            <div className="w-10 h-10 bg-slate-200 rounded-full" />
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-4 bg-slate-200 rounded w-1/3" />
              <div className="h-3 bg-slate-200 rounded w-1/4" />
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-2">
            <div className="h-3 bg-slate-200 rounded w-full" />
            <div className="h-3 bg-slate-200 rounded w-5/6" />
          </div>
          <div className="flex justify-between items-center mt-auto border-t border-slate-100 pt-3">
            <div className="h-5 bg-slate-200 rounded w-16" />
            <div className="h-5 bg-slate-200 rounded w-20" />
          </div>
        </div>
      );
    }

    return (
      <div
        key={index}
        className={`${baseStyle} ${styles[variant]} ${className}`}
        id={`${skeletonId}-${index}`}
        {...props}
      />
    );
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => renderSingle(i))}
    </>
  );
}
