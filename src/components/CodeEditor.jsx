import React, { useRef, useEffect } from 'react';

export default function CodeEditor({
  id,
  value = '',
  onChange,
  language = 'javascript',
  placeholder = '// Paste or type your code here...',
  className = '',
  error = ''
}) {
  const editorId = id || 'editor-' + Math.floor(Math.random() * 1000);
  const textareaRef = useRef(null);
  const gutterRef = useRef(null);

  // Synchronize scrolling between code textarea and line numbers gutter
  const handleScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const lineCount = value.split('\n').length;

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      <div className="flex justify-between items-center px-1">
        <span className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
          Source Code ({language.toUpperCase()})
        </span>
        <span className="text-[10px] font-mono text-slate-400">
          {lineCount} {lineCount === 1 ? 'line' : 'lines'} | {value.length} chars
        </span>
      </div>

      <div
        className={`relative flex rounded-xl border bg-[#1e1e1e] overflow-hidden shadow-xs min-h-[300px] max-h-[500px]
          ${error 
            ? 'border-rose-300 ring-4 ring-rose-500/10' 
            : 'border-slate-800 focus-within:border-slate-900 focus-within:ring-4 focus-within:ring-slate-900/5'
          }
        `}
      >
        {/* Gutter Line Numbers */}
        <div
          ref={gutterRef}
          className="select-none text-slate-600 text-right py-4 pr-3 border-r border-slate-800/50 font-mono text-xs leading-6 bg-[#181818] min-w-[3rem] overflow-hidden"
        >
          {Array.from({ length: Math.max(lineCount, 1) }).map((_, i) => (
            <span key={i} className="block h-6 pr-0.5">
              {i + 1}
            </span>
          ))}
        </div>

        {/* Text Area Code Inputs */}
        <textarea
          id={editorId}
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          placeholder={placeholder}
          spellCheck="false"
          className="flex-1 bg-transparent text-[#e3e3e3] p-4 font-mono text-xs leading-6 outline-hidden resize-none overflow-y-auto w-full placeholder-slate-500"
          style={{ whiteSpace: 'pre', overflowWrap: 'normal' }}
        />
      </div>

      {error && (
        <span className="text-xs font-medium text-rose-600 pl-1 animate-slide-up">
          {error}
        </span>
      )}
    </div>
  );
}
