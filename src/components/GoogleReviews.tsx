import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import {
  VERIFIED_GOOGLE_REVIEWS,
  type GoogleReviewItem,
} from '../data/reviews';

const ReviewCard: React.FC<{ review: GoogleReviewItem }> = ({ review }) => (
  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E6EAF0] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4512A]/45">
    <div>
      <div
        className="flex items-center gap-1 text-[#F4512A]"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star
            key={idx}
            size={16}
            fill={idx < review.rating ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#526071]">
        “{review.text}”
      </p>
    </div>

    <div className="mt-6 border-t border-[#E6EAF0] pt-4 text-xs">
      <p className="font-bold text-[#172B3A]">{review.reviewerName}</p>
      <p className="mt-0.5 text-[#526071]">{review.dateLabel}</p>
    </div>
  </article>
);

export const GoogleReviews: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const isMobile = useIsMobile();
  const reviews = VERIFIED_GOOGLE_REVIEWS;

  const handlePrev = () => {
    if (reviews.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    if (reviews.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  // Auto-advance mobile review carousel every 3 seconds
  useEffect(() => {
    if (!isMobile || reviews.length <= 1 || isPaused) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isMobile, reviews.length, isPaused, activeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    const end = e.changedTouches[0]?.clientX ?? null;
    if (start !== null && end !== null) {
      const delta = start - end;
      if (Math.abs(delta) > 40) {
        if (delta > 0) handleNext();
        else handlePrev();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section
      id="reviews"
      className="border-t border-[#E6EAF0] bg-[#EFF4F8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
            Patient Feedback
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#172B3A] sm:text-4xl">
            What Our Patients Say
          </h2>
          <p className="mt-3 text-base text-[#526071]">
            Feedback from people who have experienced our services.
          </p>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Mobile Auto-Advancing Carousel (3s interval + smooth transition + swipe) */}
        <div
          className="mt-8 md:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={reviews[activeIndex].id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <ReviewCard review={reviews[activeIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {reviews.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-full border border-[#E6EAF0] bg-white p-2 text-[#172B3A] hover:border-[#F4512A] hover:text-[#F4512A] cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-1.5" aria-label="Review slide indicators">
                {reviews.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to review ${idx + 1}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-5 bg-[#F4512A]'
                        : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="rounded-full border border-[#E6EAF0] bg-white p-2 text-[#172B3A] hover:border-[#F4512A] hover:text-[#F4512A] cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
