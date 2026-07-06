import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Mail, Lock, Code2, AlertCircle } from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import Card from '../components/Card.jsx';

export default function Login() {
  const { login, forgotPassword } = useSnippets();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  // Redirect path after logging in
  const redirectPath = location.state?.from?.pathname || '/dashboard';

  const validate = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Invalid email address';
    }

    if (!isForgotPassword) {
      if (!password) {
        tempErrors.password = 'Password is required';
      } else if (password.length < 6) {
        tempErrors.password = 'Password must be at least 6 characters';
      }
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
      if (isForgotPassword) {
        await forgotPassword(email);
        setResetSuccess(true);
      } else {
        await login(email, password);
        navigate(redirectPath, { replace: true });
      }
    } catch (err) {
      setErrors({ api: err.message });
    } finally {
      setLoading(false);
    }
  };

  const loadDemoUser = () => {
    setEmail('parthtank911@gmail.com');
    setPassword('password123');
    setIsForgotPassword(false);
    setErrors({});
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

        {/* Login Card */}
        <Card className="w-full bg-white/70 backdrop-blur-md border border-slate-100 p-8 shadow-xl rounded-2xl flex flex-col">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              {isForgotPassword ? 'Reset Password' : 'Sign in to your Vault'}
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              {isForgotPassword 
                ? 'Enter your email address and we will send you instructions to reset your password.'
                : 'Enter your credentials to access your stored snippets.'}
            </p>
          </div>

          {errors.api && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errors.api}</span>
            </div>
          )}

          {resetSuccess && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              Password reset link sent successfully! Check your inbox.
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Email Field */}
            <Input
              id="login-email"
              label="Email Address"
              type="email"
              value={email}
              onChange={(v) => setEmail(v)}
              error={errors.email}
              icon={Mail}
              placeholder="you@example.com"
            />

            {/* Password Field */}
            {!isForgotPassword && (
              <Input
                id="login-password"
                label="Password"
                type="password"
                value={password}
                onChange={(v) => setPassword(v)}
                error={errors.password}
                icon={Lock}
                placeholder="••••••••"
              />
            )}

            {/* Remember Me & Help */}
            {!isForgotPassword ? (
              <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" className="rounded border-slate-300 text-slate-900 focus:ring-slate-900" />
                  <span>Remember me</span>
                </label>
                <button 
                  type="button" 
                  onClick={() => {
                    setIsForgotPassword(true);
                    setResetSuccess(false);
                    setErrors({});
                  }}
                  className="text-slate-700 hover:text-slate-900 font-bold"
                >
                  Forgot Password?
                </button>
              </div>
            ) : (
              <div className="flex justify-end mt-1">
                <button 
                  type="button" 
                  onClick={() => {
                    setIsForgotPassword(false);
                    setResetSuccess(false);
                    setErrors({});
                  }}
                  className="text-xs font-bold text-slate-700 hover:text-slate-900"
                >
                  Back to Sign In
                </button>
              </div>
            )}

            {/* Submit Action */}
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full mt-2"
            >
              {isForgotPassword ? 'Send Reset Instructions' : 'Sign In'}
            </Button>
          </form>

          {/* Quick Demo Access Trigger */}
          {!isForgotPassword && (
            <>
              <div className="relative flex items-center justify-center my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <span className="relative px-3 bg-white text-[10px] font-bold text-slate-400 uppercase tracking-wider">Demo Sandbox</span>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={loadDemoUser}
                className="w-full border-dashed border-slate-300 text-slate-600 font-semibold"
              >
                Quick Fill Demo Credentials
              </Button>
            </>
          )}

          {/* Register Redirect Link */}
          <p className="text-center text-xs text-slate-500 font-medium mt-6">
            Don't have an account yet?{' '}
            <Link to="/register" className="text-slate-900 font-bold hover:underline">
              Create an account
            </Link>
          </p>

        </Card>
      </div>
    </div>
  );
}
