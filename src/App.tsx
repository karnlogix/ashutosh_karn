import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExecutiveSnapshot } from './components/ExecutiveSnapshot';
import { About } from './components/About';
import { AuditDashboard } from './components/AuditDashboard';
import { CareerTimeline } from './components/CareerTimeline';
import { Expertise } from './components/Expertise';
import { CaroExplorer } from './components/CaroExplorer';
import { TechnicalToolkit } from './components/TechnicalToolkit';
import { Certifications } from './components/Certifications';
import { Strengths } from './components/Strengths';
import { CareerFocus } from './components/CareerFocus';
import { Interests } from './components/Interests';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { RecruiterModal } from './components/RecruiterModal';
import { Briefcase } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ak_portfolio_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [recruiterModalOpen, setRecruiterModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('ak_portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('ak_portfolio_theme', 'light');
    }
  }, [darkMode]);

  // Keyboard shortcut ESC to close recruiter modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRecruiterModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#FBFBFA] dark:bg-[#0B101D] text-[#131B2E] dark:text-[#EDF2F7] transition-colors duration-200">
      {/* Sticky Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenRecruiter={() => setRecruiterModalOpen(true)}
      />

      {/* Main Page Landmark */}
      <main id="main-content" className="w-full max-w-full overflow-x-hidden">
        {/* Hero Section */}
        <Hero onOpenRecruiter={() => setRecruiterModalOpen(true)} />

        {/* Executive Recruiter Snapshot */}
        <ExecutiveSnapshot />

        {/* The Professional Profile (Editorial About) */}
        <About />

        {/* Interactive Audit & Finance Dashboard (4 Modules) */}
        <AuditDashboard darkMode={darkMode} />

        {/* CA Journey Timeline & Education Detail */}
        <CareerTimeline />

        {/* Audit & Assurance Expertise (6 Premium Cards) */}
        <Expertise />

        {/* CARO 2020 Interactive Explorer */}
        <CaroExplorer />

        {/* Technical Toolkit */}
        <TechnicalToolkit />

        {/* Verified Certifications */}
        <Certifications />

        {/* What I Bring (Capability Framework) */}
        <Strengths />

        {/* Where I Want to Create Value (Career Direction) */}
        <CareerFocus />

        {/* ICITSS, Languages, Intellectual Interests */}
        <Interests />

        {/* Let's Connect (Contact) */}
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Floating Recruiter Snapshot Access Pill */}
      <aside
        aria-label="Recruiter Quick Access"
        className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-40 max-w-[calc(100vw-28px)]"
      >
        <button
          type="button"
          onClick={() => setRecruiterModalOpen(true)}
          id="floating-recruiter-btn"
          className="flex items-center gap-2 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-full bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] shadow-xl hover:shadow-2xl hover:scale-105 border border-slate-700/60 dark:border-slate-300 font-sans text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
          title="Open Recruiter 5-second Snapshot"
        >
          <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 dark:text-amber-600 shrink-0" />
          <span>Recruiter Snapshot</span>
        </button>
      </aside>

      {/* Recruiter Quick Modal */}
      <RecruiterModal
        isOpen={recruiterModalOpen}
        onClose={() => setRecruiterModalOpen(false)}
      />
    </div>
  );
}
