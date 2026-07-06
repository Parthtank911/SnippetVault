import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Code2, ShieldAlert } from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import Card from '../components/Card.jsx';

export default function Register() {
  const { register } = useSnippets();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full name is required';
    }

    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Invalid email format';
    }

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
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setErrors({ api: err.message });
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

        {/* Register Card */}
        <Card className="w-full bg-white/70 backdrop-blur-md border border-slate-100 p-8 shadow-xl rounded-2xl flex flex-col">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-slate-900">Create your free Account</h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              Unlock cloud secure vaults, tag limits, and fast search profiles.
            </p>
          </div>

          {errors.api && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{errors.api}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Name Field */}
            <Input
              id="register-name"
              label="Full Name"
              type="text"
              value={name}
              onChange={(v) => setName(v)}
              error={errors.name}
              icon={User}
              placeholder="John Doe"
            />

            {/* Email Field */}
            <Input
              id="register-email"
              label="Email Address"
              type="email"
              value={email}
              onChange={(v) => setEmail(v)}
              error={errors.email}
              icon={Mail}
              placeholder="john@example.com"
            />

            {/* Password Field */}
            <Input
              id="register-password"
              label="Password"
              type="password"
              value={password}
              onChange={(v) => setPassword(v)}
              error={errors.password}
              icon={Lock}
              placeholder="••••••••"
            />

            {/* Confirm Password Field */}
            <Input
              id="register-confirm"
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(v) => setConfirmPassword(v)}
              error={errors.confirmPassword}
              icon={Lock}
              placeholder="••••••••"
            />

            {/* Terms Acknowledgement */}
            <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
              By completing signup, you agree to store encrypted snippet keys safely on your device in compliance with our standard guidelines.
            </p>

            {/* Action Button */}
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full mt-2"
            >
              Create Account
            </Button>
          </form>

          {/* Login Redirect Link */}
          <p className="text-center text-xs text-slate-500 font-medium mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-slate-900 font-bold hover:underline">
              Sign In
            </Link>
          </p>

        </Card>
      </div>
    </div>
  );
}
