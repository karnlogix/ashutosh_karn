import React, { useState, useEffect } from 'react';
import { Download, Sun, Moon, Briefcase, Menu, X, ArrowUpRight, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenRecruiter: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode, onOpenRecruiter }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = winHeight > 0 ? (scrollY / winHeight) * 100 : 0;
      setScrollProgress(progress);

      const sections = [
        'hero',
        'about',
        'dashboard',
        'journey',
        'expertise',
        'caro',
        'toolkit',
        'certifications',
        'strengths',
        'career-focus',
        'additional-info',
        'contact',
      ];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navSections = [
    { label: 'Executive Snapshot', href: '#executive-snapshot', num: '00' },
    { label: 'About & Profile', href: '#about', num: '01' },
    { label: 'Audit Intelligence Lab', href: '#dashboard', num: '02' },
    { label: 'CA Journey & Academics', href: '#journey', num: '03' },
    { label: 'Audit & Assurance Expertise', href: '#expertise', num: '04' },
    { label: 'CARO 2020 Explorer', href: '#caro', num: '05' },
    { label: 'Technical Toolkit', href: '#toolkit', num: '06' },
    { label: 'Verified Certifications', href: '#certifications', num: '07' },
    { label: 'Core Strengths', href: '#strengths', num: '08' },
    { label: 'Career Value Creation', href: '#career-focus', num: '09' },
    { label: 'Let’s Connect', href: '#contact', num: '10' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 w-full max-w-full ${
          isScrolled
            ? 'bg-[#FBFBFA]/95 dark:bg-[#0B101D]/95 backdrop-blur-md shadow-xs py-2.5 sm:py-3 border-b border-slate-200/80 dark:border-slate-800/80'
            : 'bg-[#FBFBFA]/80 dark:bg-[#0B101D]/80 backdrop-blur-xs py-3 sm:py-4 border-b border-slate-200/40 dark:border-slate-800/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 min-w-0">
          {/* Brand Logo & Title */}
          <a
            href="#hero"
            id="navbar-brand-link"
            className="flex items-center gap-2 sm:gap-2.5 group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm shrink min-w-0"
            aria-label="Ashutosh Kumar Homepage"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-[#0B1426] dark:bg-[#1E293B] border border-[#1E3A8A]/40 dark:border-blue-500/40 flex items-center justify-center text-white font-serif font-bold text-xs sm:text-sm tracking-wider shadow-xs group-hover:border-blue-500 transition-colors shrink-0">
              AK
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif tracking-wider font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-base leading-tight truncate">
                ASHUTOSH KUMAR
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-slate-600 dark:text-slate-300 font-semibold items-center gap-1 hidden xs:flex">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 inline-block animate-pulse"></span>
                <span className="truncate">CA Candidate • Audit & Assurance</span>
              </span>
            </div>
          </a>

          {/* Unified Right Actions (Present across desktop, tablet, and mobile) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Recruiter Snapshot Button */}
            <button
              onClick={onOpenRecruiter}
              id="nav-recruiter-snapshot-btn"
              type="button"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-sm bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors shadow-2xs cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap"
              title="Open 5-Second Recruiter Summary"
            >
              <Briefcase className="w-3.5 h-3.5 text-blue-800 dark:text-blue-400 shrink-0" />
              <span className="hidden sm:inline">Recruiter Snapshot</span>
              <span className="sm:hidden">Snapshot</span>
            </button>

            {/* Download CV */}
            <a
              href={PERSONAL_INFO.cvDownloadPath}
              download="Ashutosh_Kumar_CV.pdf"
              id="nav-download-cv-btn"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold rounded-sm bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] hover:bg-[#152340] dark:hover:bg-white transition-colors shadow-2xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap"
              aria-label="Download Ashutosh Kumar's CV in PDF format"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </a>

            {/* Dark / Light Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              id="theme-toggle-btn"
              className="p-1.5 rounded-sm text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer border border-slate-200/60 dark:border-slate-700/60 shrink-0"
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Three-line Menu Button: Default in ALL views */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              id="main-menu-toggle-btn"
              className="p-1.5 sm:p-2 rounded-sm text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors border border-slate-300 dark:border-slate-700 flex items-center gap-1.5 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600 shrink-0"
              aria-label={menuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={menuOpen}
              title="Navigation Menu"
            >
              {menuOpen ? (
                <X className="w-5 h-5 text-slate-800 dark:text-slate-100" />
              ) : (
                <Menu className="w-5 h-5 text-slate-800 dark:text-slate-100" />
              )}
              <span className="text-xs font-mono font-semibold hidden md:inline">Menu</span>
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
      </header>

      {/* Slide-out Navigation Drawer (Applies across all views) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            className="relative w-full max-w-sm sm:max-w-md bg-[#FBFBFA] dark:bg-[#0E1628] h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between overflow-y-auto p-5 sm:p-6 z-10 animate-in slide-in-from-right duration-250"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-sm bg-[#0B1426] dark:bg-[#1E293B] text-white flex items-center justify-center font-serif font-bold text-xs">
                    AK
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-blue-700 dark:text-blue-400 font-bold block">
                      Index // Navigation
                    </span>
                    <span className="font-serif text-sm font-bold text-slate-900 dark:text-slate-100">
                      Ashutosh Kumar
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  id="drawer-close-btn"
                  className="p-1.5 rounded-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Action Buttons in Drawer */}
              <div className="grid grid-cols-2 gap-2 my-4">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenRecruiter();
                  }}
                  id="drawer-recruiter-btn"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-sm bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Recruiter Brief</span>
                </button>
                <a
                  href={PERSONAL_INFO.cvDownloadPath}
                  download="Ashutosh_Kumar_CV.pdf"
                  id="drawer-download-btn"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-sm bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] hover:bg-[#152340] dark:hover:bg-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </a>
              </div>

              {/* Section Links List */}
              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 uppercase font-bold tracking-wider block mb-2 px-2">
                  Portfolio Sections:
                </span>
                {navSections.map((sec) => {
                  const targetId = sec.href.replace('#', '');
                  const isCurrent = activeSection === targetId;

                  return (
                    <a
                      key={sec.label}
                      href={sec.href}
                      onClick={() => setMenuOpen(false)}
                      id={`drawer-link-${targetId}`}
                      className={`group flex items-center justify-between px-3 py-2.5 rounded-sm transition-all text-xs sm:text-sm font-medium ${
                        isCurrent
                          ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-300 font-bold border-l-2 border-blue-600 dark:border-blue-400'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[10px] text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {sec.num}
                        </span>
                        <span>{sec.label}</span>
                      </div>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform ${
                          isCurrent
                            ? 'text-blue-600 dark:text-blue-400 translate-x-0.5'
                            : 'text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-600'
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer Credentials & Links */}
            <div className="pt-4 mt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>ICAI Reg. CA Candidate • Articleship Ready</span>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold pt-1">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  LinkedIn Profile <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
