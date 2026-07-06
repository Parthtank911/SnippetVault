import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Code2, ArrowLeft, Home, FileQuestion } from 'lucide-react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md text-center flex flex-col items-center">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 mb-8 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Code2 className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-xl text-slate-900 tracking-tight">
            Snippet<span className="text-slate-500">Vault</span>
          </span>
        </Link>

        {/* 404 Card */}
        <Card className="bg-white border border-slate-100 p-8 shadow-xl rounded-2xl w-full flex flex-col items-center">
          
          {/* Graphic marker */}
          <div className="p-4 bg-rose-50 text-rose-600 rounded-full mb-6">
            <FileQuestion className="w-10 h-10 animate-bounce" />
          </div>

          <h2 className="text-2xl font-black text-slate-900">Line 404</h2>
          <p className="text-xs font-bold text-rose-600 uppercase tracking-widest mt-1">Snippet Not Found</p>
          
          <p className="text-xs text-slate-500 max-w-xs mt-3 leading-relaxed">
            The script block you are trying to query does not exist in this secure workspace, or the target path was modified.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full mt-8">
            <Button
              variant="outline"
              size="md"
              icon={ArrowLeft}
              onClick={() => navigate(-1)}
              className="flex-1 text-slate-600 font-semibold border-slate-200 hover:bg-slate-50"
            >
              Go Back
            </Button>
            <Button
              variant="primary"
              size="md"
              icon={Home}
              onClick={() => navigate('/')}
              className="flex-1"
            >
              Vault Home
            </Button>
          </div>

        </Card>

      </div>
    </div>
  );
}
