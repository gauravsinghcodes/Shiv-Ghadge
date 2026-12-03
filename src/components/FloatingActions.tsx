import React, { useEffect, useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { LAB_INFO, buildWhatsAppEnquiryUrl } from '../data/labInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingActions: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop & Tablet Floating Buttons */}
      <div className="fixed right-5 bottom-20 z-40 hidden flex-col items-center gap-3 sm:bottom-6 sm:flex">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6EAF0] bg-white text-[#172B3A] shadow-md transition-all hover:border-[#F4512A] hover:text-[#F4512A] cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        )}

        <a
          href={LAB_INFO.phoneHref}
          aria-label={`Call ${LAB_INFO.brandName} (${LAB_INFO.phoneDisplay})`}
          title={`Call ${LAB_INFO.phoneDisplay}`}
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#172B3A] text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#F4512A]"
        >
          <Phone size={24} aria-hidden="true" />
        </a>

        <a
          href={buildWhatsAppEnquiryUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Shiv (Ghadge) Diagnosis Lab on WhatsApp"
          title="WhatsApp Enquiry"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#1EBE5D]"
        >
          <WhatsAppIcon size={28} />
        </a>
      </div>

      {/* Sticky Mobile Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#E6EAF0] bg-white/95 p-2.5 backdrop-blur-md sm:hidden">
        <a
          href={LAB_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#172B3A] bg-white py-2.5 text-xs font-bold text-[#172B3A]"
        >
          <Phone size={15} aria-hidden="true" />
          <span>Call Lab</span>
        </a>
        <a
          href={buildWhatsAppEnquiryUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1EBE5D]"
        >
          <WhatsAppIcon size={16} />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
};
