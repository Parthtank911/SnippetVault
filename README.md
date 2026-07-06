# 💻 SnippetVault

> Store, Organize, and Access Your Code Snippets Anytime.

**SnippetVault** is a modern, high-performance web application designed for developers to securely store, organize, and manage their code snippets. Built with a responsive, modern glassmorphic interface and backed by Supabase and PostgreSQL, SnippetVault ensures your codebase knowledge is always at your fingertips.

---

## ✨ Features

- **🔒 Secure Authentication**: Robust user authentication via email & password, powered by Supabase Auth, featuring real-time state tracking and automatic user profile synchronization.
- **📁 Efficient Snippet Management**: Easily create, read, update, and delete snippets with complete control over title, code content, description, language, tags, and visibility settings.
- **🏷️ Smart Categorization**: Organize your code vault using custom tags, language filters, and intuitive search terms.
- **📋 One-Click Copy**: Copy code instantly to your clipboard directly from the beautifully formatted code preview panel.
- **📊 Platform Analytics**: Real-time aggregation of platform metrics such as total active snippets and global developers, leveraging secure database RPCs.
- **👤 Developer Profile Vault**: Custom avatar, custom biography, work location, website, and social links to personalize your account.
- **🛡️ High Security**: Strict PostgreSQL Row Level Security (RLS) policies and security-hardened database functions to safeguard user data.

---

## 🛠️ Tech Stack

- **Frontend**: [React.js](https://react.dev/) + [Vite](https://vite.dev/) (Rapid Development & Fast Builds)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Responsive Utility-First CSS)
- **Icons**: [Lucide React](https://lucide.dev/) (Clean Vector Icons)
- **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL Database, Auth Service, Real-Time Subscriptions)
- **Security**: PostgreSQL Row Level Security (RLS), custom DB Triggers, and Schema Security Hardening.

---

## 📂 Project Structure

```text
├── src/
│   ├── components/       # Reusable UI elements (Navbar, Cards, Protected Routes, Loading, Toast)
│   ├── context/          # SnippetContext.jsx (Central authentication and data state engine)
│   ├── pages/            # View screens (Landing, Login, Register, Profile, Dashboard, ResetPassword)
│   ├── services/         # Supabase client, API abstractions, and error handlers
│   └── App.jsx           # Main application entry point and routing architecture
├── supabase/
│   └── schema.sql        # Database tables, triggers, functions, and RLS policies
├── .env.example          # Template for required environment variables
└── README.md             # This professional documentation
```

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies
First, install the package dependencies:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory based on the `.env.example` template:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_public_key
```

### 3. Setup the Database Schema
To prepare your database backend:
1. Go to your **Supabase Project Dashboard**.
2. Click on the **SQL Editor** in the left-hand navigation panel.
3. Open a **New Query**.
4. Copy the entire contents of the `supabase/schema.sql` file in this repository.
5. Paste it into the editor and click **Run**. This will build the `profiles` table, the `snippets` table, RLS policies, automatic triggers, and secure platform metrics queries.

### 4. Run the Local Development Server
Start the Vite dev server locally:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` or the port displayed in your terminal.

---

## 🔒 Security Best Practices Implemented

To ensure enterprise-grade security for your snippet data, the application uses these PostgreSQL best practices:

- **Row Level Security (RLS)**: Users can only select, insert, update, or delete snippets belonging directly to their own `user_id`. Under no circumstance can another user access your private code vault.
- **Security Definer Hardening**: All Database triggers and functions use the `SECURITY DEFINER SET search_path = public` configuration. This prevents standard search-path hijacking attacks, keeping execution environments safe and secure.
- **Authentication Resilience**: Built-in state-check fallback layers intercept invalid or stale client sessions instantly, redirecting developers safely back to authentication.

---

## 📜 Available NPM Scripts

- `npm run dev`: Starts the development server with HMR.
- `npm run build`: Compiles the React/Vite application into production-ready static assets in `/dist`.
- `npm run lint`: Validates the React and JavaScript syntax for errors or warnings.

# SnippetVault

🔗 **Live Demo:** [snippetvault-ck1w.onrender.com](https://snippetvault-ck1w.onrender.com)

Store, organize, and access your code snippets.
