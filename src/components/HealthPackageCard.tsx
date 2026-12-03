import React from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import type { HealthPackage } from '../data/packages';
import { MedicalIcon } from './MedicalIcon';

interface HealthPackageCardProps {
  pkg: HealthPackage;
  onKnowMore: (pkg: HealthPackage) => void;
  onEnquire: (subject: string) => void;
}

export const HealthPackageCard: React.FC<HealthPackageCardProps> = ({
  pkg,
  onKnowMore,
  onEnquire,
}) => {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E6EAF0] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4512A]/45 hover:shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F8] text-[#172B3A] transition-colors group-hover:bg-[#FFF3EE] group-hover:text-[#F4512A]">
            <MedicalIcon iconKey={pkg.iconKey} size={22} />
          </div>
          <span className="rounded-full bg-[#FFF3EE] px-2.5 py-1 text-[11px] font-semibold text-[#F4512A]">
            {pkg.category}
          </span>
        </div>

        <h3 className="mt-3.5 text-base font-bold text-[#172B3A] sm:text-lg">
          {pkg.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#526071] sm:text-sm">
          {pkg.shortDescription}
        </p>
      </div>

      <div className="mt-5 border-t border-[#E6EAF0] pt-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#526071]">
            {pkg.includedPanels.length} panels included
          </span>
          <span className="font-bold text-[#172B3A]">
            {pkg.approvedPriceInr !== null
              ? `₹${pkg.approvedPriceInr}`
              : 'Confirm with lab'}
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onKnowMore(pkg)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6EAF0] bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white cursor-pointer"
          >
            <Info size={14} aria-hidden="true" />
            <span>Know More</span>
          </button>

          <button
            type="button"
            onClick={() => onEnquire(pkg.name)}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#F4512A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC3E18] cursor-pointer"
          >
            <span>Enquire</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};
