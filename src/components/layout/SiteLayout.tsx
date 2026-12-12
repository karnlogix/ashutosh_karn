import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { WhatsAppFloat } from '../common/WhatsAppFloat';

export function SiteLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-hidden bg-[#F7F9FC] text-[#101C35]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#101C35] focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <SiteNavbar />

      <main id="main-content" className="flex-1 w-full max-w-full overflow-x-hidden">
        <Outlet />
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
