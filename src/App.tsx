import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })),
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })),
);
const ArticleDetailPage = lazy(() =>
  import('./pages/ArticleDetailPage').then((m) => ({ default: m.ArticleDetailPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })),
);
const DisclaimerPage = lazy(() =>
  import('./pages/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })),
);
const AccountingSoftwareErpPage = lazy(() =>
  import('./pages/AccountingSoftwareErpPage').then((m) => ({
    default: m.AccountingSoftwareErpPage,
  })),
);
const TallyPrimePage = lazy(() =>
  import('./pages/TallyPrimePage').then((m) => ({ default: m.TallyPrimePage })),
);
const ZohoBooksPage = lazy(() =>
  import('./pages/ZohoBooksPage').then((m) => ({ default: m.ZohoBooksPage })),
);
const OdooErpPage = lazy(() =>
  import('./pages/OdooErpPage').then((m) => ({ default: m.OdooErpPage })),
);
const AutomationIntegrationsPage = lazy(() =>
  import('./pages/AutomationIntegrationsPage').then((m) => ({
    default: m.AutomationIntegrationsPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-[#F7F9FC] px-4">
      <p className="text-sm font-medium text-slate-500">Loading page...</p>
    </div>
  );
}

export default function App() {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBasename = baseUrl === './' ? '/' : baseUrl;

  return (
    <BrowserRouter basename={normalizedBasename}>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route
              path="/solutions/accounting-software-erp"
              element={<AccountingSoftwareErpPage />}
            />
            <Route path="/solutions/tally-prime" element={<TallyPrimePage />} />
            <Route path="/solutions/zoho-books" element={<ZohoBooksPage />} />
            <Route path="/solutions/odoo-erp" element={<OdooErpPage />} />
            <Route
              path="/solutions/automation-integrations"
              element={<AutomationIntegrationsPage />}
            />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/:slug" element={<ArticleDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
