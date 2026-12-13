import React from 'react';
import { ErpPlatformId } from '../../data/erpSolutionsData';

interface SoftwareBrandMarkProps {
  platform: ErpPlatformId;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Clean, respectful brand identity marks using each software's authentic color palette.
 * Displayed solely for factual identification of supported software; trademarks belong to respective owners.
 */
export function SoftwareBrandMark({ platform, size = 'md' }: SoftwareBrandMarkProps) {
  const heightClass = size === 'sm' ? 'h-6' : size === 'lg' ? 'h-9' : 'h-7';

  if (platform === 'tally-prime') {
    return (
      <div className="inline-flex items-center gap-2.5 select-none" aria-label="Tally Prime">
        <svg
          viewBox="0 0 36 36"
          className={`${heightClass} w-auto shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <rect width="36" height="36" rx="6" fill="#1B4D9B" />
          <path d="M9 11H27V15.2H20.3V26H15.7V15.2H9V11Z" fill="#FFFFFF" />
          <rect x="21.5" y="21.5" width="5.5" height="4.5" rx="1" fill="#F5A623" />
        </svg>
        <div className="flex items-baseline gap-0.5 leading-none">
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#1B4D9B]">
            Tally
          </span>
          <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-[#101C35]">
            Prime
          </span>
        </div>
      </div>
    );
  }

  if (platform === 'zoho-books') {
    return (
      <div className="inline-flex items-center gap-2.5 select-none" aria-label="Zoho Books">
        <svg
          viewBox="0 0 40 36"
          className={`${heightClass} w-auto shrink-0`}
          fill="none"
          aria-hidden="true"
        >
          <rect x="1" y="6" width="17" height="11" rx="2.5" fill="#E42527" />
          <rect x="21" y="6" width="17" height="11" rx="2.5" fill="#089949" />
          <rect x="1" y="20" width="17" height="11" rx="2.5" fill="#226DB4" />
          <rect x="21" y="20" width="17" height="11" rx="2.5" fill="#F9B21D" />
        </svg>
        <div className="flex items-baseline gap-1 leading-none">
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#101C35]">
            Zoho
          </span>
          <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-[#226DB4]">
            Books
          </span>
        </div>
      </div>
    );
  }

  // Odoo ERP
  return (
    <div className="inline-flex items-center gap-2.5 select-none" aria-label="Odoo ERP">
      <svg
        viewBox="0 0 36 36"
        className={`${heightClass} w-auto shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="6" fill="#714B67" />
        <circle cx="13.5" cy="18" r="5.5" stroke="#FFFFFF" strokeWidth="2.8" />
        <circle cx="22.8" cy="18" r="5.5" stroke="#D8C3D2" strokeWidth="2.8" />
      </svg>
      <div className="flex items-baseline gap-1 leading-none">
        <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#714B67]">
          odoo
        </span>
        <span className="font-display font-semibold text-sm sm:text-base tracking-tight text-slate-600">
          ERP
        </span>
      </div>
    </div>
  );
}
