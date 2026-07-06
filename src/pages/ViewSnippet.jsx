import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, Star, Edit3, Trash2, Calendar, Lock, Globe, Clock, Tag, ExternalLink 
} from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import CodePreview from '../components/CodePreview.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Modal from '../components/Modal.jsx';

export default function ViewSnippet() {
  const { id } = useParams();
  const { snippets, toggleFavorite, deleteSnippet } = useSnippets();
  const navigate = useNavigate();

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const snippet = snippets.find(s => s.id === id);

  if (!snippet) {
    return (
      <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <ErrorState
            title="Snippet Not Found"
            description="The requested code snippet does not exist or has been removed from this local vault."
            onRetry={() => navigate('/snippets')}
          />
        </main>
      </div>
    );
  }

  const handleDelete = () => {
    deleteSnippet(snippet.id);
    setDeleteModalOpen(false);
    navigate('/snippets');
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
      <Sidebar />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-5xl mx-auto w-full flex flex-col gap-6">
        
        {/* Back and Controls Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/snippets')}
              className="p-1.5 bg-white border border-slate-200/60 text-slate-500 hover:text-slate-800 rounded-lg transition-all shadow-xs"
              title="Back to Directory"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Snippet Vault</span>
                <span className="text-slate-300">•</span>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded uppercase">
                  {snippet.category}
                </span>
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight mt-0.5">{snippet.title}</h1>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              icon={Star}
              onClick={() => toggleFavorite(snippet.id)}
              className={snippet.favorite ? 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100' : ''}
            >
              {snippet.favorite ? 'Starred' : 'Star'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={Edit3}
              onClick={() => navigate(`/edit/${snippet.id}`)}
            >
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={Trash2}
              onClick={() => setDeleteModalOpen(true)}
              className="hover:bg-rose-50 hover:text-rose-600 border-transparent hover:border-rose-100"
            >
              Delete
            </Button>
          </div>
        </div>

        {/* Snippet Content Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          
          {/* Main Code View column */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            
            {/* Description Card */}
            <Card className="bg-white border border-slate-100 p-5">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description / Purpose</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {snippet.description}
              </p>
            </Card>

            {/* Prism syntaxhighlighting code block */}
            <CodePreview
              code={snippet.code}
              language={snippet.language}
              showLineNumbers={true}
            />

          </div>

          {/* Metadata Sidebar Column */}
          <div className="flex flex-col gap-6">
            
            {/* Details panel */}
            <Card className="bg-white border border-slate-100 p-5 flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">Properties</h3>
              
              {/* Language detail */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">Language</span>
                <Badge variant={getLanguageColor(snippet.language)}>
                  {snippet.language}
                </Badge>
              </div>

              {/* Visibility detail */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold">Visibility</span>
                <div className="flex items-center gap-1 text-slate-700 font-bold">
                  {snippet.visibility === 'private' ? (
                    <>
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Private</span>
                    </>
                  ) : (
                    <>
                      <Globe className="w-3.5 h-3.5 text-slate-400" />
                      <span>Public</span>
                    </>
                  )}
                </div>
              </div>

              {/* Created detail */}
              <div className="flex flex-col gap-1 text-xs border-t border-slate-100 pt-3">
                <span className="text-slate-400 font-semibold">Created Date</span>
                <div className="flex items-center gap-1.5 text-slate-700 font-bold mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{new Date(snippet.createdDate).toLocaleDateString()}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-400 font-medium">{new Date(snippet.createdDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              </div>

              {/* Updated detail */}
              <div className="flex flex-col gap-1 text-xs border-t border-slate-100 pt-3">
                <span className="text-slate-400 font-semibold">Last Modified</span>
                <div className="flex items-center gap-1.5 text-slate-700 font-bold mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{new Date(snippet.updatedDate).toLocaleDateString()}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-400 font-medium">{new Date(snippet.updatedDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
              </div>

            </Card>

            {/* Tags card */}
            {snippet.tags && snippet.tags.length > 0 && (
              <Card className="bg-white border border-slate-100 p-5 flex flex-col gap-3">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  <span>Snippet Tags</span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {snippet.tags.map((tag) => (
                    <Badge key={tag} variant="default" className="text-[10px] font-mono hover:bg-slate-100 transition-colors cursor-pointer">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {/* Quick Sync Card */}
            <Card className="bg-slate-900 border border-slate-800 p-5 text-white flex flex-col gap-2">
              <span className="text-[9px] font-black uppercase text-amber-400 tracking-wider">Future Integration</span>
              <h4 className="text-xs font-bold leading-tight text-slate-100">Synchronize to Database</h4>
              <p className="text-[10px] text-slate-400 leading-normal">
                Connecting Supabase or PostgreSQL later will allow real-time collaborative syncing of this snippet.
              </p>
              <Link to="/settings" className="text-[10px] font-bold text-amber-400 hover:underline flex items-center gap-1 mt-1 w-fit">
                <span>View Schema Setup</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </Card>

          </div>

        </div>

      </main>

      {/* Confirmation Modal for Deletion */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Snippet"
        footerActions={
          <>
            <Button variant="outline" size="sm" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Confirm Delete
            </Button>
          </>
        }
      >
        <div className="flex gap-3 items-start">
          <div className="p-2 bg-rose-50 text-rose-600 rounded-full shrink-0">
            <Trash2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Are you absolutely sure?</p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              This action will permanently delete the code snippet{' '}
              <span className="font-bold text-slate-800">
                "{snippet.title}"
              </span>{' '}
              from your device storage. This process cannot be undone.
            </p>
          </div>
        </div>
      </Modal>

    </div>
  );
}
