import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';

export default function ToastContainer() {
  const { toasts, removeToast } = useSnippets();

  const iconTypes = {
    success: <CheckCircle className="w-5 h-5 text-emerald-600" />,
    error: <AlertCircle className="w-5 h-5 text-rose-600" />,
    info: <Info className="w-5 h-5 text-sky-600" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-600" />
  };

  const bgTypes = {
    success: 'bg-emerald-50 border-emerald-100 text-emerald-950',
    error: 'bg-rose-50 border-rose-100 text-rose-950',
    info: 'bg-sky-50 border-sky-100 text-sky-950',
    warning: 'bg-amber-50 border-amber-100 text-amber-950'
  };

  return (
    <div className="fixed top-4 right-4 z-[999] flex flex-col gap-2 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className={`pointer-events-auto flex gap-3 border rounded-xl p-4 shadow-lg ${bgTypes[toast.type || 'success']}`}
          >
            <div className="shrink-0 mt-0.5">
              {iconTypes[toast.type || 'success']}
            </div>
            <div className="flex-1">
              {toast.title && <h4 className="text-sm font-semibold leading-5">{toast.title}</h4>}
              <p className="text-xs mt-0.5 leading-relaxed opacity-90">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 p-1 text-slate-400 hover:text-slate-600 rounded-lg transition-colors h-fit"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
