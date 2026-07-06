import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Building, MapPin, Github, Twitter, Globe, Save, Award, Calendar 
} from 'lucide-react';
import { useSnippets } from '../context/SnippetContext.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Input from '../components/Input.jsx';
import Textarea from '../components/Textarea.jsx';

export default function Profile() {
  const { user, updateProfile, snippets } = useSnippets();
  const navigate = useNavigate();

  // Profile fields state
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [github, setGithub] = useState('');
  const [twitter, setTwitter] = useState('');
  const [website, setWebsite] = useState('');
  const [avatar, setAvatar] = useState('');

  // Form errors
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
      setCompany(user.company || '');
      setLocation(user.location || '');
      setGithub(user.github || '');
      setTwitter(user.twitter || '');
      setWebsite(user.website || '');
      setAvatar(user.avatar || '');
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <p className="text-sm font-semibold text-slate-500">Please sign in to view your profile details.</p>
        </main>
      </div>
    );
  }

  // Calculate statistics
  const snippetsCount = snippets.length;
  const favCount = snippets.filter(s => s.favorite).length;

  const validate = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full name is required';
    } else if (name.length < 2) {
      tempErrors.name = 'Name must be at least 2 characters';
    }

    if (bio.length > 150) {
      tempErrors.bio = 'Bio cannot exceed 150 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    updateProfile({
      name,
      bio,
      company,
      location,
      github,
      twitter,
      website,
      avatar
    });
  };

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-5xl mx-auto w-full flex flex-col gap-6">
        
        {/* Header Grid */}
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Account Profile</h1>
          <p className="text-xs text-slate-500 mt-1">Manage your developer profile public bio, links and display settings.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left Column (Display Profile Visual Cards) */}
          <div className="flex flex-col gap-6">
            
            <Card className="bg-white border border-slate-100 flex flex-col items-center text-center p-6">
              <img
                src={avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt={name}
                className="w-24 h-24 rounded-full object-cover border-2 border-slate-100 shadow-xs ring-4 ring-slate-900/5 mb-4"
              />
              <h2 className="text-base font-bold text-slate-900">{name}</h2>
              <p className="text-xs font-semibold text-slate-400 mt-0.5">{user.email}</p>
              
              {bio && (
                <p className="text-xs text-slate-500 mt-3.5 italic leading-relaxed px-2">
                  "{bio}"
                </p>
              )}

              {/* Badges and tags */}
              <div className="flex items-center gap-2 mt-4.5 pt-4.5 border-t border-slate-100 w-full justify-center">
                <div className="flex flex-col items-center flex-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Snippets</span>
                  <span className="text-lg font-black text-slate-800 leading-none mt-1">{snippetsCount}</span>
                </div>
                <div className="h-6 w-px bg-slate-100" />
                <div className="flex flex-col items-center flex-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Starred</span>
                  <span className="text-lg font-black text-slate-800 leading-none mt-1">{favCount}</span>
                </div>
              </div>
            </Card>

            {/* Quick Details List */}
            <Card className="bg-white border border-slate-100 p-5 flex flex-col gap-3.5">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">Vault Statistics</h3>
              
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <Award className="w-4 h-4 text-slate-400" />
                <span>Account Status: <span className="font-bold text-emerald-600">Pro Sandbox</span></span>
              </div>
              
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Joined Date: <span className="font-bold text-slate-700">{new Date(user.joinedDate || '2026-05-12').toLocaleDateString()}</span></span>
              </div>
            </Card>

          </div>

          {/* Right Column (Edit Form Profile) */}
          <div className="lg:col-span-2">
            <Card className="bg-white border border-slate-100 p-6 md:p-8">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-4 mb-6">Profile Settings</h3>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                {/* Visual Avatar Link */}
                <Input
                  id="profile-avatar"
                  label="Profile Picture URL"
                  value={avatar}
                  onChange={setAvatar}
                  placeholder="https://images.unsplash.com/photo-..."
                />

                {/* Name & Bio */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    id="profile-name"
                    label="Full Name"
                    value={name}
                    onChange={setName}
                    error={errors.name}
                    icon={User}
                    placeholder="Enter your name..."
                  />
                  
                  <Input
                    id="profile-company"
                    label="Company / Affiliation"
                    value={company}
                    onChange={setCompany}
                    icon={Building}
                    placeholder="Enter company name..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    id="profile-location"
                    label="Location"
                    value={location}
                    onChange={setLocation}
                    icon={MapPin}
                    placeholder="San Francisco, CA"
                  />

                  <Input
                    id="profile-website"
                    label="Personal Portfolio Website"
                    value={website}
                    onChange={setWebsite}
                    icon={Globe}
                    placeholder="website.dev"
                  />
                </div>

                {/* Bio text area */}
                <Textarea
                  id="profile-bio"
                  label="Short Bio / Description"
                  value={bio}
                  onChange={setBio}
                  error={errors.bio}
                  maxLength={150}
                  placeholder="Tell other developers about yourself..."
                />

                {/* Social media handles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-50">
                  <Input
                    id="profile-github"
                    label="GitHub Profile Handle"
                    value={github}
                    onChange={setGithub}
                    icon={Github}
                    placeholder="github.com/your-username"
                  />

                  <Input
                    id="profile-twitter"
                    label="Twitter / X Profile"
                    value={twitter}
                    onChange={setTwitter}
                    icon={Twitter}
                    placeholder="twitter.com/your-username"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end pt-5 border-t border-slate-100 mt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    icon={Save}
                  >
                    Save Changes
                  </Button>
                </div>

              </form>
            </Card>
          </div>

        </div>

      </main>
    </div>
  );
}
