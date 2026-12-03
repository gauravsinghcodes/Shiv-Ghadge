import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  FlaskConical,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { LAB_INFO } from '../data/labInfo';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  formatComma?: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  durationMs = 1400,
  formatComma = false,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(eased * target);
      setCount(nextValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  const formatted = formatComma ? count.toLocaleString('en-US') : String(count);
  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
};

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="group relative flex items-center overflow-hidden bg-[#EFF4F8] pt-6 pb-8 sm:min-h-[600px] sm:py-16 lg:min-h-[640px] lg:py-20"
    >
      {/* Full-bleed Optimized Hero Background Image (WebP + JPEG fallback, preloaded) */}
      <picture className="pointer-events-none absolute inset-0 h-full w-full">
        <source srcSet="/images/hero-background.webp" type="image/webp" />
        <img
          src="/images/hero-background.jpg"
          alt="Shiv (Ghadge) Diagnosis Lab clinical pathology laboratory and technicians"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-[66%_center] transition-transform duration-700 ease-out group-hover:scale-[1.06] sm:object-center"
        />
      </picture>

      {/* Readability Scrims: lighter on phones so lab background shows clearly, directional on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white/60 md:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-white/88 md:block lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.93) 44%, rgba(255,255,255,0.68) 68%, rgba(255,255,255,0.18) 100%)',
        }}
      />

      {/* Foreground Content Aligned to Site Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Subtext, CTAs, Counters & Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <h1 className="text-4xl font-extrabold tracking-tight text-[#172B3A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Your Health.{' '}
              <span className="text-[#F4512A]">Our Priority.</span>
            </h1>

            <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-[#172B3A] sm:mt-5 sm:text-lg md:font-normal md:text-[#172B3A]/85">
              {LAB_INFO.heroSubtext}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollTo('tests')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F4512A] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#DC3E18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172B3A] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Explore Our Tests</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#172B3A] bg-white px-7 py-3.5 text-sm font-semibold text-[#172B3A] transition-colors hover:bg-[#EFF4F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4512A] cursor-pointer"
              >
                <Phone size={17} aria-hidden="true" />
                <span>Contact the Lab</span>
              </button>
            </div>

            {/* Verified Compact Trust Counters */}
            <div className="mt-6 grid max-w-xl grid-cols-3 gap-2 sm:mt-9 sm:gap-4">
              <div className="rounded-2xl border border-[#E6EAF0] bg-white/95 p-3 shadow-xs backdrop-blur-xs transition-colors hover:border-[#F4512A]/45 sm:p-4">
                <div className="flex items-center gap-1.5 text-[#F4512A] sm:gap-2">
                  <Users size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                  <span className="text-base font-extrabold text-[#172B3A] sm:text-2xl">
                    <AnimatedCounter target={10000} suffix="+" formatComma />
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-[#526071] sm:text-xs">
                  Patients Served
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6EAF0] bg-white/95 p-3 shadow-xs backdrop-blur-xs transition-colors hover:border-[#F4512A]/45 sm:p-4">
                <div className="flex items-center gap-1.5 text-[#F4512A] sm:gap-2">
                  <Clock size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                  <span className="text-base font-extrabold text-[#172B3A] sm:text-2xl">
                    <AnimatedCounter target={28} suffix="+" />
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-[#526071] sm:text-xs">
                  Years Experience
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6EAF0] bg-white/95 p-3 shadow-xs backdrop-blur-xs transition-colors hover:border-[#F4512A]/45 sm:p-4">
                <div className="flex items-center gap-1.5 text-[#F4512A] sm:gap-2">
                  <FlaskConical size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                  <span className="text-base font-extrabold text-[#172B3A] sm:text-2xl">
                    <AnimatedCounter target={15} />
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-[#526071] sm:text-xs">
                  Blood &amp; Urine Panels
                </p>
              </div>
            </div>

            {/* Compact Verified Location & Timings Strip */}
            <div className="mt-3.5 inline-flex flex-wrap items-center gap-x-6 gap-y-1.5 rounded-xl bg-white/85 px-3 py-2 text-xs font-semibold text-[#172B3A] backdrop-blur-xs sm:mt-6 md:flex md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-none">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#F4512A]" aria-hidden="true" />
                {LAB_INFO.locationShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-[#F4512A]" aria-hidden="true" />
                {LAB_INFO.operatingHours}
              </span>
            </div>
          </motion.div>

          {/* Right Column spacer to keep laboratory background photo unobstructed */}
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
