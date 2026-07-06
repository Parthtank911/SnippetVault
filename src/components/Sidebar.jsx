import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, Library, PlusCircle, User, Settings, FolderHeart, ShieldCheck } from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';

export default function Sidebar({ className = '' }) {
  const location = useLocation();
  const { snippets } = useSnippets();

  const isActive = (path) => location.pathname === path;

  const totalCount = snippets.length;
  const favCount = snippets.filter(s => s.favorite).length;

  const menuItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: LayoutGrid,
    },
    {
      path: '/snippets',
      label: 'My Snippets',
      icon: Library,
      badge: totalCount
    },
    {
      path: '/create',
      label: 'Create Snippet',
      icon: PlusCircle,
    },
    {
      path: '/profile',
      label: 'My Profile',
      icon: User,
    },
    {
      path: '/settings',
      label: 'Settings',
      icon: Settings,
    }
  ];

  return (
    <aside className={`w-64 border-r border-slate-100 bg-slate-50/50 flex flex-col justify-between shrink-0 h-[calc(100vh-4rem)] sticky top-16 hidden md:flex p-4 ${className}`}>
      <div className="flex flex-col gap-6">
        
        {/* Navigation Group */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Vault Navigation</span>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all group
                  ${isActive(item.path)
                    ? 'bg-white text-slate-900 border border-slate-200/50 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white/50 border border-transparent'
                  }
                `}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4.5 h-4.5 transition-colors ${isActive(item.path) ? 'text-slate-950' : 'text-slate-400 group-hover:text-slate-900'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md transition-all
                    ${isActive(item.path)
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-200/60 text-slate-600'
                    }
                  `}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Quick Stats Group */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-1">Quick Stats</span>
          
          <div className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-500">
            <div className="flex items-center gap-2">
              <FolderHeart className="w-4 h-4 text-amber-500" />
              <span>Favorites</span>
            </div>
            <span className="font-mono font-semibold text-slate-700 bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded">
              {favCount}
            </span>
          </div>
          
          <div className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>Private Keys</span>
            </div>
            <span className="font-mono font-semibold text-slate-700 bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded">
              {snippets.filter(s => s.visibility === 'private').length}
            </span>
          </div>
        </div>

      </div>

      {/* Footer Branding Info */}
      <div className="px-3 py-2 border-t border-slate-100">
        <p className="text-[10px] text-slate-400 font-medium leading-normal">
          Log: <span className="text-emerald-500 font-bold">Secure Local Vault</span>
        </p>
        <p className="text-[9px] text-slate-400 font-medium">v1.2.0 • Offline Sync Ready</p>
      </div>

    </aside>
  );
}
