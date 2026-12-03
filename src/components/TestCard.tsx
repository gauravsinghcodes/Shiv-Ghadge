import React from 'react';
import { Clock, Eye, ArrowUpRight } from 'lucide-react';
import type { DiagnosticTest } from '../data/tests';
import { MedicalIcon } from './MedicalIcon';

interface TestCardProps {
  test: DiagnosticTest;
  onViewDetails: (test: DiagnosticTest) => void;
  onEnquire: (testName: string) => void;
}

export const TestCard: React.FC<TestCardProps> = ({
  test,
  onViewDetails,
  onEnquire,
}) => {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E6EAF0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4512A]/45 hover:shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F8] text-[#172B3A] transition-colors duration-200 group-hover:bg-[#FFF3EE] group-hover:text-[#F4512A]">
            <MedicalIcon iconKey={test.iconKey} size={26} />
          </div>

          <div className="flex flex-wrap justify-end gap-1.5">
            <span className="rounded-full bg-[#EFF4F8] px-2.5 py-1 text-[11px] font-semibold text-[#172B3A]">
              {test.sampleType}
            </span>
            <span className="rounded-full bg-[#FFF3EE] px-2.5 py-1 text-[11px] font-semibold text-[#F4512A]">
              {test.category}
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#172B3A] group-hover:text-[#F4512A] transition-colors">
          {test.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#526071]">
          {test.shortDescription}
        </p>

        {/* Preview of included parameters */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {test.includedTests.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-md border border-[#E6EAF0] bg-[#F7F9FC] px-2 py-0.5 text-[11px] font-medium text-[#526071]"
            >
              {item}
            </span>
          ))}
          {test.includedTests.length > 3 && (
            <span className="rounded-md bg-[#F7F9FC] px-2 py-0.5 text-[11px] font-semibold text-[#172B3A]">
              +{test.includedTests.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="mt-6 border-t border-[#E6EAF0] pt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1 text-[#526071]">
            <Clock size={13} className="text-[#F4512A]" aria-hidden="true" />
            {test.turnaroundTime.includes('72') ? 'Up to 72 hrs' : 'Within 24 hrs'}
          </span>
          <span className="font-bold text-[#172B3A]">
            {test.approvedPriceInr !== null
              ? `₹${test.approvedPriceInr}`
              : 'Price on enquiry'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(test)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6EAF0] bg-[#F7F9FC] px-3 py-2.5 text-xs font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white cursor-pointer"
          >
            <Eye size={14} aria-hidden="true" />
            <span>View Details</span>
          </button>

          <button
            type="button"
            onClick={() => onEnquire(test.name)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4512A] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#DC3E18] cursor-pointer"
          >
            <span>Enquire Now</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
