import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Info } from 'lucide-react';
import {
  MENS_HEALTH_OPTIONS,
  WOMENS_HEALTH_OPTIONS,
  type GenderScreeningOption,
} from '../data/packages';
import { useIsMobile } from '../hooks/useIsMobile';
import { MedicalIcon } from './MedicalIcon';
import {
  PackageDetailModal,
  type PackageDetailItem,
} from './PackageDetailModal';

interface GenderHealthBlockProps {
  id: string;
  variant: 'men' | 'women';
  eyebrow: string;
  heading: string;
  subheading: string;
  options: GenderScreeningOption[];
  disclaimer: string;
  onEnquire: (subject: string) => void;
}

const GenderHealthBlock: React.FC<GenderHealthBlockProps> = ({
  id,
  variant,
  eyebrow,
  heading,
  subheading,
  options,
  disclaimer,
  onEnquire,
}) => {
  const isMen = variant === 'men';
  const [activeOption, setActiveOption] = useState<PackageDetailItem | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const isMobile = useIsMobile();
  const displayedOptions =
    isMobile && !showAllMobile ? options.slice(0, 2) : options;

  const handleKnowMore = (opt: GenderScreeningOption) => {
    setActiveOption({
      name: `${isMen ? "Men's Health" : "Women's Health"} — ${opt.title}`,
      categoryLabel: opt.categoryLabel,
      iconKey: opt.iconKey,
      shortDescription: opt.shortDescription,
      includedItems: opt.verifiedTestsIncluded,
      preparation: opt.preparation,
      turnaroundTime: 'Within 24 hours (Culture tests up to 72 hrs)',
      approvedPriceInr: opt.approvedPriceInr,
      clinicalNote: disclaimer,
    });
  };

  return (
    <section
      id={id}
      className={`py-16 sm:py-20 ${
        isMen ? 'bg-[#EFF4F8] border-y border-[#E6EAF0]' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span
              className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold tracking-wider uppercase ${
                isMen
                  ? 'bg-white text-[#172B3A] border border-[#E6EAF0]'
                  : 'bg-[#FFF3EE] text-[#F4512A]'
              }`}
            >
              {eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#172B3A] sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-base text-[#526071]">{subheading}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              onEnquire(
                isMen ? "Men's Health Diagnostic Enquiry" : "Women's Health Diagnostic Enquiry"
              )
            }
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#F4512A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#DC3E18] cursor-pointer lg:self-auto"
          >
            <span>{isMen ? "Enquire for Men's Panels" : "Enquire for Women's Panels"}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>

        {/* Compact Cards with Know More Modal */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {displayedOptions.map((opt) => (
            <article
              key={opt.id}
              className={`group flex h-full flex-col justify-between rounded-2xl border p-4.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                isMen
                  ? 'border-[#E6EAF0] bg-white hover:border-[#F4512A]/45'
                  : 'border-[#E6EAF0] bg-[#FFF3EE]/35 hover:border-[#F4512A]/50 hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isMen
                        ? 'bg-[#EFF4F8] text-[#172B3A] group-hover:bg-[#FFF3EE] group-hover:text-[#F4512A]'
                        : 'bg-[#FFF3EE] text-[#F4512A]'
                    }`}
                  >
                    <MedicalIcon iconKey={opt.iconKey} size={20} />
                  </div>
                  <span className="rounded-full border border-[#E6EAF0] bg-[#F7F9FC] px-2.5 py-0.5 text-[10px] font-semibold text-[#526071]">
                    {opt.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-3.5 text-base font-bold text-[#172B3A]">
                  {opt.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#526071]">
                  {opt.shortDescription}
                </p>
              </div>

              <div className="mt-4 border-t border-[#E6EAF0] pt-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#526071]">
                    {opt.verifiedTestsIncluded.length} tests included
                  </span>
                  <span className="font-bold text-[#172B3A]">
                    {opt.approvedPriceInr !== null
                      ? `₹${opt.approvedPriceInr}`
                      : 'Price on enquiry'}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleKnowMore(opt)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E6EAF0] bg-[#F7F9FC] px-2.5 py-1.5 text-xs font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white cursor-pointer"
                  >
                    <Info size={13} aria-hidden="true" />
                    <span>Know More</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onEnquire(`${isMen ? "Men's Health" : "Women's Health"} — ${opt.title}`)
                    }
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#172B3A] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#F4512A] cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Phone-only Show More Toggle */}
        {isMobile && options.length > 2 && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#172B3A] bg-white px-6 py-2.5 text-xs font-semibold text-[#172B3A] transition-colors hover:bg-[#172B3A] hover:text-white cursor-pointer"
            >
              {showAllMobile ? (
                <>
                  <span>Show Fewer Options</span>
                  <ChevronUp size={16} aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Show More ({options.length - 2} more)</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <PackageDetailModal
        item={activeOption}
        onClose={() => setActiveOption(null)}
        onEnquire={onEnquire}
      />
    </section>
  );
};

interface GenderSectionsProps {
  onEnquire: (subject: string) => void;
}

export const MensHealthSection: React.FC<GenderSectionsProps> = ({ onEnquire }) => (
  <GenderHealthBlock
    id="for-men"
    variant="men"
    eyebrow="Men's Preventive Diagnostics"
    heading="Health Checks Designed for Men"
    subheading="Explore diagnostic testing options to help you stay informed about your health."
    options={MENS_HEALTH_OPTIONS}
    disclaimer="Note: These diagnostic categories reflect verified blood and urine tests available at Shiv (Ghadge) Diagnosis Lab. They are not comprehensive medical advice—test selection should be based on individual health needs and clinical guidance from your doctor."
    onEnquire={onEnquire}
  />
);

export const WomensHealthSection: React.FC<GenderSectionsProps> = ({ onEnquire }) => (
  <GenderHealthBlock
    id="for-women"
    variant="women"
    eyebrow="Women's Preventive Diagnostics"
    heading="Healthcare That Understands Women"
    subheading="Explore available diagnostic tests and health checkup options for women's healthcare needs."
    options={WOMENS_HEALTH_OPTIONS}
    disclaimer="Important Clinical Notice: Gender-specific testing categories are provided for informational awareness of tests available at our laboratory and do not replace medical advice. Please consult a qualified physician to determine which tests are appropriate for you."
    onEnquire={onEnquire}
  />
);
