import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Code2, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import { supabase } from '../services/supabase.js';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import Card from '../components/Card.jsx';

export default function ResetPassword() {
  const { showToast } = useSnippets();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Helper to extract parameters from URL
  const getParameterByName = (name, url = window.location.href) => {
    name = name.replace(/[\[\]]/g, '\\$&');
    const regex = new RegExp('[?&#]' + name + '(=([^&#]*)|&|#|$)');
    const results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, ' '));
  };

  useEffect(() => {
    const initSession = async () => {
      const accessToken = getParameterByName('access_token');
      const refreshToken = getParameterByName('refresh_token');

      if (accessToken && refreshToken) {
        setSessionLoading(true);
        try {
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken
          });
          if (error) {
            console.error('Error setting recovery session:', error.message);
            showToast('Session Error', 'The recovery session could not be established. Please try resetting your password again.', 'error');
            setErrors({ api: 'Your recovery session has expired or is invalid. Please trigger a new password reset email.' });
          } else {
            console.log('Successfully established recovery session!', data);
            showToast('Secure Session Established', 'You are now authorized to update your password.', 'success');
          }
        } catch (err) {
          console.error('Exception setting session:', err);
          setErrors({ api: 'An unexpected error occurred while verifying your security token.' });
        } finally {
          setSessionLoading(false);
        }
      } else {
        // If there are no tokens in the URL, check if there is an active session
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (!session) {
            setErrors({ api: 'Access link is invalid or missing security credentials. Please request a new password reset link.' });
          }
        } catch (err) {
          console.error('Error checking current session:', err);
        }
        setSessionLoading(false);
      }
    };

    initSession();
  }, []);

  const validate = () => {
    const tempErrors = {};
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});
    try {
      // Re-verify and ensure session is active right before updating
      const accessToken = getParameterByName('access_token');
      const refreshToken = getParameterByName('refresh_token');
      
      if (accessToken && refreshToken) {
        console.log('Ensuring session is set before updating user...');
        await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken
        });
      }

      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;

      setSuccess(true);
      showToast('Password Updated', 'Your password has been changed successfully. You can now use your new password.', 'success');
      
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/dashboard', { replace: true });
      }, 2000);
    } catch (err) {
      setErrors({ api: err.message });
      showToast('Update Failed', err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md flex flex-col items-center">
        
        {/* Brand Header */}
        <Link to="/" className="flex items-center gap-2.5 mb-8 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs group-hover:scale-105 transition-transform duration-200">
            <Code2 className="w-6 h-6" />
          </div>
          <span className="font-extrabold text-xl text-slate-900 tracking-tight">
            Snippet<span className="text-slate-500">Vault</span>
          </span>
        </Link>

        {/* Form Card */}
        <Card className="w-full bg-white/70 backdrop-blur-md border border-slate-100 p-8 shadow-xl rounded-2xl flex flex-col">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Create New Password
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Please enter your new strong password below to secure your workspace account.
            </p>
          </div>

          {errors.api && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errors.api}</span>
            </div>
          )}

          {sessionLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <RefreshCw className="w-8 h-8 text-slate-800 animate-spin" />
              <p className="text-xs text-slate-500 mt-3 font-medium animate-pulse">Verifying security token...</p>
            </div>
          ) : success ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-medium flex flex-col items-center text-center gap-2.5">
              <CheckCircle className="w-10 h-10 text-emerald-600 animate-pulse" />
              <div>
                <p className="font-bold text-sm">Password Updated Successfully!</p>
                <p className="text-slate-500 mt-1">Redirecting you to your secure workspace dashboard...</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Password Field */}
              <Input
                id="reset-password"
                label="New Password"
                type="password"
                value={password}
                onChange={(v) => setPassword(v)}
                error={errors.password}
                icon={Lock}
                placeholder="••••••••"
              />

              {/* Confirm Password Field */}
              <Input
                id="reset-password-confirm"
                label="Confirm New Password"
                type="password"
                value={confirmPassword}
                onChange={(v) => setConfirmPassword(v)}
                error={errors.confirmPassword}
                icon={Lock}
                placeholder="••••••••"
              />

              {/* Submit Action */}
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="w-full mt-2"
              >
                Update Password
              </Button>
            </form>
          )}

        </Card>
      </div>
    </div>
  );
}
