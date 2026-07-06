import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Star, Copy, Check, Lock, Calendar, Trash2, Edit3, Eye, Search, AlertCircle 
} from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import SearchBar from '../components/SearchBar.jsx';
import Filter from '../components/Filter.jsx';
import Pagination from '../components/Pagination.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Modal from '../components/Modal.jsx';

export default function MySnippets() {
  const { snippets, toggleFavorite, deleteSnippet, showToast } = useSnippets();
  const navigate = useNavigate();

  // Filter and Sort states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('newest');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Deletion Confirmation Modal states
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [snippetToDelete, setSnippetToDelete] = useState(null);

  // Copy status per snippet
  const [copiedId, setCopiedId] = useState(null);

  // Reset pagination on filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedLanguage, selectedCategory, selectedSort, showFavoritesOnly]);

  // Filtering Logic
  const filteredSnippets = snippets.filter((snip) => {
    const matchesSearch = 
      snip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snip.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      snip.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesLanguage = selectedLanguage === 'all' || snip.language.toLowerCase() === selectedLanguage.toLowerCase();
    const matchesCategory = selectedCategory === 'all' || snip.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesFavorite = !showFavoritesOnly || snip.favorite;

    return matchesSearch && matchesLanguage && matchesCategory && matchesFavorite;
  });

  // Sorting Logic
  const sortedSnippets = [...filteredSnippets].sort((a, b) => {
    if (selectedSort === 'newest') {
      return new Date(b.createdDate) - new Date(a.createdDate);
    }
    if (selectedSort === 'oldest') {
      return new Date(a.createdDate) - new Date(b.createdDate);
    }
    if (selectedSort === 'alphabetical') {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  // Pagination Logic
  const totalItems = sortedSnippets.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSnippets = sortedSnippets.slice(startIndex, startIndex + itemsPerPage);

  const handleCopyCode = async (id, code, e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      showToast('Copied Code', 'The snippet code has been copied to clipboard.', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      showToast('Copy Failed', 'Unable to copy code snippet.', 'error');
    }
  };

  const triggerDelete = (snip, e) => {
    e.stopPropagation();
    setSnippetToDelete(snip);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (snippetToDelete) {
      deleteSnippet(snippetToDelete.id);
      setDeleteModalOpen(false);
      setSnippetToDelete(null);
      // Fallback page adjust if last item on page deleted
      if (paginatedSnippets.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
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
      <Sidebar />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full flex flex-col gap-6">
        
        {/* Header Title & Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Snippet Directory</h1>
            <p className="text-xs text-slate-500 mt-1">Manage, search, organize and view your entire library of scripts.</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => navigate('/create')}
          >
            Create Snippet
          </Button>
        </div>

        {/* Search Engine and Filtering */}
        <div className="flex flex-col gap-4">
          <SearchBar 
            value={searchQuery}
            onChange={(q) => setSearchQuery(q)}
            onClear={() => setSearchQuery('')}
            placeholder="Search directory by title, description or tag..."
          />
          <Filter
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedSort={selectedSort}
            setSelectedSort={setSelectedSort}
            showFavoritesOnly={showFavoritesOnly}
            setShowFavoritesOnly={setShowFavoritesOnly}
          />
        </div>

        {/* Directory Grid */}
        {paginatedSnippets.length === 0 ? (
          <EmptyState
            title={snippets.length === 0 ? "Your Vault is Empty" : "No Match Found"}
            description={
              snippets.length === 0 
                ? "Start building your personalized library of helper scripts, database migrations, or CSS styles." 
                : "Try relaxing your search terms, modifying category choices, or disabling favorites filter."
            }
            actionText={snippets.length === 0 ? "Create Snippet" : "Reset Filters"}
            onAction={
              snippets.length === 0 
                ? () => navigate('/create') 
                : () => {
                    setSearchQuery('');
                    setSelectedLanguage('all');
                    setSelectedCategory('all');
                    setSelectedSort('newest');
                    setShowFavoritesOnly(false);
                  }
            }
            className="my-4"
          />
        ) : (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedSnippets.map((snip) => (
                <Card
                  key={snip.id}
                  hoverEffect
                  onClick={() => navigate(`/snippet/${snip.id}`)}
                  className="bg-white border border-slate-100 cursor-pointer flex flex-col gap-4 group p-5 hover:border-slate-300"
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-slate-950 transition-colors line-clamp-1 leading-tight">
                          {snip.title}
                        </h3>
                        {snip.visibility === 'private' && (
                          <Lock className="w-3.5 h-3.5 text-slate-400" title="Private" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
                        {snip.description}
                      </p>
                    </div>

                    {/* Quick Card Controls */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(snip.id);
                        }}
                        className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-amber-500 transition-colors"
                        title="Star Favorite"
                      >
                        <Star className={`w-4 h-4 ${snip.favorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                      <button
                        onClick={(e) => handleCopyCode(snip.id, snip.code, e)}
                        className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors"
                        title="Copy Code"
                      >
                        {copiedId === snip.id ? (
                          <Check className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Tags */}
                  {snip.tags && snip.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {snip.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[9px] font-semibold font-mono text-slate-400 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">
                          #{tag}
                        </span>
                      ))}
                      {snip.tags.length > 3 && (
                        <span className="text-[9px] font-semibold font-mono text-slate-400 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">
                          +{snip.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Footer Stats and Secondary Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                    <div className="flex items-center gap-1.5">
                      <Badge variant={getLanguageColor(snip.language)}>
                        {snip.language}
                      </Badge>
                      <span className="text-[10px] font-semibold text-slate-400">{snip.category}</span>
                    </div>

                    {/* Quick View, Edit, Delete Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/edit/${snip.id}`);
                        }}
                        className="p-1 rounded-md hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition-all"
                        title="Edit Snippet"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => triggerDelete(snip, e)}
                        className="p-1 rounded-md hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-all"
                        title="Delete Snippet"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Pagination controls */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        )}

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
            <Button variant="danger" size="sm" onClick={confirmDelete}>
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
                "{snippetToDelete?.title}"
              </span>{' '}
              from your local vault storage. This process cannot be undone.
            </p>
          </div>
        </div>
      </Modal>

    </div>
  );
}
