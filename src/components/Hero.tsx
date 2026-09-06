import React from 'react';
import { Download, ArrowRight, ArrowUpRight, ShieldCheck, Award, CheckCircle2, FileSpreadsheet } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AuditVisual } from './AuditVisual';

interface HeroProps {
  onOpenRecruiter: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRecruiter }) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: 'easeOut' },
    },
  };

  return (
    <section id="hero" className="pt-28 sm:pt-32 pb-16 sm:pb-20 relative overflow-hidden w-full max-w-full">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-100/30 dark:from-blue-950/20 via-transparent to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Content */}
          <motion.div
            className="lg:col-span-6 space-y-6 min-w-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow badge */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xs bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-bold tracking-wider uppercase shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400 dark:text-blue-600" />
                CA Candidate • Audit & Assurance
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Articleship Ready • May 2026 Cleared
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight leading-[1.15]">
                Building a Career in{' '}
                <span className="text-blue-900 dark:text-blue-400 underline decoration-blue-500/40 decoration-2 underline-offset-8">
                  Audit, Assurance
                </span>{' '}
                &amp; Finance.
              </h1>
            </motion.div>

            {/* Supporting line */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-sans max-w-xl"
            >
              CA candidate with a strong foundation in statutory audit, financial reporting, accounting, risk-based audit
              methodologies, and finance technology.
            </motion.p>

            {/* Key Micro Accreditations */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 pb-1 border-y border-slate-200 dark:border-slate-800 text-xs font-mono"
            >
              <div>
                <span className="text-slate-600 dark:text-slate-300 text-[11px] block">CA Intermediate</span>
                <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-500" /> 323 Marks (May &apos;26)
                </span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-300 text-[11px] block">Exemptions</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">Adv Acc &amp; Costing</span>
              </div>
              <div className="xs:col-span-2 sm:col-span-1">
                <span className="text-slate-600 dark:text-slate-300 text-[11px] block">Graduation</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">B.Com, Delhi Univ</span>
              </div>
            </motion.div>

            {/* Primary & Secondary Call to Actions */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#about"
                id="hero-explore-profile-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#0B1426] dark:bg-slate-100 text-white dark:text-[#0B1426] hover:bg-[#152340] dark:hover:bg-white font-semibold text-sm transition-all shadow-xs group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>Explore My Profile</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={PERSONAL_INFO.cvDownloadPath}
                download="Ashutosh_Kumar_CV.pdf"
                id="hero-download-cv-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-white dark:bg-[#131D33] text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-[#18243E] font-semibold text-sm transition-all shadow-2xs cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label="Download Official Curriculum Vitae for Ashutosh Kumar"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Download CV</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium transition-colors"
                aria-label="Open Ashutosh Kumar's LinkedIn profile in a new tab"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Recruiter Quick Link */}
            <motion.div variants={itemVariants} className="pt-1">
              <button
                type="button"
                onClick={onOpenRecruiter}
                id="hero-recruiter-modal-trigger"
                className="text-xs text-blue-700 dark:text-blue-400 font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                Short on time? View 15-second recruiter snapshot →
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Dynamic Audit Visual */}
          <motion.div
            className="lg:col-span-6 w-full min-w-0"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AuditVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
