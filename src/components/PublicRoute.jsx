import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSnippets } from '../context/SnippetContext.jsx';
import Loader from './Loader.jsx';

export default function PublicRoute({ children }) {
  const { user, loading } = useSnippets();

  if (loading) {
    return <Loader fullscreen message="Verifying authentication session..." />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
