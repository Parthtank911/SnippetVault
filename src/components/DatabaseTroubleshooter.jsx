import React, { useState } from 'react';
import { AlertTriangle, Check, Copy, RefreshCw, X, Database, ShieldAlert, KeyRound } from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Button from './Button.jsx';

export default function DatabaseTroubleshooter() {
  const { 
    user, 
    schemaError, 
    permissionError, 
    setSchemaError, 
    setPermissionError, 
    addSnippet, 
    showToast 
  } = useSnippets();

  const [copiedText, setCopiedText] = useState(null);
  const [retrying, setRetrying] = useState(false);

  // If there are no active DB issues, do not render this troubleshooter
  if (!schemaError && !permissionError) {
    return null;
  }

  const permissionsSql = `-- Run this in your Supabase SQL Editor to grant table permissions
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO postgres, anon, authenticated, service_role;`;

  const schemaSetupSql = `-- Table structure is defined in /supabase/schema.sql
-- Run the entire contents of /supabase/schema.sql in your Supabase SQL Editor 
-- to create both the 'profiles' and 'snippets' tables!`;

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    showToast('Copied to Clipboard', 'You can now paste this directly into your Supabase SQL Editor.', 'success');
    setTimeout(() => {
      setCopiedText(null);
    }, 2500);
  };

  const handleRetry = async () => {
    setRetrying(true);
    showToast('Retrying Connection', 'Attempting to synchronize with your cloud database...', 'info');
    
    // Reset local error states
    setSchemaError(false);
    setPermissionError(false);
    
    // Trigger a window reload or a re-fetch of critical sessions
    setTimeout(() => {
      setRetrying(false);
      window.location.reload();
    }, 1000);
  };

  const handleDismiss = () => {
    setSchemaError(false);
    setPermissionError(false);
  };

  return (
    <div className="bg-amber-50 border-y border-amber-200/80 px-4 py-5 sm:px-6 lg:px-8 shadow-sm">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            
            <div>
              <h3 className="text-base font-bold text-amber-900 tracking-tight flex items-center gap-2">
                Supabase Connection Action Required
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-800 border border-amber-200">
                  Setup Warning
                </span>
              </h3>
              
              <p className="mt-1.5 text-sm text-amber-800 leading-relaxed max-w-4xl">
                We detected that your Supabase cloud project is missing the correct schema tables, or the database roles lack permissions to execute inserts and selects. Follow the fast steps below to configure your database:
              </p>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Permissions Card */}
                <div className={`p-4 rounded-xl border bg-white ${permissionError ? 'border-amber-300 ring-2 ring-amber-400/20' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                    <KeyRound className="w-4 h-4 text-amber-700" />
                    <span>Fix 1: Permission Denied Error</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-normal">
                    If you received "permission denied for table snippets/profiles", run these SQL commands to grant immediate table access to signed-in users:
                  </p>
                  
                  <div className="mt-3 relative rounded-lg bg-slate-900 p-3 font-mono text-[11px] text-slate-300 leading-relaxed overflow-x-auto border border-slate-800 select-all">
                    <button
                      onClick={() => handleCopy(permissionsSql, 'permissions')}
                      className="absolute right-2 top-2 p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all border border-slate-700/50"
                      title="Copy SQL Commands"
                    >
                      {copiedText === 'permissions' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <pre className="pr-10">{permissionsSql}</pre>
                  </div>
                </div>

                {/* Schema Card */}
                <div className={`p-4 rounded-xl border bg-white ${schemaError ? 'border-amber-300 ring-2 ring-amber-400/20' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                    <Database className="w-4 h-4 text-amber-700" />
                    <span>Fix 2: Relation Does Not Exist / Schema Missing</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-normal">
                    If you received a table missing error, copy the entire SQL setup schema from <b>/supabase/schema.sql</b> and paste it in your editor:
                  </p>

                  <div className="mt-3 rounded-lg bg-slate-50 border border-slate-200 p-3 flex flex-col gap-2 justify-between">
                    <span className="text-xs font-semibold text-slate-700">
                      📄 File Path: <code className="bg-slate-100 px-1 py-0.5 rounded border border-slate-200 text-[11px] text-slate-800">/supabase/schema.sql</code>
                    </span>
                    <p className="text-[11px] text-slate-500">
                      Open your Supabase project, go to the <b>SQL Editor</b>, click <b>New Query</b>, copy-paste the contents of <code>schema.sql</code>, and click <b>Run</b>!
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button 
                  variant="primary" 
                  size="sm" 
                  icon={RefreshCw} 
                  loading={retrying}
                  onClick={handleRetry}
                  className="bg-amber-800 hover:bg-amber-900 focus:ring-amber-800 border-transparent text-white"
                >
                  Reload & Verify Schema
                </Button>
                <button
                  onClick={handleDismiss}
                  className="text-xs font-semibold text-amber-800 hover:text-amber-950 hover:underline transition-all"
                >
                  Dismiss warning
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleDismiss}
            className="p-1.5 rounded-lg text-amber-600 hover:bg-amber-100 hover:text-amber-900 transition-all shrink-0"
            title="Dismiss"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
