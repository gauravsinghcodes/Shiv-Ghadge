import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { LAB_INFO, buildWhatsAppEnquiryUrl } from '../data/labInfo';
import { DIAGNOSTIC_TESTS } from '../data/tests';
import { HEALTH_PACKAGES } from '../data/packages';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  preselectedEnquiry?: string;
}

const ENQUIRY_OPTIONS = [
  'General Test Enquiry',
  ...DIAGNOSTIC_TESTS.map((t) => t.name),
  ...HEALTH_PACKAGES.map((p) => p.name),
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedEnquiry = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [testEnquiry, setTestEnquiry] = useState('General Test Enquiry');
  const [message, setMessage] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [enableWhatsApp, setEnableWhatsApp] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
    whatsappFallbackUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedEnquiry) {
      if (ENQUIRY_OPTIONS.includes(preselectedEnquiry)) {
        setTestEnquiry(preselectedEnquiry);
      } else {
        setTestEnquiry('General Test Enquiry');
        setMessage(`Enquiry regarding: ${preselectedEnquiry}`);
      }
    }
  }, [preselectedEnquiry]);

  const validateForm = (): string | null => {
    if (!name.trim() || name.trim().length < 2) {
      return 'Please enter your full name.';
    }
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address or leave it blank.';
    }
    if (!agreedTerms) {
      return 'Please agree to the Privacy Policy and Terms to submit.';
    }
    return null;
  };

  const buildDetailedWhatsAppUrl = () => {
    const summary = [
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Enquiry: ${testEnquiry}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join(' | ');
    return buildWhatsAppEnquiryUrl(summary);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: 'error', text: validationError });
      return;
    }

    setSubmitting(true);
    const whatsappUrl = buildDetailedWhatsAppUrl();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim() || undefined,
          phone: phone.trim(),
          testEnquiry,
          message: message.trim() || `Enquiry for ${testEnquiry}`,
          enableWhatsApp,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data?.success) {
        setStatus({
          type: 'success',
          text: 'Your enquiry has been received. Our laboratory team will contact you shortly.',
          whatsappFallbackUrl: enableWhatsApp ? whatsappUrl : undefined,
        });
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      } else {
        setStatus({
          type: 'info',
          text:
            data?.message ||
            'Direct web submission is currently unavailable on this host. Please send your pre-filled enquiry directly on WhatsApp or call us.',
          whatsappFallbackUrl: whatsappUrl,
        });
      }
    } catch {
      setStatus({
        type: 'info',
        text: 'Could not reach the web mail server. Use the button below to send your pre-filled enquiry directly via WhatsApp, or call +91 92261 39378.',
        whatsappFallbackUrl: whatsappUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E6EAF0] bg-[#F7F9FC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
            Contact &amp; Location
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#172B3A] sm:text-4xl">
            We’re Here to Help
          </h2>
          <p className="mt-3 text-base text-[#526071]">
            Have a question about a test or need assistance? Contact our laboratory for more information.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Lab Contact Details + Embedded Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E6EAF0] bg-white p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#172B3A]">
                {LAB_INFO.brandName}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#526071]">
                {LAB_INFO.registeredName}
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F8] text-[#172B3A]">
                    <MapPin size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-[#172B3A]">Laboratory Address</p>
                    <p className="mt-0.5 text-[#526071]">
                      {LAB_INFO.addressLine1}
                      <br />
                      {LAB_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F8] text-[#172B3A]">
                    <Phone size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-[#172B3A]">Phone Number</p>
                    <a
                      href={LAB_INFO.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-[#F4512A] hover:underline"
                    >
                      {LAB_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F8] text-[#172B3A]">
                    <Clock size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-[#172B3A]">Operating Hours</p>
                    <p className="mt-0.5 text-[#526071]">{LAB_INFO.operatingHours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={LAB_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#172B3A] bg-white px-4 py-2.5 text-xs font-semibold text-[#172B3A] transition-colors hover:bg-[#EFF4F8]"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>Call Laboratory</span>
                </a>
                <a
                  href={buildWhatsAppEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#172B3A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#F4512A]"
                >
                  <WhatsAppIcon size={16} className="text-[#25D366]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Google Map Location (placed cleanly in Contact section, NOT in Footer) */}
            <div className="overflow-hidden rounded-3xl border border-[#E6EAF0] bg-white">
              <div className="flex items-center justify-between border-b border-[#E6EAF0] px-5 py-3">
                <span className="text-xs font-bold text-[#172B3A]">
                  Rahuri Factory Location Map
                </span>
                <a
                  href={LAB_INFO.googleMapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4512A] hover:underline"
                >
                  <span>Directions</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Shiv (Ghadge) Diagnosis Lab Google Map"
                src={LAB_INFO.googleMapsEmbedUrl}
                width="100%"
                height="230"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Structured "Get in Touch" Form (Modeled after reference screenshot, strictly Navy/Orange/White) */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#E6EAF0] bg-white shadow-xs">
              <div className="flex items-center gap-2.5 border-b border-[#E6EAF0] bg-[#EFF4F8] px-6 py-4">
                <Mail size={18} className="text-[#F4512A]" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#172B3A]">Get in Touch</h3>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#172B3A]"
                    >
                      Name <span className="text-[#F4512A]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#526071]/60 focus:border-[#F4512A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#172B3A]"
                    >
                      Email <span className="text-xs font-normal text-[#526071]">(Optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#526071]/60 focus:border-[#F4512A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#172B3A]"
                    >
                      Mobile No. <span className="text-[#F4512A]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#526071]/60 focus:border-[#F4512A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-enquiry"
                      className="block text-sm font-semibold text-[#172B3A]"
                    >
                      Test Enquiry <span className="text-[#F4512A]">*</span>
                    </label>
                    <select
                      id="contact-enquiry"
                      value={testEnquiry}
                      onChange={(e) => setTestEnquiry(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-white px-4 py-3 text-sm text-[#172B3A] focus:border-[#F4512A] focus:outline-none"
                    >
                      {ENQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#172B3A]"
                  >
                    Message <span className="text-xs font-normal text-[#526071]">(Optional - avoid sharing sensitive medical history)</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred visit timing or general question about preparation / pricing..."
                    className="mt-1.5 w-full rounded-xl border border-[#E6EAF0] bg-white px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#526071]/60 focus:border-[#F4512A] focus:outline-none"
                  />
                </div>

                <div className="space-y-2.5 text-xs text-[#526071]">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedTerms}
                      onChange={(e) => setAgreedTerms(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#E6EAF0] accent-[#F4512A]"
                    />
                    <span>
                      I agree to the{' '}
                      <a
                        href="/privacy-policy.html"
                        className="font-semibold text-[#F4512A] hover:underline"
                      >
                        Privacy Policy
                      </a>{' '}
                      and{' '}
                      <a
                        href="/refund-policy.html"
                        className="font-semibold text-[#F4512A] hover:underline"
                      >
                        Refund Policy
                      </a>
                      .
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enableWhatsApp}
                      onChange={(e) => setEnableWhatsApp(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#E6EAF0] accent-[#F4512A]"
                    />
                    <span>Enable WhatsApp communications for test updates</span>
                  </label>
                </div>

                {status && (
                  <div
                    role="status"
                    className={`rounded-2xl border p-4 text-sm ${status.type === 'error'
                      ? 'border-[#F4512A]/40 bg-[#FFF3EE] text-[#172B3A]'
                      : 'border-[#172B3A]/20 bg-[#EFF4F8] text-[#172B3A]'
                      }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {status.type === 'error' ? (
                        <AlertCircle
                          size={18}
                          className="mt-0.5 shrink-0 text-[#F4512A]"
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-[#F4512A]"
                          aria-hidden="true"
                        />
                      )}
                      <div className="space-y-2">
                        <p className="font-medium">{status.text}</p>
                        {status.whatsappFallbackUrl && (
                          <a
                            href={status.whatsappFallbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F4512A]"
                          >
                            <WhatsAppIcon size={15} className="text-[#25D366]" />
                            <span>Send via WhatsApp Now</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-center pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F4512A] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC3E18] disabled:opacity-60 cursor-pointer"
                  >
                    <Send size={16} aria-hidden="true" />
                    <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
