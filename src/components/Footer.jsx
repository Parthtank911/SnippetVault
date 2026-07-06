import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Twitter, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-100 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
              <Code2 className="w-5 h-5" />
            </div>
            <span className="font-bold text-base text-slate-900 tracking-tight">
              Snippet<span className="text-slate-500">Vault</span>
            </span>
          </div>

          {/* Social Icons & Back To Top */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white rounded-lg text-slate-400 hover:text-slate-900 border border-slate-100 hover:border-slate-200 shadow-xs transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white rounded-lg text-slate-400 hover:text-slate-900 border border-slate-100 hover:border-slate-200 shadow-xs transition-all"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 bg-white rounded-lg text-slate-400 hover:text-slate-900 border border-slate-100 hover:border-slate-200 shadow-xs transition-all cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-400 font-semibold">
          <p>© {new Date().getFullYear()} SnippetVault Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-slate-600 transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-slate-600 transition-colors">Terms of Service</Link>
            <Link to="/" className="hover:text-slate-600 transition-colors">Support</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
