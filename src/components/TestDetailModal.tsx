import React, { useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FlaskConical,
  Phone,
  X,
} from 'lucide-react';
import type { DiagnosticTest } from '../data/tests';
import { LAB_INFO, buildWhatsAppEnquiryUrl } from '../data/labInfo';
import { MedicalIcon } from './MedicalIcon';
import { WhatsAppIcon } from './WhatsAppIcon';

interface TestDetailModalProps {
  test: DiagnosticTest | null;
  onClose: () => void;
  onEnquire: (testName: string) => void;
}

export const TestDetailModal: React.FC<TestDetailModalProps> = ({
  test,
  onClose,
  onEnquire,
}) => {
  useEffect(() => {
    if (!test) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [test, onClose]);

  if (!test) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#172B3A]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="test-modal-title"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-[#E6EAF0] bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E6EAF0] bg-[#F7F9FC] px-6 py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#F4512A]">
              <MedicalIcon iconKey={test.iconKey} size={22} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EFF4F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#172B3A]">
                  {test.sampleType} Sample
                </span>
                <span className="rounded-full bg-[#FFF3EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#F4512A]">
                  {test.category}
                </span>
              </div>
              <h2
                id="test-modal-title"
                className="mt-1 text-lg font-extrabold text-[#172B3A] sm:text-xl"
              >
                {test.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[#526071] transition-colors hover:bg-white hover:text-[#F4512A] cursor-pointer"
            aria-label="Close test details"
          >
            <X size={22} />
          </button>
        </div>

        {/* Wide 2-Column Body to fit comfortably without scrolling on desktop */}
        <div className="overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Column: Description & Included Tests */}
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm leading-relaxed text-[#526071]">
                {test.shortDescription}
              </p>

              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#172B3A] uppercase">
                  <FlaskConical size={15} className="text-[#F4512A]" aria-hidden="true" />
                  <span>Specific Tests Included ({test.includedTests.length})</span>
                </h3>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {test.includedTests.map((param) => (
                    <li
                      key={param}
                      className="flex items-start gap-2 rounded-xl border border-[#E6EAF0] bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172B3A] sm:text-sm"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-[#F4512A]"
                        aria-hidden="true"
                      />
                      <span>{param}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Pricing, Delivery & Preparation */}
            <div className="space-y-3.5 lg:col-span-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-2xl border border-[#E6EAF0] bg-[#EFF4F8]/70 p-3.5">
                  <p className="text-[11px] font-bold tracking-wider text-[#526071] uppercase">
                    Pricing Details
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-[#172B3A]">
                    {test.approvedPriceInr !== null
                      ? `₹${test.approvedPriceInr}`
                      : 'Contact Lab for Pricing'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#526071]">
                    Call or WhatsApp {LAB_INFO.phoneDisplay} for exact charges.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6EAF0] bg-[#EFF4F8]/70 p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#526071] uppercase">
                    <Clock size={13} className="text-[#F4512A]" aria-hidden="true" />
                    <span>Report Delivery</span>
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#172B3A]">
                    {test.turnaroundTime}
                  </p>
                  <p className="mt-0.5 text-xs text-[#526071]">
                    Via WhatsApp, Email, or in-person pickup.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#F4512A]/25 bg-[#FFF3EE] p-3.5">
                <h3 className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-[#F4512A] uppercase">
                  <AlertCircle size={14} aria-hidden="true" />
                  <span>Preparation &amp; Fasting Guidance</span>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#172B3A] sm:text-sm">
                  {test.preparation}
                </p>
                {test.note && (
                  <p className="mt-1.5 text-xs font-semibold text-[#526071]">
                    Note: {test.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col gap-3 border-t border-[#E6EAF0] bg-[#F7F9FC] px-6 py-3.5 sm:flex-row">
          <a
            href={buildWhatsAppEnquiryUrl(test.name)}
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
              onEnquire(test.name);
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F4512A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC3E18] cursor-pointer"
          >
            <Phone size={16} aria-hidden="true" />
            <span>Request Callback / Book</span>
          </button>
        </div>
      </div>
    </div>
  );
};
