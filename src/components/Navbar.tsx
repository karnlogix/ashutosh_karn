import React, { useState, useEffect } from 'react';
import { Download, Sun, Moon, Briefcase, Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenRecruiter: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode, onOpenRecruiter }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = winHeight > 0 ? (scrollY / winHeight) * 100 : 0;
      setScrollProgress(progress);

      const sections = ['hero', 'about', 'dashboard', 'journey', 'expertise', 'caro', 'toolkit', 'certifications', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Audit Intelligence', href: '#dashboard' },
    { label: 'Journey', href: '#journey' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'CARO 2020', href: '#caro' },
    { label: 'Toolkit', href: '#toolkit' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FBFBFA]/95 dark:bg-[#0B101D]/95 backdrop-blur-md shadow-xs py-3 border-b border-slate-200/80 dark:border-slate-800/80'
          : 'bg-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <a
          href="#hero"
          id="navbar-brand-link"
          className="flex items-center gap-2.5 group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          aria-label="Ashutosh Kumar Homepage"
        >
          <div className="w-8 h-8 rounded-sm bg-[#0B1426] dark:bg-[#1E293B] border border-[#1E3A8A]/40 dark:border-blue-500/40 flex items-center justify-center text-white font-serif font-bold text-sm tracking-wider shadow-xs group-hover:border-blue-500 transition-colors">
            AK
          </div>
          <div className="flex flex-col">
            <span className="font-serif tracking-wider font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-tight">
              ASHUTOSH KUMAR
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-700 dark:text-slate-300 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              CA Candidate • Audit & Assurance
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`text-xs font-semibold tracking-wide transition-colors py-1 relative ${
                  isActive
                    ? 'text-blue-900 dark:text-blue-400 font-bold'
                    : 'text-slate-800 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-blue-700 dark:bg-blue-400 rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA / Controls */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Recruiter Snapshot Button */}
          <button
            onClick={onOpenRecruiter}
            id="nav-recruiter-snapshot-btn"
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-sm bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors shadow-2xs cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600"
            title="Open 5-Second Recruiter Summary"
          >
            <Briefcase className="w-3.5 h-3.5 text-blue-800 dark:text-blue-400" />
            <span>Recruiter Snapshot</span>
          </button>

          {/* Download CV */}
          <a
            href={PERSONAL_INFO.cvDownloadPath}
            download="Ashutosh_Kumar_CV.pdf"
            id="nav-download-cv-btn"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-sm bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] hover:bg-[#152340] dark:hover:bg-white transition-colors shadow-2xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600"
            aria-label="Download Ashutosh Kumar's CV in PDF format"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV</span>
          </a>

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            id="theme-toggle-btn"
            className="p-1.5 rounded-sm text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-300 dark:hover:border-slate-700"
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            id="mobile-theme-toggle"
            className="p-1.5 rounded-sm text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="p-2 rounded-sm text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div className="w-full h-0.5 bg-transparent overflow-hidden">
        <div
          className="h-full bg-blue-600 dark:bg-blue-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FBFBFA] dark:bg-[#0B101D] border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRecruiter();
              }}
              id="mobile-recruiter-btn"
              className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-sm bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Recruiter View</span>
            </button>
            <a
              href={PERSONAL_INFO.cvDownloadPath}
              download="Ashutosh_Kumar_CV.pdf"
              id="mobile-download-btn"
              className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-sm bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="flex flex-col space-y-2 pt-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 py-1.5 px-2 rounded-sm hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
            <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> ICAI Reg. CA Candidate
            </span>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 font-semibold inline-flex items-center gap-0.5"
            >
              LinkedIn <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
