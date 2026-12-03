import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import {
  DIAGNOSTIC_TESTS,
  type DiagnosticTest,
  type SampleType,
  type TestCategory,
} from '../data/tests';
import { useIsMobile } from '../hooks/useIsMobile';
import { TestCard } from './TestCard';
import { TestDetailModal } from './TestDetailModal';

interface OurTestsSectionProps {
  selectedCategory: TestCategory | 'All';
  onSelectCategory: (cat: TestCategory | 'All') => void;
  onEnquire: (subject: string) => void;
}

const SAMPLE_FILTERS: Array<'All' | SampleType> = ['All', 'Blood', 'Urine'];

const CATEGORY_FILTERS: Array<'All' | TestCategory> = [
  'All',
  'Fever & Infection',
  'Diabetes',
  'Thyroid',
  'Liver Function',
  'Kidney Function',
  'Heart & Lipid Profile',
  'Vitamin Profile',
  'Allergy',
  'Hormonal Tests',
  'Urine Analysis',
  'General Health Checkup',
];

export const OurTestsSection: React.FC<OurTestsSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onEnquire,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sampleFilter, setSampleFilter] = useState<'All' | SampleType>('All');
  const [activeTest, setActiveTest] = useState<DiagnosticTest | null>(null);
  const [showAll, setShowAll] = useState(false);
  const isMobile = useIsMobile();
  const initialLimit = isMobile ? 2 : 6;

  useEffect(() => {
    setShowAll(false);
  }, [searchQuery, selectedCategory, sampleFilter]);

  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DIAGNOSTIC_TESTS.filter((test) => {
      const matchesCategory =
        selectedCategory === 'All' || test.category === selectedCategory;

      const matchesSample =
        sampleFilter === 'All' ||
        test.sampleType === sampleFilter ||
        test.sampleType === 'Blood & Urine';

      const matchesQuery =
        q.length === 0 ||
        test.name.toLowerCase().includes(q) ||
        test.category.toLowerCase().includes(q) ||
        test.shortDescription.toLowerCase().includes(q) ||
        test.includedTests.some((param) => param.toLowerCase().includes(q));

      return matchesCategory && matchesSample && matchesQuery;
    });
  }, [searchQuery, selectedCategory, sampleFilter]);

  const displayedTests = showAll ? filteredTests : filteredTests.slice(0, initialLimit);

  const resetFilters = () => {
    setSearchQuery('');
    setSampleFilter('All');
    setShowAll(false);
    onSelectCategory('All');
  };

  return (
    <section id="tests" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
            Blood &amp; Urine Catalogue
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#172B3A] sm:text-4xl">
            Explore Our Diagnostic Tests
          </h2>
          <p className="mt-3 text-base text-[#526071]">
            Find the right test for your diagnostic needs. Tap any card to view included parameters and preparation guidance.
          </p>
        </div>

        {/* Search & Sample Filter Controls */}
        <div className="mt-10 rounded-2xl border border-[#E6EAF0] bg-[#F7F9FC] p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#526071]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by test or parameter (e.g., CBC, HbA1c, Thyroid, Urine Culture)..."
                aria-label="Search diagnostic tests"
                className="w-full rounded-xl border border-[#E6EAF0] bg-white py-3 pr-10 pl-11 text-sm text-[#172B3A] placeholder:text-[#526071]/70 focus:border-[#F4512A] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-[#526071] hover:text-[#F4512A] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Blood / Urine Tabs */}
            <div
              className="inline-flex rounded-xl border border-[#E6EAF0] bg-white p-1"
              role="group"
              aria-label="Filter by sample type"
            >
              {SAMPLE_FILTERS.map((type) => {
                const active = sampleFilter === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSampleFilter(type)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      active
                        ? 'bg-[#172B3A] text-white'
                        : 'text-[#526071] hover:text-[#172B3A]'
                    }`}
                  >
                    {type === 'All' ? 'All Samples' : `${type} Analysis`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F4512A] text-white'
                      : 'border border-[#E6EAF0] bg-white text-[#526071] hover:border-[#F4512A] hover:text-[#F4512A]'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between text-xs font-medium text-[#526071]">
          <span>
            Showing <strong className="text-[#172B3A]">{displayedTests.length}</strong> of{' '}
            <strong className="text-[#172B3A]">{filteredTests.length}</strong> diagnostic panels
          </span>
          {(searchQuery || selectedCategory !== 'All' || sampleFilter !== 'All') && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-[#F4512A] hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Grid */}
        {filteredTests.length > 0 ? (
          <>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayedTests.map((test) => (
                <TestCard
                  key={test.id}
                  test={test}
                  onViewDetails={setActiveTest}
                  onEnquire={onEnquire}
                />
              ))}
            </div>

            {filteredTests.length > initialLimit && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#172B3A] bg-white px-7 py-3 text-sm font-semibold text-[#172B3A] transition-colors hover:bg-[#172B3A] hover:text-white cursor-pointer"
                >
                  {showAll ? (
                    <>
                      <span>Show Fewer Tests</span>
                      <ChevronUp size={17} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Show More Tests ({filteredTests.length - initialLimit} more)</span>
                      <ChevronDown size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#E6EAF0] bg-[#F7F9FC] p-10 text-center">
            <p className="text-base font-bold text-[#172B3A]">
              No matching diagnostic tests found
            </p>
            <p className="mt-1 text-sm text-[#526071]">
              Try clearing your search or contact our lab directly if you need a specific blood or urine parameter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-[#F4512A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#DC3E18] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <TestDetailModal
        test={activeTest}
        onClose={() => setActiveTest(null)}
        onEnquire={onEnquire}
      />
    </section>
  );
};
