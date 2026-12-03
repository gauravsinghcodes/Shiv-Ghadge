import React from 'react';
import {
  ArrowRight,
  Clock,
  FlaskConical,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { LAB_INFO } from '../data/labInfo';

export const AboutSection: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Split Banner Container with cohesive light-blue (#EFF4F8) border */}
        <div className="relative overflow-hidden rounded-3xl border-[6px] border-[#EFF4F8] bg-white shadow-sm ring-1 ring-[#D5E1EC]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Panel: Light-Blue Tint with Angled Chevron Edge on Desktop */}
            <div className="relative flex flex-col justify-center bg-[#EFF4F8] px-6 py-10 sm:px-10 sm:py-12 lg:col-span-6 lg:px-12 lg:py-14">
              {/* Subtle angled chevron divider bridging left (#EFF4F8) to right (#FFFFFF) */}
              <svg
                className="pointer-events-none absolute top-0 -right-10 z-10 hidden h-full w-11 lg:block"
                viewBox="0 0 44 400"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon points="0,0 44,200 0,400" fill="#EFF4F8" />
                <polyline
                  points="0,0 44,200 0,400"
                  fill="none"
                  stroke="#E6EAF0"
                  strokeWidth="1.5"
                />
              </svg>

              <h2 className="text-xl font-extrabold tracking-tight text-[#F4512A] sm:text-2xl">
                About Us
              </h2>

              <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-[#172B3A] sm:mt-5 sm:text-4xl">
                Trusted Diagnostics.{' '}
                <span className="text-[#F4512A]">Personal Care.</span>
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#526071]">
                <strong className="font-semibold text-[#172B3A]">
                  {LAB_INFO.registeredName}
                </strong>{' '}
                has served{' '}
                the community since {LAB_INFO.establishedYear}{' '}
                with over {LAB_INFO.yearsExperience} years of experience and a focused scope:{' '}
                <strong className="font-semibold text-[#172B3A]">
                  blood and urine diagnostics only
                </strong>
                . Built on trust with {LAB_INFO.patientsServed} patients through careful sample handling and verified reporting.
              </p>

              {/* Split Pill CTA Button matching Reference Banner */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollTo('packages')}
                  className="inline-flex items-center gap-3 rounded-full bg-[#172B3A] py-1.5 pr-1.5 pl-6 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#0F1E2A] cursor-pointer sm:text-sm"
                >
                  <span>View Packages</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4512A] text-white">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>

                <div className="inline-flex items-center gap-2 rounded-full border border-[#E6EAF0] bg-white px-4 py-2 text-xs font-bold text-[#172B3A]">
                  <Clock size={14} className="text-[#F4512A]" aria-hidden="true" />
                  <span>{LAB_INFO.yearsExperience} Years Experience</span>
                </div>
              </div>
            </div>

            {/* Right Panel: Circular Portrait + Mathematically Aligned Concentric Orbital Arc & 3 Badges */}
            <div className="flex flex-col items-center justify-center bg-white px-4 py-8 sm:px-10 sm:py-10 lg:col-span-6 lg:py-12">
              {/* Fixed 7:6 aspect ratio canvas so arc & badges stay aligned across all viewports */}
              <div className="relative mx-auto aspect-7/6 w-full max-w-[310px] sm:max-w-[400px]">
                {/* Concentric Orbital Arc SVG (420x360 coordinate space, circle center 186,180, arc radius 168) */}
                <svg
                  viewBox="0 0 420 360"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Subtle outer decorative ring */}
                  <circle
                    cx="186"
                    cy="180"
                    r="146"
                    stroke="#EFF4F8"
                    strokeWidth="2"
                  />
                  {/* Orbital arc from -44 deg to +44 deg at radius 168 */}
                  <path
                    d="M 306.85 63.30 A 168 168 0 0 1 306.85 296.70"
                    stroke="#F4512A"
                    strokeWidth="2"
                  />
                </svg>

                {/* Portrait Circle centered at (186, 180) => left 44.29%, top 50%, diameter 270/420 = 64.29% */}
                <div className="absolute top-1/2 left-[44.29%] aspect-square w-[64.29%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#172B3A] p-1.5 shadow-sm ring-4 ring-[#EFF4F8] sm:p-2.5">
                  <img
                    src={LAB_INFO.headTechnician.photoUrl}
                    alt={`${LAB_INFO.headTechnician.name} — ${LAB_INFO.headTechnician.role}`}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>

                {/* Node 1 on arc (-35 deg: 77.05%, 23.23%) */}
                <div
                  className="absolute top-[23.23%] left-[77.05%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F4512A] bg-white text-[#F4512A] shadow-xs sm:h-12 sm:w-12"
                  title="Patient-First Care"
                >
                  <HeartHandshake className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>

                {/* Node 2 on arc (0 deg: 84.29%, 50%) */}
                <div
                  className="absolute top-1/2 left-[84.29%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#172B3A] bg-white text-[#172B3A] shadow-xs sm:h-12 sm:w-12"
                  title="Blood & Urine Diagnostics"
                >
                  <FlaskConical className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>

                {/* Node 3 on arc (+35 deg: 77.05%, 76.77%) */}
                <div
                  className="absolute top-[76.77%] left-[77.05%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F4512A] bg-white text-[#F4512A] shadow-xs sm:h-12 sm:w-12"
                  title="Verified Report Checks"
                >
                  <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
              </div>

              {/* Centered Technician Heading & Subheading */}
              <div className="mt-3 w-full text-center">
                <h3 className="text-xl font-extrabold tracking-tight text-[#172B3A] sm:text-2xl">
                  {LAB_INFO.headTechnician.name}
                </h3>
                <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm font-semibold sm:text-base">
                  <span className="text-[#F4512A]">{LAB_INFO.headTechnician.role}</span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">•</span>
                  <span className="text-[#F4512A]">{LAB_INFO.headTechnician.designation}</span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">•</span>
                  <span className="text-[#172B3A]">{LAB_INFO.headTechnician.tagline}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
