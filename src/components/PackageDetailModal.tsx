import React, { useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FlaskConical,
  Info,
  Phone,
  X,
} from 'lucide-react';
import type { MedicalIconKey } from '../data/tests';
import { LAB_INFO, buildWhatsAppEnquiryUrl } from '../data/labInfo';
import { MedicalIcon } from './MedicalIcon';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface PackageDetailItem {
  name: string;
  categoryLabel: string;
  iconKey: MedicalIconKey;
  shortDescription: string;
  includedItems: string[];
  preparation: string;
  turnaroundTime: string;
  approvedPriceInr: number | null;
  clinicalNote?: string;
}

interface PackageDetailModalProps {
  item: PackageDetailItem | null;
  onClose: () => void;
  onEnquire: (subject: string) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  item,
  onClose,
  onEnquire,
}) => {
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#172B3A]/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-modal-title"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-[#E6EAF0] bg-[#F7F9FC] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E6EAF0] bg-white px-6 py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#F4512A]">
              <MedicalIcon iconKey={item.iconKey} size={22} />
            </div>
            <div>
              <span className="inline-block rounded-full bg-[#EFF4F8] px-2.5 py-0.5 text-[11px] font-bold text-[#172B3A]">
                {item.categoryLabel}
              </span>
              <h2
                id="pkg-modal-title"
                className="mt-1 text-lg font-extrabold text-[#172B3A] sm:text-xl"
              >
                {item.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[#526071] transition-colors hover:bg-[#F7F9FC] hover:text-[#F4512A] cursor-pointer"
            aria-label="Close package details"
          >
            <X size={22} />
          </button>
        </div>

        {/* Wide 2-Column Body balanced across left & right to avoid empty space or scroll */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-5">
            {/* Left Column: Description, Included Tests & Clinical Note */}
            <div className="space-y-3.5 lg:col-span-7">
              <p className="text-sm leading-relaxed text-[#526071]">
                {item.shortDescription}
              </p>

              <div className="rounded-2xl border border-[#E6EAF0] bg-white p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#172B3A] uppercase">
                  <FlaskConical size={15} className="text-[#F4512A]" aria-hidden="true" />
                  <span>Included Tests &amp; Panels ({item.includedItems.length})</span>
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.includedItems.map((entry) => (
                    <li
                      key={entry}
                      className="flex items-start gap-2 rounded-xl border border-[#E6EAF0] bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172B3A]"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-[#F4512A]"
                        aria-hidden="true"
                      />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.clinicalNote && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#E6EAF0] bg-white p-3.5 text-xs leading-relaxed text-[#526071]">
                  <Info size={14} className="mt-0.5 shrink-0 text-[#F4512A]" aria-hidden="true" />
                  <p>{item.clinicalNote}</p>
                </div>
              )}
            </div>

            {/* Right Column: Pricing, Delivery & Preparation */}
            <div className="space-y-3 lg:col-span-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-2xl bg-[#172B3A] p-3.5 text-white">
                  <p className="text-[11px] font-bold tracking-wider text-white/75 uppercase">
                    Pricing Status
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-white">
                    {item.approvedPriceInr !== null
                      ? `₹${item.approvedPriceInr}`
                      : 'Confirm with lab'}
                  </p>
                  <p className="mt-0.5 text-xs text-white/75">
                    Call {LAB_INFO.phoneDisplay} for exact package charges.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6EAF0] bg-white p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#526071] uppercase">
                    <Clock size={13} className="text-[#F4512A]" aria-hidden="true" />
                    <span>Report Delivery</span>
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#172B3A]">
                    {item.turnaroundTime}
                  </p>
                  <p className="mt-0.5 text-xs text-[#526071]">
                    WhatsApp, Email, or collection at lab desk.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#F4512A]/25 bg-[#FFF3EE] p-3.5">
                <h3 className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#F4512A] uppercase">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Preparation &amp; Fasting Guidance</span>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#172B3A] sm:text-sm">
                  {item.preparation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col gap-3 border-t border-[#E6EAF0] bg-white px-6 py-3.5 sm:flex-row">
          <a
            href={buildWhatsAppEnquiryUrl(item.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#172B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F1E2A]"
          >
            <WhatsAppIcon size={18} className="text-[#25D366]" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquire(item.name);
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F4512A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC3E18] cursor-pointer"
          >
            <Phone size={16} aria-hidden="true" />
            <span>Enquire / Book Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
