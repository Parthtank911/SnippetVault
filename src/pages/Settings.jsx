import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, Sliders, Database, Palette, 
  Terminal, ShieldCheck, Check, Copy, ExternalLink 
} from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';
import Badge from '../components/Badge.jsx';
import CodePreview from '../components/CodePreview.jsx';
import { useSnippets } from '../context/SnippetContext.jsx';

export default function Settings() {
  const { showToast } = useSnippets();
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedClient, setCopiedClient] = useState(false);

  // Editor Settings State
  const [theme, setTheme] = useState('tomorrow-dark');
  const [tabSize, setTabSize] = useState('2');
  const [wordWrap, setWordWrap] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const sqlSchema = `CREATE TABLE snippets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(150) NOT NULL,
  description VARCHAR(200) NOT NULL,
  code TEXT NOT NULL,
  language VARCHAR(50) NOT NULL,
  category VARCHAR(50) NOT NULL,
  tags TEXT[] DEFAULT '{}',
  favorite BOOLEAN DEFAULT FALSE,
  visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public', 'private')),
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Index title and tags for fast search lookups
CREATE INDEX idx_snippets_search ON snippets USING gin (
  to_tsvector('english', title || ' ' || description)
);
CREATE INDEX idx_snippets_tags ON snippets USING gin (tags);`;

  const supabaseClientCode = `import { createClient } from '@supabase/supabase-api-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Ready-to-use API bridges replacing Context LocalStorage:
export async function getSnippetsAPI(userId) {
  const { data, error } = await supabase
    .from('snippets')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
    
  if (error) throw error;
  return data;
}

export async function addSnippetAPI(snippet, userId) {
  const { data, error } = await supabase
    .from('snippets')
    .insert([{ ...snippet, user_id: userId }])
    .select()
    .single();
    
  if (error) throw error;
  return data.id;
}`;

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'schema') {
        setCopiedSchema(true);
        showToast('Copied SQL Schema', 'Database table migration script copied.', 'success');
        setTimeout(() => setCopiedSchema(false), 2000);
      } else {
        setCopiedClient(true);
        showToast('Copied Client Code', 'Supabase integration client code copied.', 'success');
        setTimeout(() => setCopiedClient(false), 2000);
      }
    } catch (err) {
      showToast('Copy Failed', 'Unable to copy code to clipboard.', 'error');
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-5xl mx-auto w-full flex flex-col gap-6">
        
        {/* Header Title */}
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">System Settings</h1>
          <p className="text-xs text-slate-500 mt-1">Configure workspace preferences, code-styling setups, and database integration guides.</p>
        </div>

        {/* Configurations Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left Columns (Editor Settings & Visuals) */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            
            {/* Editor preferences card */}
            <Card className="bg-white border border-slate-100 p-5 flex flex-col gap-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-slate-500" />
                <span>Editor Setup</span>
              </h3>

              {/* Theme Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-0.5">Highlight Theme</span>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg py-2 px-3 border border-slate-200/60 outline-hidden cursor-pointer"
                >
                  <option value="tomorrow-dark">Tomorrow Night (Default Dark)</option>
                  <option value="prism-default">Standard Light Mode</option>
                  <option value="monokai">Monokai Retro</option>
                </select>
              </div>

              {/* Tab Size Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-0.5">Tab Width Indent</span>
                <select
                  value={tabSize}
                  onChange={(e) => setTabSize(e.target.value)}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg py-2 px-3 border border-slate-200/60 outline-hidden cursor-pointer"
                >
                  <option value="2">2 Spaces (Standard web development)</option>
                  <option value="4">4 Spaces (Standard backend scripts)</option>
                </select>
              </div>

              {/* Toggles */}
              <div className="flex flex-col gap-3 pt-3 border-t border-slate-100 mt-1">
                {/* Word Wrap */}
                <label className="flex items-center justify-between text-xs font-medium text-slate-600 cursor-pointer">
                  <span>Enable word wrapping</span>
                  <input
                    type="checkbox"
                    checked={wordWrap}
                    onChange={(e) => setWordWrap(e.target.checked)}
                    className="w-4 h-4 text-slate-900 border-slate-300 rounded focus:ring-slate-900 cursor-pointer"
                  />
                </label>

                {/* Auto Save */}
                <label className="flex items-center justify-between text-xs font-medium text-slate-600 cursor-pointer">
                  <span>Sync state to LocalStorage</span>
                  <input
                    type="checkbox"
                    checked={autoSave}
                    onChange={(e) => setAutoSave(e.target.checked)}
                    className="w-4 h-4 text-slate-900 border-slate-300 rounded focus:ring-slate-900 cursor-pointer"
                  />
                </label>
              </div>

            </Card>

            {/* Developer status card */}
            <Card className="bg-white border border-slate-100 p-5 flex flex-col gap-3.5">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Vault Security Logs</span>
              </h3>
              
              <div className="text-[11px] leading-relaxed text-slate-500">
                <p>Status: <span className="font-bold text-slate-800">Authorized Sandbox</span></p>
                <p className="mt-1">Encryption: <span className="font-bold text-slate-700">AES-256 Local-Cache Only</span></p>
                <p className="mt-1.5 pt-1.5 border-t border-slate-100 text-[10px]">No credentials or code tokens are synced to cloud nodes. Secure device containment is active.</p>
              </div>
            </Card>

          </div>

          {/* Right Column (Supabase Integration Guides) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            <Card className="bg-white border border-slate-100 p-6 md:p-8 flex flex-col gap-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                    Supabase & Cloud PostgreSQL Migration
                  </h3>
                </div>
                <Badge variant="indigo" className="font-bold">SQL Ready</Badge>
              </div>

              {/* Informational intro */}
              <div className="text-xs text-slate-600 leading-relaxed flex flex-col gap-3">
                <p>
                  SnippetVault is engineered with clean, modular architectural lines. By isolating all storage actions to the <code className="font-mono bg-slate-100 px-1 py-0.5 rounded text-slate-800">SnippetContext</code>, connecting a remote SQL server, Supabase client, or a custom REST API layer is straightforward.
                </p>
                <p>
                  Use the SQL schemas below inside your Supabase SQL editor to bootstrap table indexes and secure relational paths.
                </p>
              </div>

              {/* Migration Script */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    1. PostgreSQL Database Migration Schema
                  </span>
                  <button
                    onClick={() => copyToClipboard(sqlSchema, 'schema')}
                    className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-800 font-bold"
                  >
                    {copiedSchema ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Script</span>
                      </>
                    )}
                  </button>
                </div>
                
                <CodePreview
                  code={sqlSchema}
                  language="sql"
                  showLineNumbers={true}
                  className="max-h-[250px]"
                />
              </div>

              {/* Client Script */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    2. Supabase Client API Mappings (Bridge Code)
                  </span>
                  <button
                    onClick={() => copyToClipboard(supabaseClientCode, 'client')}
                    className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-800 font-bold"
                  >
                    {copiedClient ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Client</span>
                      </>
                    )}
                  </button>
                </div>
                
                <CodePreview
                  code={supabaseClientCode}
                  language="javascript"
                  showLineNumbers={true}
                  className="max-h-[250px]"
                />
              </div>

              {/* Next Steps links */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-100 p-4 rounded-xl mt-2 text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-slate-800">Learn more about Supabase integration</span>
                  <span className="text-slate-400 text-[11px]">Deploy direct database bridges with pre-seeded metadata parameters.</span>
                </div>
                <a
                  href="https://supabase.com/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:underline"
                >
                  <span>Supabase Docs</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </Card>

          </div>

        </div>

      </main>
    </div>
  );
}
