import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SnippetProvider } from './context/SnippetContext.jsx';
import Navbar from './components/Navbar.jsx';
import DatabaseTroubleshooter from './components/DatabaseTroubleshooter.jsx';
import ToastContainer from './components/Toast.jsx';

// Intercept Supabase password reset and auth email redirection hashes before HashRouter parses them.
// Supabase appends #access_token=... at the end of the redirect_to URL (which is /#/profile or similar).
// This creates multiple hash sections or hashes that HashRouter incorrectly parses as a single non-existent route, triggering a 404.
if (window.location.hash && (window.location.hash.includes('access_token=') || window.location.hash.includes('type=recovery'))) {
  if (!window.location.hash.includes('?access_token=') && !window.location.hash.includes('?type=recovery')) {
    const hash = window.location.hash;
    const paramsPart = hash.includes('access_token=') 
      ? hash.substring(hash.indexOf('access_token=')) 
      : hash.substring(hash.indexOf('type=recovery'));
      
    window.location.hash = `#/reset-password?${paramsPart}`;
  }
}

// Route Guards
import ProtectedRoute from './components/ProtectedRoute.jsx';
import PublicRoute from './components/PublicRoute.jsx';

// Pages
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Dashboard from './pages/Dashboard.jsx';
import MySnippets from './pages/MySnippets.jsx';
import CreateSnippet from './pages/CreateSnippet.jsx';
import EditSnippet from './pages/EditSnippet.jsx';
import ViewSnippet from './pages/ViewSnippet.jsx';
import Profile from './pages/Profile.jsx';
import Settings from './pages/Settings.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <SnippetProvider>
      <Router>
        <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
          {/* Sticky Global Navbar */}
          <Navbar />

          {/* Database troubleshooter (shows only when schema/permissions errors occur) */}
          <DatabaseTroubleshooter />

          {/* Core Page Views */}
          <div className="flex-1 flex flex-col">
            <Routes>
              {/* Public Landing View */}
              <Route path="/" element={<Landing />} />

              {/* Authentication Routes (Redirect back to dashboard if already logged in) */}
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                }
              />
              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <Register />
                  </PublicRoute>
                }
              />
              <Route
                path="/reset-password"
                element={<ResetPassword />}
              />

              {/* Protected Workspace Routes (Redirects to /login if unauthenticated) */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/snippets"
                element={
                  <ProtectedRoute>
                    <MySnippets />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/create"
                element={
                  <ProtectedRoute>
                    <CreateSnippet />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/edit/:id"
                element={
                  <ProtectedRoute>
                    <EditSnippet />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/snippet/:id"
                element={
                  <ProtectedRoute>
                    <ViewSnippet />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />

              {/* 404 Catch-All Page */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>

          {/* High Priority Toast Alerts Overlay */}
          <ToastContainer />
        </div>
      </Router>
    </SnippetProvider>
  );
}
