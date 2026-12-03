import React from 'react';
import { CATEGORY_TILES, type TestCategory } from '../data/tests';
import { MedicalIcon } from './MedicalIcon';

interface TestCategoryGridProps {
  selectedCategory: TestCategory | 'All';
  onSelectCategory: (cat: TestCategory | 'All') => void;
}

export const TestCategoryGrid: React.FC<TestCategoryGridProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const handlePick = (category: TestCategory) => {
    const next = selectedCategory === category ? 'All' : category;
    onSelectCategory(next);
    document.getElementById('tests')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-label="Diagnostic Test Categories"
      className="border-y border-[#E6EAF0] bg-[#F7F9FC] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
              Quick Test Discovery
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#172B3A] sm:text-3xl">
              Browse by Health Category
            </h2>
          </div>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="text-sm font-semibold text-[#F4512A] hover:underline cursor-pointer"
            >
              Show All Categories
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {CATEGORY_TILES.map((tile) => {
            const isSelected = selectedCategory === tile.category;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => handlePick(tile.category)}
                aria-pressed={isSelected}
                className={`group flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4512A] ${
                  isSelected
                    ? 'border-[#F4512A] bg-[#FFF3EE] shadow-xs'
                    : 'border-[#E6EAF0] bg-white hover:-translate-y-0.5 hover:border-[#F4512A]/50 hover:shadow-xs'
                }`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#F4512A] text-white'
                      : 'bg-[#EFF4F8] text-[#172B3A] group-hover:bg-[#FFF3EE] group-hover:text-[#F4512A]'
                  }`}
                >
                  <MedicalIcon iconKey={tile.iconKey} size={26} />
                </div>
                <span className="mt-3 text-xs font-bold text-[#172B3A] sm:text-sm">
                  {tile.label}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#526071]">
                  {tile.sampleHint}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
