import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSnippets } from '../context/SnippetContext.jsx';
import Loader from './Loader.jsx';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useSnippets();
  const location = useLocation();

  if (loading) {
    return <Loader fullscreen message="Verifying authentication session..." />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
