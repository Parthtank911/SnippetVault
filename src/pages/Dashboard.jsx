import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Folder, Star, Lock, Code, Plus, ArrowRight, Copy, Check, 
  Terminal, Calendar, MessageSquare, Tag, Eye
} from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import SearchBar from '../components/SearchBar.jsx';

export default function Dashboard() {
  const { snippets, toggleFavorite, showToast } = useSnippets();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Statistics Calculation
  const totalSnippets = snippets.length;
  const favoriteSnippets = snippets.filter(s => s.favorite).length;
  const privateSnippets = snippets.filter(s => s.visibility === 'private').length;
  const uniqueLanguages = [...new Set(snippets.map(s => s.language))].length;

  // Search filter
  const filteredRecent = snippets
    .filter(s => {
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.language.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
      );
    })
    .slice(0, 4); // Limit to 4 recent

  const favoritesList = snippets.filter(s => s.favorite).slice(0, 3);

  const handleCopyCode = async (id, code, e) => {
    e.stopPropagation(); // Stop navigation click
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      showToast('Copied Code', 'Snippet code copied to clipboard successfully.', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      showToast('Copy Failed', 'Failed to copy code.', 'error');
    }
  };

  const getLanguageColor = (lang) => {
    const colors = {
      javascript: 'amber',
      python: 'indigo',
      rust: 'orange',
      sql: 'success',
      css: 'purple',
      devops: 'primary',
      html: 'orange'
    };
    return colors[lang.toLowerCase()] || 'default';
  };

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      {/* Sidebar Layout */}
      <Sidebar />

      {/* Main Workspace */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        
        {/* Header Greeting */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Your Code Vault</h1>
            <p className="text-xs text-slate-500 mt-1">Quick actions, statistics overview, and recent code entries.</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => navigate('/create')}
            className="shadow-sm"
          >
            Create Snippet
          </Button>
        </div>

        {/* Search Engine */}
        <div className="mb-8">
          <SearchBar 
            value={searchQuery}
            onChange={(q) => setSearchQuery(q)}
            onClear={() => setSearchQuery('')}
            placeholder="Quick search across snippets..."
          />
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          <Card className="flex items-center gap-4 bg-white/70 p-4 border border-slate-100">
            <div className="p-3 bg-slate-100 text-slate-900 rounded-xl">
              <Folder className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total</p>
              <h3 className="text-xl font-black text-slate-800 leading-none mt-1">{totalSnippets}</h3>
            </div>
          </Card>

          <Card className="flex items-center gap-4 bg-white/70 p-4 border border-slate-100">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Favorites</p>
              <h3 className="text-xl font-black text-slate-800 leading-none mt-1">{favoriteSnippets}</h3>
            </div>
          </Card>

          <Card className="flex items-center gap-4 bg-white/70 p-4 border border-slate-100">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Lock className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Private</p>
              <h3 className="text-xl font-black text-slate-800 leading-none mt-1">{privateSnippets}</h3>
            </div>
          </Card>

          <Card className="flex items-center gap-4 bg-white/70 p-4 border border-slate-100">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Code className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Languages</p>
              <h3 className="text-xl font-black text-slate-800 leading-none mt-1">{uniqueLanguages}</h3>
            </div>
          </Card>

        </div>

        {/* Primary Dashboard Body Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column Left (Recent Snippets) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Recent Snippets</h3>
              <Link to="/snippets" className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1 transition-colors">
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {filteredRecent.length === 0 ? (
              <Card className="flex flex-col items-center justify-center p-8 text-center bg-white border border-slate-100">
                <Terminal className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-xs font-semibold text-slate-700">No matching snippets found</p>
                <p className="text-[10px] text-slate-400 mt-1">Try relaxing your search query terms or write a new script.</p>
              </Card>
            ) : (
              <div className="flex flex-col gap-4">
                {filteredRecent.map((snip) => (
                  <Card
                    key={snip.id}
                    hoverEffect
                    onClick={() => navigate(`/snippet/${snip.id}`)}
                    className="bg-white border border-slate-100/80 cursor-pointer flex flex-col gap-4 group p-5 hover:border-slate-300"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-slate-950 transition-colors leading-tight">
                            {snip.title}
                          </h4>
                          {snip.visibility === 'private' && (
                            <Lock className="w-3 h-3 text-slate-400" title="Private" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
                          {snip.description}
                        </p>
                      </div>

                      {/* Header Actions */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(snip.id);
                          }}
                          className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-amber-500 transition-colors"
                        >
                          <Star className={`w-4 h-4 ${snip.favorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>
                        <button
                          onClick={(e) => handleCopyCode(snip.id, snip.code, e)}
                          className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors"
                        >
                          {copiedId === snip.id ? (
                            <Check className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Metadata tags */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100/60 mt-auto">
                      <div className="flex items-center gap-2">
                        <Badge variant={getLanguageColor(snip.language)}>
                          {snip.language}
                        </Badge>
                        <Badge variant="default" className="bg-slate-50 border-slate-100 text-slate-500">
                          {snip.category}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{new Date(snip.updatedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Column Right (Favorites Column) */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide px-1">Favorite Snippets</h3>

            {favoritesList.length === 0 ? (
              <Card className="flex flex-col items-center justify-center p-8 text-center bg-white border border-slate-100">
                <Star className="w-8 h-8 text-amber-300 mb-2" />
                <p className="text-xs font-semibold text-slate-700">No favorites starred yet</p>
                <p className="text-[10px] text-slate-400 mt-1">Star snippets for super quick shortcut access right here on your dashboard feed.</p>
              </Card>
            ) : (
              <div className="flex flex-col gap-4">
                {favoritesList.map((snip) => (
                  <Card
                    key={snip.id}
                    hoverEffect
                    onClick={() => navigate(`/snippet/${snip.id}`)}
                    className="bg-white border border-slate-100 cursor-pointer p-4 hover:border-slate-300 group flex flex-col gap-3"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-slate-950 transition-colors line-clamp-1 leading-tight">
                        {snip.title}
                      </h4>
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {snip.description}
                    </p>
                    <div className="flex items-center justify-between pt-1.5 border-t border-slate-50 mt-1">
                      <Badge variant={getLanguageColor(snip.language)}>
                        {snip.language}
                      </Badge>
                      <span className="text-[9px] font-mono font-semibold text-slate-400">
                        {snip.category}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Quick action grid shortcuts */}
            <div className="flex flex-col gap-3 mt-4">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide px-1">Quick Tools</h4>
              
              <Link
                to="/create"
                className="flex items-center justify-between p-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all shadow-xs group"
              >
                <div className="flex items-center gap-2.5">
                  <Terminal className="w-4 h-4 text-slate-300" />
                  <span className="text-xs font-bold">New Snippet Editor</span>
                </div>
                <Plus className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
              </Link>

              <Link
                to="/snippets"
                className="flex items-center justify-between p-4 bg-white border border-slate-200/70 hover:border-slate-300 text-slate-800 rounded-xl transition-all shadow-xs group"
              >
                <div className="flex items-center gap-2.5">
                  <Eye className="w-4 h-4 text-slate-500" />
                  <span className="text-xs font-bold">Browse Vault Directory</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 transition-colors" />
              </Link>
            </div>

          </div>

        </div>

      </main>
    </div>
  );
}
