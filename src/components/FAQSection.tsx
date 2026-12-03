import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faqs';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
            Patient Information
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#172B3A] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-[#526071]">
            Quick answers regarding our blood &amp; urine testing scope, preparation, and report delivery.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#F4512A]/45 bg-[#FFF3EE]/35'
                    : 'border-[#E6EAF0] bg-[#F7F9FC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4512A]"
                >
                  <span className="text-base font-bold text-[#172B3A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#F4512A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="border-t border-[#E6EAF0]/80 bg-white px-6 py-4 text-sm leading-relaxed text-[#526071]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
