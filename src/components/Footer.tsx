import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { LAB_INFO, buildWhatsAppEnquiryUrl } from '../data/labInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#tests', label: 'Our Tests' },
  { href: '#packages', label: 'Health Packages' },
  { href: '#for-men', label: 'For Men' },
  { href: '#for-women', label: 'For Women' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQs' },
];

const IMPORTANT_CATEGORIES = [
  'Complete Blood Count & Fever',
  'Diabetes Blood & Urine Panel',
  'Thyroid Profile (T3, T4, TSH)',
  'Liver Function Panel (LFT)',
  'Kidney Function Panel (KFT)',
  'Heart Check & Lipid Profile',
  'Urine Routine & Culture',
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#172B3A] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-block rounded-2xl bg-white p-2.5"
              aria-label={LAB_INFO.brandName}
            >
              <img
                src="/logo.jpeg"
                alt="Shiv (Ghadge) Diagnosis Lab logo"
                className="h-10 max-w-full w-auto object-contain sm:h-11"
              />
            </a>

            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {LAB_INFO.registeredName} — serving Rahuri Factory, Ahilyanagar since{' '}
              {LAB_INFO.establishedYear} with reliable blood and urine diagnostic testing, careful sample handling, and prompt digital reports.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#25D366] hover:bg-white/15"
              >
                <WhatsAppIcon size={15} className="text-[#25D366]" />
                <span>WhatsApp Lab</span>
              </a>

              <a
                href={LAB_INFO.googleMapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F4512A] hover:text-[#F4512A]"
              >
                <span>Google Maps</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links & Key Panels side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-6 md:col-span-2 lg:col-span-5 lg:grid-cols-5">
            <div className="col-span-1 lg:col-span-2">
              <h3 className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm">
                Quick Links
              </h3>
              <ul className="mt-3.5 space-y-2 text-xs text-white/80 sm:mt-4 sm:space-y-2.5 sm:text-sm">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#F4512A]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 lg:col-span-3">
              <h3 className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm">
                Key Panels
              </h3>
              <ul className="mt-3.5 space-y-2 text-xs text-white/80 sm:mt-4 sm:space-y-2.5 sm:text-sm">
                {IMPORTANT_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <a href="#tests" className="transition-colors hover:text-[#F4512A]">
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info (Compact text only — form & map live in Contact Section) */}
          <div className="md:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm">
              Laboratory Info
            </h3>
            <ul className="mt-3.5 space-y-3 text-xs text-white/85 sm:mt-4 sm:space-y-3.5 sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-[#F4512A]"
                  aria-hidden="true"
                />
                <span>
                  {LAB_INFO.addressLine1}, {LAB_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-[#F4512A]" aria-hidden="true" />
                <a href={LAB_INFO.phoneHref} className="hover:text-[#F4512A]">
                  {LAB_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="shrink-0 text-[#F4512A]" aria-hidden="true" />
                <span>{LAB_INFO.operatingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Scope Statement & Legal Bottom Bar */}
        <div className="mt-10 border-t border-white/15 pt-7 sm:mt-12 sm:pt-8">
          <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center text-xs leading-relaxed text-white/85">
            {LAB_INFO.scopeStatement}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/70 sm:flex-row sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} {LAB_INFO.registeredName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <a
                href="/privacy-policy.html"
                className="transition-colors hover:text-[#F4512A]"
              >
                Privacy Policy
              </a>
              <a
                href="/refund-policy.html"
                className="transition-colors hover:text-[#F4512A]"
              >
                Refund Policy
              </a>
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4 text-center text-xs text-white/65">
            Designed and maintained by{' '}
            <a
              href="https://www.thinkbuild.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/90 underline decoration-[#F4512A]/60 underline-offset-4 transition-colors hover:text-[#F4512A]"
            >
              ThinkBuild
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
