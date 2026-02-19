import React, { JSX } from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import ThemeToggle from './components/ThemeToggle';

export default function App(): JSX.Element {
  return (
    <div>
      <header>
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between gap-4">
          <nav className="flex items-center gap-4">
            <Link to="/" className="text-xl font-display font-semibold text-slate-900 dark:text-slate-100">
              brrow
            </Link>
            <Link to="/" className="text-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600">Home</Link>
            <Link to="/about" className="text-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600">About</Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-7 shadow-lg text-slate-900 dark:text-slate-100 animate-fade-in-up">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
          <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">Built with React + Vite • backend: /api/health</div>
        </div>
      </main>
    </div>
  );
}
