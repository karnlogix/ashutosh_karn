import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Ashutosh Karn"
        description="The requested page could not be found on AshutoshKarn.in."
        path="/404"
      />
      <section className="py-24 bg-[#F7F9FC]">
        <div className="max-w-[680px] mx-auto px-4 sm:px-6 text-center">
          <p className="font-mono text-sm font-semibold text-[#2457D6] mb-2">404</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101C35]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            The page you are looking for may have been moved or does not exist. Explore our core
            services or return to the homepage.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-[#101C35] bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
