import React, { useEffect, useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';
import Prism from 'prismjs';
import { useSnippets } from '../context/SnippetContext.jsx';

// Import languages
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-markup'; // for HTML

export default function CodePreview({
  id,
  code = '',
  language = 'javascript',
  showLineNumbers = true,
  className = ''
}) {
  const previewId = id || 'preview-' + Math.floor(Math.random() * 1000);
  const [copied, setCopied] = useState(false);
  const { showToast } = useSnippets();

  useEffect(() => {
    Prism.highlightAll();
  }, [code, language]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      showToast('Copied to Clipboard', 'The code snippet has been copied.', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      showToast('Copy Failed', 'Failed to copy code to clipboard.', 'error');
    }
  };

  const getLanguageLabel = (lang) => {
    const labels = {
      javascript: 'JavaScript',
      python: 'Python',
      rust: 'Rust',
      sql: 'SQL',
      css: 'CSS',
      devops: 'DevOps/Bash',
      html: 'HTML'
    };
    return labels[lang.toLowerCase()] || lang.toUpperCase();
  };

  // Split lines to generate real line numbers
  const lines = code.split('\n');

  return (
    <div
      id={previewId}
      className={`relative rounded-xl border border-slate-800 bg-[#1e1e1e] overflow-hidden flex flex-col font-mono text-xs text-slate-100 shadow-lg ${className}`}
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#181818] border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-slate-500" />
          <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
            {getLanguageLabel(language)}
          </span>
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all font-sans text-xs font-semibold border border-transparent hover:border-slate-700"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-500">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Area with Lines */}
      <div className="flex overflow-x-auto select-text p-4 leading-relaxed code-container">
        {/* Line Numbers */}
        {showLineNumbers && (
          <div className="select-none text-slate-600 text-right pr-4 border-r border-slate-800/60 font-mono flex flex-col min-w-[2rem]">
            {lines.map((_, i) => (
              <span key={i} className="block leading-6 h-6">
                {i + 1}
              </span>
            ))}
          </div>
        )}

        {/* Prism Highlighting Block */}
        <pre className={`flex-1 pl-4 overflow-x-auto leading-6 font-mono text-[#e3e3e3] language-${language}`}>
          <code className={`language-${language}`}>{code}</code>
        </pre>
      </div>
    </div>
  );
}
