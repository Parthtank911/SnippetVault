import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Code2, Sparkles, Shield, Zap, Search, Layers, 
  ArrowRight, Users, Check, HelpCircle, ChevronDown, ChevronUp, Star
} from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import Footer from '../components/Footer.jsx';

export default function Landing() {
  const navigate = useNavigate();
  const { user, platformStats, fetchPlatformStats } = useSnippets();
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    if (fetchPlatformStats) {
      fetchPlatformStats();
    }
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const features = [
    {
      icon: Shield,
      title: 'Secure Local Vault',
      description: 'Your snippets are encrypted and safely stored in your local storage engine. Completely secure, private, and lightning fast.'
    },
    {
      icon: Zap,
      title: 'Instant Copy & Use',
      description: 'One-click copy, quick-edit, and clear visual indicators. Never lose time searching through chaotic Slack logs or historical git repos.'
    },
    {
      icon: Search,
      title: 'Advanced Search & Filter',
      description: 'Find any code snippet in milliseconds by filtering on title, descriptions, custom categories, or metadata tags.'
    },
    {
      icon: Code2,
      title: 'Syntax Highlighting',
      description: 'Built-in support for Javascript, Python, Rust, SQL, DevOps/Bash, HTML, CSS, and more with elegant themes.'
    },
    {
      icon: Layers,
      title: 'Category Organization',
      description: 'Keep your snippets grouped by categories like Frontend, Backend, Database, Utilities, DevOps, and Security.'
    },
    {
      icon: Sparkles,
      title: 'Supabase-Ready Schema',
      description: 'Engineered with clean architectural separation. Ready to sync to Supabase or your custom database with zero friction.'
    }
  ];

  const faqs = [
    {
      q: 'How does SnippetVault secure my snippets?',
      a: 'SnippetVault stores all your code snippets inside your local browser engine. It runs entirely sandbox-secure, ensuring no third parties can read your code without your permission.'
    },
    {
      q: 'Can I use it offline?',
      a: 'Yes! Since it relies on local caching and a robust state model, you can access, read, and search all your snippets even when completely disconnected from the internet.'
    },
    {
      q: 'Is there a limit to how many snippets I can save?',
      a: 'There are no active limits on the number of snippets or tags you can create. Your personal sandbox allows you to store thousands of scripts easily.'
    },
    {
      q: 'How can I sync this with Supabase or PostgreSQL later?',
      a: 'SnippetVault is built from the ground up with clean modular state. The context layer is fully prepared for Supabase API integration. You can easily plug in a database URL and sync with our pre-configured schema.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24 border-b border-slate-100">
        <div className="absolute inset-0 bg-radial-[at_50%_-20%] from-slate-100/50 via-white to-white pointer-events-none" />
        
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          
          {/* Tag Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200/60 text-xs font-semibold text-slate-700 mb-6 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>Developer Workspace Sandbox v1.2</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] max-w-3xl"
          >
            Store, Organize and Access Your Code Snippets <span className="bg-linear-to-r from-slate-900 to-slate-500 bg-clip-text text-transparent">Anytime.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-slate-500 mt-6 max-w-2xl leading-relaxed"
          >
            SnippetVault is a clean, lightning-fast developer hub to organize reusable scripts, setup boilerplate files, and build a modular codebase catalog offline.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-3.5 mt-10 w-full justify-center"
          >
            {user ? (
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconRight
                onClick={() => navigate('/dashboard')}
              >
                Go To Dashboard
              </Button>
            ) : (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  iconRight
                  onClick={() => navigate('/register')}
                >
                  Start Vault Free
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/login')}
                >
                  Sign In to Account
                </Button>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* CSS-rendered Beautiful Mockup Showcase */}
      <section className="bg-slate-50/50 py-16 border-b border-slate-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Aesthetic Pairings</h2>
            <p className="text-xl font-bold text-slate-900 mt-1">Engineered for absolute code readability</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-slate-950 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden flex flex-col font-mono text-[11px] leading-relaxed text-slate-200"
          >
            {/* Mock Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-slate-500 text-[10px] ml-2 font-sans font-semibold">snippetvault_api_proxy.js</span>
              </div>
              <Badge variant="success">JavaScript</Badge>
            </div>

            {/* Mock Code */}
            <div className="flex p-4 overflow-x-auto">
              <div className="text-slate-600 text-right pr-4 border-r border-slate-800 select-none min-w-8">
                <p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><p>6</p><p>7</p>
              </div>
              <div className="pl-4 font-mono text-slate-300">
                <p><span className="text-purple-400">import</span> express <span className="text-purple-400">from</span> <span className="text-emerald-300">'express'</span>;</p>
                <p><span className="text-purple-400">const</span> app = <span className="text-cyan-400">express</span>();</p>
                <p>&nbsp;</p>
                <p><span className="text-slate-500">// Proxy requests safely to conceal secrets</span></p>
                <p>app.<span className="text-cyan-400">get</span>(<span className="text-emerald-300">"/api/vault"</span>, <span className="text-cyan-400">async</span> (req, res) =&gt; &#123;</p>
                <p>&nbsp;&nbsp;<span className="text-purple-400">return</span> res.<span className="text-cyan-400">json</span>(&#123; <span className="text-amber-300">status:</span> <span className="text-emerald-300">"active"</span>, <span className="text-amber-300">database:</span> <span className="text-emerald-300">"local"</span> &#125;);</p>
                <p>&#125;);</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="py-20 border-b border-slate-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Features</h2>
            <p className="text-3xl font-extrabold text-slate-900 mt-2">Everything you need, nothing you don't</p>
            <p className="text-slate-500 text-sm mt-3">A streamlined design matching real development standards. Keep boilerplate files close and clean.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <Card key={index} className="flex flex-col gap-3 group hover:border-slate-300 transition-all">
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-900 w-fit group-hover:bg-slate-900 group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{feat.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{feat.description}</p>
                </Card>
              );
            })}
          </div>

        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="flex flex-col items-center gap-1">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {platformStats?.totalSnippets ?? 0}
              </span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">Snippets Organized</span>
            </div>
            
            <div className="flex flex-col items-center gap-1">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {platformStats?.totalProfiles ?? 0}
              </span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">Active Developers</span>
            </div>
            
            <div className="flex flex-col items-center gap-1">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {platformStats?.uptime ?? 100}%
              </span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">Local Sandbox Uptime</span>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="py-20 bg-slate-50/40 border-b border-slate-100">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <HelpCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <h2 className="text-2xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm mt-2">Have questions about SnippetVault? Find answers below.</p>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-100 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex items-center justify-between w-full p-5 text-left font-semibold text-slate-900 text-sm hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </button>
                  {isOpen && (
                    <div className="p-5 border-t border-slate-100 bg-slate-50/50 text-xs text-slate-500 leading-relaxed animate-slide-down">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-radial-[at_50%_120%] from-slate-100/50 via-white to-white pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Elevate Your Developer Workflow Today</h2>
          <p className="text-slate-500 text-sm mt-4 max-w-xl leading-relaxed">
            Stop searching for lines of code in scattered places. Save snippets to SnippetVault, tag them for fast filters, and access them anytime, offline or online.
          </p>
          <div className="mt-8">
            <Button
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconRight
              onClick={() => navigate(user ? '/dashboard' : '/register')}
            >
              {user ? 'Go To Dashboard' : 'Get Started for Free'}
            </Button>
          </div>
        </div>
      </section>

      <Footer />

    </div>
  );
}
