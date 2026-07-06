import React from 'react';
import { Code2, FolderOpen, RefreshCw } from 'lucide-react';
import Button from './Button.jsx';

export default function EmptyState({
  id,
  title = 'No snippets found',
  description = 'Start by creating your first code snippet or adjust your search filters.',
  icon: Icon = Code2,
  actionText,
  onAction,
  className = '',
  ...props
}) {
  const emptyStateId = id || 'empty-' + Math.floor(Math.random() * 1000);

  return (
    <div
      id={emptyStateId}
      className={`flex flex-col items-center justify-center text-center p-8 md:p-12 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50 ${className}`}
      {...props}
    >
      <div className="p-4 bg-white rounded-full border border-slate-100 shadow-xs mb-4 text-slate-400">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500 max-w-sm mt-1 mb-6 leading-relaxed">{description}</p>
      {actionText && onAction && (
        <Button variant="primary" onClick={onAction} size="sm">
          {actionText}
        </Button>
      )}
    </div>
  );
}
