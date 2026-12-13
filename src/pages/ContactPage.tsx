import React, { useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Mail,
  Linkedin,
  MessageCircle,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Send,
} from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  SITE_CONFIG,
  getMailtoUrl,
  getWhatsAppUrl,
  isWhatsAppConfigured,
} from '../config/siteConfig';

const BUSINESS_TYPES = [
  'Individual / Salaried Professional',
  'Freelancer / Independent Consultant',
  'Sole Proprietorship',
  'Partnership Firm',
  'Limited Liability Partnership (LLP)',
  'Private Limited Company / Startup',
  'Other',
];

const SERVICE_OPTIONS = [
  'Accounting',
  'Bookkeeping',
  'GST',
  'Income Tax',
  'TDS',
  'Business Compliance',
  'Audit Support',
  'Financial Reporting',
  'Tally Prime Solutions',
  'Zoho Books Solutions',
  'Odoo ERP Solutions',
  'Accounting Automation & Integration',
  'Software Selection Consultation',
  'Other',
];

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  businessType: string;
  serviceRequired: string;
  message: string;
  privacyConsent: boolean;
  /** Honeypot field — must stay empty for legitimate human submissions */
  websiteTrap: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent_backend' }
  | { status: 'ready_direct'; summaryText: string; mailtoHref: string; whatsappHref: string }
  | { status: 'error'; errorMessage: string };

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/[^\d]/g, '');
  if (!values.phone.trim() || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit mobile or phone number.';
  }

  if (!values.businessType) {
    errors.businessType = 'Please select your business or client type.';
  }

  if (!values.serviceRequired) {
    errors.serviceRequired = 'Please select the primary service required.';
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please share a brief description of your requirement (at least 15 characters).';
  }

  if (!values.privacyConsent) {
    errors.privacyConsent = 'Please confirm privacy consent before proceeding.';
  }

  return errors;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';
  const initialService = SERVICE_OPTIONS.includes(initialServiceParam)
    ? initialServiceParam
    : '';

  const formLoadedAtRef = useRef<number>(Date.now());

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    businessType: '',
    serviceRequired: initialService,
    message: '',
    privacyConsent: false,
    websiteTrap: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const whatsappConfigured = isWhatsAppConfigured();
  const hasBackendEndpoint = Boolean(SITE_CONFIG.contactFormEndpoint.trim());

  const handleFieldChange = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const buildInquiryText = (data: FormValues) =>
    [
      `Consultation Inquiry — ${SITE_CONFIG.brandName}`,
      `Full Name: ${data.fullName.trim()}`,
      `Email: ${data.email.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Business Type: ${data.businessType}`,
      `Service Required: ${data.serviceRequired}`,
      ``,
      `Requirement Details:`,
      data.message.trim(),
    ].join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam protection: honeypot & instant bot submission check
    if (values.websiteTrap.trim() !== '') {
      setSubmission({
        status: 'error',
        errorMessage: 'Automated submission detected. Please contact us directly by email.',
      });
      return;
    }

    if (Date.now() - formLoadedAtRef.current < 1500) {
      setSubmission({
        status: 'error',
        errorMessage: 'Please review your details briefly before submitting.',
      });
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmission({ status: 'idle' });
      return;
    }

    const summaryText = buildInquiryText(values);
    const subject = `[AshutoshKarn.in] ${values.serviceRequired} Inquiry — ${values.fullName.trim()}`;
    const mailtoHref = getMailtoUrl(subject, summaryText);
    const whatsappHref = getWhatsAppUrl(summaryText);

    // Real backend submission ONLY when an endpoint is genuinely configured
    if (hasBackendEndpoint) {
      setSubmission({ status: 'submitting' });
      try {
        const response = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            fullName: values.fullName.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            businessType: values.businessType,
            serviceRequired: values.serviceRequired,
            message: values.message.trim(),
            source: SITE_CONFIG.domain,
          }),
        });

        if (!response.ok) {
          throw new Error(`Submission endpoint returned status ${response.status}.`);
        }

        setSubmission({ status: 'sent_backend' });
        setValues({
          fullName: '',
          email: '',
          phone: '',
          businessType: '',
          serviceRequired: '',
          message: '',
          privacyConsent: false,
          websiteTrap: '',
        });
      } catch {
        setSubmission({
          status: 'error',
          errorMessage:
            'We could not reach the form submission endpoint right now. Please send your inquiry directly via email below.',
        });
      }
      return;
    }

    // Honest static-site mode: Do NOT pretend an email was sent server-side
    setSubmission({
      status: 'ready_direct',
      summaryText,
      mailtoHref,
      whatsappHref,
    });
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Ashutosh Karn | Request Accounting & Tax Consultation"
        description="Discuss your accounting, bookkeeping, GST, income tax return, TDS, or business compliance requirements in India. Clear scope and timely response."
        path="/contact"
      />

      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              CONSULTATION &amp; INQUIRIES
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
              Discuss Your Accounting &amp; Compliance Requirements
            </h1>
            <p className="text-base text-slate-600 mt-3.5 leading-relaxed">
              Share your business type and required services below. We review every inquiry
              personally and respond with clear next steps and scope questions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Consultation Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#101C35] mb-1">
                Requirement Inquiry Form
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                All fields marked with <span className="text-red-600">*</span> are required.
              </p>

              {/* Backend Confirmed Success State */}
              {submission.status === 'sent_backend' && (
                <div
                  role="status"
                  className="mb-6 bg-emerald-50 border border-emerald-200 rounded-md p-5 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-emerald-900">
                      Your inquiry has been submitted.
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-800 mt-1 leading-relaxed">
                      Thank you for reaching out. We will review your requirement and respond
                      within one business day.
                    </p>
                  </div>
                </div>
              )}

              {/* Honest Direct-Dispatch Panel (when static site has no backend endpoint configured) */}
              {submission.status === 'ready_direct' && (
                <div
                  role="status"
                  className="mb-6 bg-[#EEF4FF] border border-blue-200 rounded-md p-5 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#2457D6] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#101C35]">
                        Inquiry Validated — Complete Delivery Below
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                        Because this static website does not currently have an automated server
                        form endpoint connected, your message has <strong>not</strong> been
                        transmitted automatically. Please click below to send your pre-filled
                        inquiry directly via Email{whatsappConfigured ? ' or WhatsApp' : ''}.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submission.mailtoHref}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email ({SITE_CONFIG.contact.email})</span>
                    </a>

                    {whatsappConfigured && (
                      <a
                        href={submission.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#101C35] hover:bg-[#1B2A4A] rounded-md transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCopySummary(submission.summaryText)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#101C35] bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied Details</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Formatted Summary</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Error State */}
              {submission.status === 'error' && (
                <div
                  role="alert"
                  className="mb-6 bg-red-50 border border-red-200 rounded-md p-4 flex items-start gap-3"
                >
                  <AlertCircle
                    className="w-5 h-5 text-red-700 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-red-800">
                    <p className="font-semibold">Unable to complete submission</p>
                    <p className="mt-0.5">{submission.errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden Honeypot Anti-Spam Input */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="websiteTrap">Leave this field empty</label>
                  <input
                    id="websiteTrap"
                    name="websiteTrap"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.websiteTrap}
                    onChange={(e) => handleFieldChange('websiteTrap', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#101C35] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="e.g., Rohan Mehta"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-md border bg-white text-[#101C35] placeholder:text-slate-400 ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#101C35] mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@company.in"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-md border bg-white text-[#101C35] placeholder:text-slate-400 ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#101C35] mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-md border bg-white text-[#101C35] placeholder:text-slate-400 ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="businessType"
                      className="block text-xs font-semibold text-[#101C35] mb-1.5"
                    >
                      Business / Client Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="businessType"
                      name="businessType"
                      required
                      value={values.businessType}
                      onChange={(e) => handleFieldChange('businessType', e.target.value)}
                      aria-invalid={Boolean(errors.businessType)}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-md border bg-white text-[#101C35] ${
                        errors.businessType ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select client category</option>
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.businessType && (
                      <p className="text-xs text-red-600 mt-1">{errors.businessType}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-xs font-semibold text-[#101C35] mb-1.5"
                  >
                    Service Required <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    required
                    value={values.serviceRequired}
                    onChange={(e) => handleFieldChange('serviceRequired', e.target.value)}
                    aria-invalid={Boolean(errors.serviceRequired)}
                    className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-md border bg-white text-[#101C35] ${
                      errors.serviceRequired ? 'border-red-500' : 'border-slate-300'
                    }`}
                  >
                    <option value="">Select service</option>
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.serviceRequired && (
                    <p className="text-xs text-red-600 mt-1">{errors.serviceRequired}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#101C35] mb-1.5"
                  >
                    Message / Requirement Details <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Briefly mention your approximate monthly volume, pending deadlines, or questions (please do not share passwords or sensitive PAN/bank credentials here)."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#101C35] placeholder:text-slate-400 ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                {/* Explicit Privacy Consent */}
                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={values.privacyConsent}
                      onChange={(e) => handleFieldChange('privacyConsent', e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-[#2457D6]"
                    />
                    <span className="text-xs leading-relaxed text-slate-600">
                      I consent to {SITE_CONFIG.brandName} using the contact details provided above
                      solely to respond to my consultation request in accordance with the{' '}
                      <Link
                        to="/privacy-policy"
                        className="text-[#2457D6] underline hover:text-[#1B46B2]"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <p className="text-xs text-red-600 mt-1">{errors.privacyConsent}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] disabled:opacity-60 rounded-md transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submission.status === 'submitting'
                      ? 'Submitting Inquiry...'
                      : hasBackendEndpoint
                        ? 'Submit Consultation Request'
                        : 'Validate & Prepare Inquiry'}
                  </span>
                </button>
              </form>
            </div>

            {/* Right Column: Direct Channels & Process Expectations */}
            <aside id="direct-channels" className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#101C35]">
                  Direct Communication Channels
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#2457D6] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Email</p>
                      <a
                        href={getMailtoUrl('Consultation Inquiry — AshutoshKarn.in')}
                        className="font-semibold text-[#101C35] hover:text-[#2457D6] break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="w-4 h-4 text-emerald-700 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">WhatsApp</p>
                      {whatsappConfigured ? (
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#101C35] hover:text-[#2457D6]"
                        >
                          Start WhatsApp Conversation &rarr;
                        </a>
                      ) : (
                        <p className="text-xs text-slate-600 leading-relaxed">
                          WhatsApp direct link activates as soon as the business number is
                          configured. Please reach out via Email or the inquiry form above.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Linkedin className="w-4 h-4 text-[#2457D6] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">LinkedIn</p>
                      <a
                        href={SITE_CONFIG.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#101C35] hover:text-[#2457D6]"
                      >
                        {SITE_CONFIG.contact.linkedinLabel}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                    <Clock className="w-4 h-4 text-slate-500 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Typical Response Time</p>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {SITE_CONFIG.contact.responseWindow}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#101C35]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#101C35]">
                    Confidentiality &amp; Security Note
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  Please do not include portal passwords, OTPs, PAN numbers, or bank account
                  credentials inside an initial contact inquiry. Documents are collected securely
                  only after scope and engagement terms are mutually confirmed.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
