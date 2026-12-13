import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, MessageCircle, MapPin } from 'lucide-react';
import {
  SITE_CONFIG,
  getMailtoUrl,
  getWhatsAppUrl,
  isWhatsAppConfigured,
} from '../../config/siteConfig';
import { SERVICES } from '../../data/servicesData';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const whatsappConfigured = isWhatsAppConfigured();

  return (
    <footer className="bg-[#101C35] text-slate-300 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-lg font-extrabold tracking-[0.06em] text-white"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-xs font-semibold text-blue-300">
              Accounting, Taxation, Compliance &amp; Business Automation &mdash; All Under One
              Roof.
            </p>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Dedicated accounting, bookkeeping, GST compliance, income tax return assistance,
              TDS support, financial reporting, and Tally Prime, Zoho Books &amp; Odoo ERP
              solutions for Indian businesses.
            </p>
            <p className="text-xs leading-relaxed text-slate-400 pt-1">
              Independent accounting &amp; technology consultancy. Not a Chartered Accountant or
              official partner/reseller of Tally, Zoho, or Odoo. Reserved statutory audits are not
              independently offered.
            </p>
          </div>

          {/* Column 2: Quick Links & Software */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/accounting-software-erp"
                  className="hover:text-white transition-colors"
                >
                  Software &amp; ERP
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">
                  Resources &amp; Guides
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & ERP Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Services &amp; ERP</h3>
            <ul className="space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1 border-t border-slate-800">
                <Link
                  to="/solutions/tally-prime"
                  className="hover:text-white transition-colors"
                >
                  Tally Prime Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/zoho-books"
                  className="hover:text-white transition-colors"
                >
                  Zoho Books Solutions
                </Link>
              </li>
              <li>
                <Link to="/solutions/odoo-erp" className="hover:text-white transition-colors">
                  Odoo ERP Solutions
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions/automation-integrations"
                  className="hover:text-white transition-colors"
                >
                  Automation &amp; Integrations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={getMailtoUrl('Consultation Inquiry — AshutoshKarn.in')}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-slate-400 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                {whatsappConfigured ? (
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Consultation
                  </a>
                ) : (
                  <Link to="/contact" className="hover:text-white transition-colors">
                    WhatsApp (Pending Number Setup — Use Form)
                  </Link>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Linkedin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.linkedinLabel}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-slate-400 text-xs leading-relaxed">
                  {SITE_CONFIG.contact.serviceRegion}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
