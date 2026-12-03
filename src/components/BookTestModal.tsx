import React, { useEffect } from 'react';
import { CalendarCheck, Clock, MapPin, Phone, X } from 'lucide-react';
import { LAB_INFO, buildWhatsAppEnquiryUrl } from '../data/labInfo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookTestModalProps {
  isOpen: boolean;
  subject: string;
  onClose: () => void;
  onJumpToContactForm: (subject: string) => void;
}

export const BookTestModal: React.FC<BookTestModalProps> = ({
  isOpen,
  subject,
  onClose,
  onJumpToContactForm,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B3A]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E6EAF0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6EAF0] bg-[#EFF4F8] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <CalendarCheck size={20} className="text-[#F4512A]" aria-hidden="true" />
            <h2 id="book-modal-title" className="text-lg font-bold text-[#172B3A]">
              Book or Enquire a Test
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#526071] hover:bg-white hover:text-[#F4512A] cursor-pointer"
            aria-label="Close booking dialog"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {subject && (
            <div className="rounded-xl border border-[#F4512A]/25 bg-[#FFF3EE] px-4 py-3">
              <p className="text-[11px] font-bold tracking-wider text-[#F4512A] uppercase">
                Selected Enquiry
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#172B3A]">{subject}</p>
            </div>
          )}

          <p className="text-sm leading-relaxed text-[#526071]">
            Confirm pricing, fasting instructions, and sample collection timing directly with our  laboratory team.
          </p>

          <div className="space-y-2 rounded-2xl border border-[#E6EAF0] bg-[#F7F9FC] p-4 text-xs text-[#526071]">
            <p className="flex items-center gap-2 font-semibold text-[#172B3A]">
              <Clock size={14} className="text-[#F4512A]" aria-hidden="true" />
              <span>{LAB_INFO.operatingHours}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#F4512A]" aria-hidden="true" />
              <span>
                {LAB_INFO.addressLine1}, {LAB_INFO.addressLine2}
              </span>
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            <a
              href={buildWhatsAppEnquiryUrl(subject || undefined)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#172B3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F1E2A]"
            >
              <WhatsAppIcon size={18} className="text-[#25D366]" />
              <span>Enquire via WhatsApp</span>
            </a>

            <a
              href={LAB_INFO.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#172B3A] bg-white px-5 py-3 text-sm font-semibold text-[#172B3A] transition-colors hover:bg-[#EFF4F8]"
            >
              <Phone size={16} aria-hidden="true" />
              <span>Call {LAB_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToContactForm(subject);
              }}
              className="w-full rounded-full bg-[#EFF4F8] px-5 py-2.5 text-xs font-semibold text-[#172B3A] transition-colors hover:bg-[#E6EAF0] cursor-pointer"
            >
              Fill Online Enquiry Form Instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
