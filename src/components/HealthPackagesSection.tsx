import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { HEALTH_PACKAGES, type HealthPackage } from '../data/packages';
import { useIsMobile } from '../hooks/useIsMobile';
import { HealthPackageCard } from './HealthPackageCard';
import {
  PackageDetailModal,
  type PackageDetailItem,
} from './PackageDetailModal';

interface HealthPackagesSectionProps {
  onEnquire: (subject: string) => void;
}

const PACKAGE_CATEGORIES: Array<'All' | HealthPackage['category']> = [
  'All',
  'Basic Health Checkup',
  'Full Body Health Checkup',
  'Diabetes Profile',
  'Thyroid Profile',
  'Senior Citizen Health Checkup',
  "Men's Health Package",
  "Women's Health Package",
];

export const HealthPackagesSection: React.FC<HealthPackagesSectionProps> = ({
  onEnquire,
}) => {
  const [selectedCat, setSelectedCat] = useState<'All' | HealthPackage['category']>('All');
  const [showAll, setShowAll] = useState(false);
  const [activePackage, setActivePackage] = useState<PackageDetailItem | null>(null);
  const isMobile = useIsMobile();
  const initialLimit = isMobile ? 2 : 6;

  useEffect(() => {
    setShowAll(false);
  }, [selectedCat]);

  const filtered =
    selectedCat === 'All'
      ? HEALTH_PACKAGES
      : HEALTH_PACKAGES.filter((p) => p.category === selectedCat);

  const displayed =
    showAll ? filtered : filtered.slice(0, initialLimit);

  const handleKnowMore = (pkg: HealthPackage) => {
    setActivePackage({
      name: pkg.name,
      categoryLabel: pkg.category,
      iconKey: pkg.iconKey,
      shortDescription: pkg.shortDescription,
      includedItems: pkg.includedPanels,
      preparation: pkg.preparation,
      turnaroundTime: pkg.turnaroundTime,
      approvedPriceInr: pkg.approvedPriceInr,
    });
  };

  return (
    <section id="packages" className="border-t border-[#E6EAF0] bg-[#F7F9FC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
              Curated Screening Bundles
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#172B3A] sm:text-4xl">
              Health Packages for Every Stage of Life
            </h2>
            <p className="mt-3 text-base text-[#526071]">
              Combined blood and urine test panels offered at our laboratory. Tap Know More on any package to view included tests and preparation details.
            </p>
          </div>

          {!isMobile && filtered.length > initialLimit && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="shrink-0 rounded-full border border-[#172B3A] bg-white px-5 py-2.5 text-xs font-semibold text-[#172B3A] transition-colors hover:bg-[#EFF4F8] cursor-pointer"
            >
              {showAll ? 'Show Fewer Packages' : `View All Packages (${filtered.length})`}
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PACKAGE_CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#172B3A] text-white'
                    : 'border border-[#E6EAF0] bg-white text-[#526071] hover:border-[#F4512A] hover:text-[#F4512A]'
                }`}
              >
                {cat === 'All' ? 'All Packages' : cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {displayed.map((pkg) => (
            <HealthPackageCard
              key={pkg.id}
              pkg={pkg}
              onKnowMore={handleKnowMore}
              onEnquire={onEnquire}
            />
          ))}
        </div>

        {/* Phone Show More / Show Less Toggle */}
        {isMobile && filtered.length > initialLimit && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#172B3A] bg-white px-6 py-2.5 text-xs font-semibold text-[#172B3A] transition-colors hover:bg-[#172B3A] hover:text-white cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Show Fewer Packages</span>
                  <ChevronUp size={16} aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Show More Packages ({filtered.length - initialLimit} more)</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <PackageDetailModal
        item={activePackage}
        onClose={() => setActivePackage(null)}
        onEnquire={onEnquire}
      />
    </section>
  );
};
