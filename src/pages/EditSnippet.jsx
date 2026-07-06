import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';
import Textarea from '../components/Textarea.jsx';
import CodeEditor from '../components/CodeEditor.jsx';
import ErrorState from '../components/ErrorState.jsx';

export default function EditSnippet() {
  const { id } = useParams();
  const { snippets, updateSnippet } = useSnippets();
  const navigate = useNavigate();

  const snippet = snippets.find(s => s.id === id);

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [category, setCategory] = useState('Frontend');
  const [tagsString, setTagsString] = useState('');
  const [code, setCode] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [visibility, setVisibility] = useState('public');

  // Validation States
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (snippet) {
      setTitle(snippet.title);
      setDescription(snippet.description);
      setLanguage(snippet.language);
      setCategory(snippet.category);
      setTagsString(snippet.tags ? snippet.tags.join(', ') : '');
      setCode(snippet.code);
      setFavorite(snippet.favorite);
      setVisibility(snippet.visibility || 'public');
    }
  }, [snippet]);

  if (!snippet) {
    return (
      <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <ErrorState
            title="Snippet Not Found"
            description="The requested snippet does not exist or may have been deleted."
            onRetry={() => navigate('/snippets')}
          />
        </main>
      </div>
    );
  }

  const validate = () => {
    const tempErrors = {};
    if (!title.trim()) {
      tempErrors.title = 'Title is required';
    } else if (title.length < 3) {
      tempErrors.title = 'Title must be at least 3 characters';
    }

    if (!description.trim()) {
      tempErrors.description = 'Description is required';
    } else if (description.length > 200) {
      tempErrors.description = 'Description cannot exceed 200 characters';
    }

    if (!code.trim()) {
      tempErrors.code = 'Source code cannot be empty';
    } else if (code.length < 5) {
      tempErrors.code = 'Source code must be at least 5 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      // Split tags string by commas or spaces, filter out empty ones
      const tags = tagsString
        .split(/[\s,]+/)
        .map(t => t.trim().toLowerCase().replace('#', ''))
        .filter(t => t.length > 0);

      const success = await updateSnippet(id, {
        title,
        description,
        language,
        category,
        tags,
        code,
        favorite,
        visibility
      });

      if (success) {
        navigate(`/snippet/${id}`);
      }
    } catch (err) {
      console.error('Error updating snippet:', err);
    } finally {
      setSaving(false);
    }
  };

  const languages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'python', label: 'Python' },
    { value: 'rust', label: 'Rust' },
    { value: 'sql', label: 'SQL' },
    { value: 'css', label: 'CSS' },
    { value: 'devops', label: 'DevOps / Docker' },
    { value: 'html', label: 'HTML' }
  ];

  const categories = ['Frontend', 'Backend', 'Database', 'Utilities', 'DevOps', 'Security'];

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-4xl mx-auto w-full flex flex-col gap-6">
        
        {/* Header navigation */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 bg-white border border-slate-200/60 text-slate-500 hover:text-slate-800 rounded-lg transition-all shadow-xs"
            title="Go Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Edit Snippet</h1>
            <p className="text-xs text-slate-500">Update configuration, tags, or raw source code of your saved script.</p>
          </div>
        </div>

        {/* Edit Form Card */}
        <Card className="bg-white border border-slate-100 p-6 md:p-8 shadow-xs">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title Input */}
              <Input
                id="edit-title"
                label="Snippet Title"
                value={title}
                onChange={setTitle}
                error={errors.title}
                placeholder="e.g. Redux Toolkit Boilerplate Store"
              />

              {/* Tags Input */}
              <Input
                id="edit-tags"
                label="Tags (Comma separated)"
                value={tagsString}
                onChange={setTagsString}
                placeholder="react, redux, async, boilerplate"
              />
            </div>

            {/* Description Textarea */}
            <Textarea
              id="edit-desc"
              label="Description / Purpose"
              value={description}
              onChange={setDescription}
              error={errors.description}
              maxLength={200}
              placeholder="Explain why this code block is valuable and how to invoke it..."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Language Select */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-lang" className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
                  Language Spec
                </label>
                <select
                  id="edit-lang"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-white text-slate-900 border border-slate-200 rounded-lg py-2.5 px-4 outline-hidden transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 text-sm"
                >
                  {languages.map(lang => (
                    <option key={lang.value} value={lang.value}>{lang.label}</option>
                  ))}
                </select>
              </div>

              {/* Category Select */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-category" className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
                  Category
                </label>
                <select
                  id="edit-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white text-slate-900 border border-slate-200 rounded-lg py-2.5 px-4 outline-hidden transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 text-sm"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Visibility Select */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="edit-visibility" className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
                  Visibility Status
                </label>
                <select
                  id="edit-visibility"
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value)}
                  className="w-full bg-white text-slate-900 border border-slate-200 rounded-lg py-2.5 px-4 outline-hidden transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 text-sm"
                >
                  <option value="public">Public (Everyone can view)</option>
                  <option value="private">Private (Only you can access)</option>
                </select>
              </div>
            </div>

            {/* Code editor */}
            <CodeEditor
              value={code}
              onChange={setCode}
              language={language}
              error={errors.code}
              placeholder={`// Edit your code here...`}
            />

            {/* Favorite Checkbox */}
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-100 p-4 rounded-xl">
              <input
                id="edit-fav"
                type="checkbox"
                checked={favorite}
                onChange={(e) => setFavorite(e.target.checked)}
                className="w-4.5 h-4.5 text-slate-900 border-slate-300 rounded focus:ring-slate-900 cursor-pointer"
              />
              <label htmlFor="edit-fav" className="text-xs font-bold text-slate-700 cursor-pointer">
                Keep this snippet bookmarked in my Favorites folder
              </label>
            </div>

            {/* Form actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 bg-slate-50/20 -mx-6 md:-mx-8 px-6 md:px-8">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                icon={Save}
                loading={saving}
              >
                Save Changes
              </Button>
            </div>

          </form>
        </Card>

      </main>
    </div>
  );
}
