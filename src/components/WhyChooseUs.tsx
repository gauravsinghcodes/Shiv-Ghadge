import React from 'react';
import {
  Barcode,
  CheckCheck,
  Clock,
  HeartHandshake,
  MessageSquareText,
  Send,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
} from 'lucide-react';

const WHY_CHOOSE_FEATURES = [
  {
    title: 'Patient-Focused Service',
    description:
      'Attentive, respectful care for every patient visiting our Rahuri Factory facility.',
    icon: HeartHandshake,
  },
  {
    title: 'Careful Sample Handling',
    description:
      'Barcoded vials and double-checked patient details at every step of collection.',
    icon: ShieldCheck,
  },
  {
    title: 'Hygiene and Safety',
    description:
      'Single-use vacuum-sealed consumables, sanitized surfaces, and compliant disposal.',
    icon: Sparkles,
  },
  {
    title: 'Convenient Report Delivery',
    description:
      'Prompt digital report delivery via WhatsApp or Email alongside printed copies.',
    icon: Send,
  },
  {
    title: 'Clear Communication',
    description:
      'Transparent guidance on preparation, turnaround times, and test enquiries.',
    icon: MessageSquareText,
  },
] as const;

const SAFETY_CARDS = [
  {
    title: 'Single-Use Consumables',
    description:
      'Every needle, syringe, and collection tube is single-use and vacuum-sealed.',
    image: '/images/safety-consumables.jpg',
    alt: 'Sterile single-use blood collection needles, syringes, and sealed tubes on a clinical tray',
  },
  {
    title: 'Sterilized Environment',
    description:
      'Our collection area is sanitized regularly with UV sterilization used for equipment.',
    image: '/images/safety-sterilized.jpg',
    alt: 'Clean sterilized pathology sample collection station with sanitized countertops',
  },
  {
    title: 'Bio-Medical Waste',
    description:
      'Compliant waste disposal systems to prevent environmental or biological hazards.',
    image: '/images/safety-biowaste.jpg',
    alt: 'Compliant medical bio-waste and sharps disposal containers in laboratory corner',
  },
] as const;

const COLLECTION_STEPS = [
  {
    title: 'Correct Labeling',
    description: 'Barcoded vials to prevent mixing of samples.',
    icon: Barcode,
  },
  {
    title: 'Double Verification',
    description: 'Manual check of patient details before collection.',
    icon: CheckCheck,
  },
  {
    title: 'Safe Transport',
    description: 'Samples stored and handled at optimal temperatures.',
    icon: ThermometerSnowflake,
  },
] as const;

const REPORTING_CARDS = [
  {
    badge: 'Routine Tests',
    title: 'Same Day Delivery',
    subtitle: 'For Routine Blood & Urine Tests',
    description:
      'Most routine hematology, biochemistry, diabetes, thyroid, and routine urine reports are completed within 24 hours.',
    image: '/images/report-sameday.jpg',
    alt: 'Automated clinical blood analyzer used for same-day routine test reporting',
  },
  {
    badge: 'Microbiology',
    title: 'Up to 72 Hours',
    subtitle: 'For Culture & Sensitivity Tests',
    description:
      'Microbiological culture and antibiotic sensitivity panels require incubation time and are delivered within 72 hours.',
    image: '/images/report-72hr.jpg',
    alt: 'Microbiology culture plates and optical microscope for culture and sensitivity testing',
  },
] as const;

export const WhyChooseUs: React.FC = () => {
  return (
    <div className="bg-white">
      {/* 1. Why Choose Shiv (Ghadge) Diagnosis Lab (Compact horizontal cards on mobile, full grid on sm+) */}
      <section className="border-t border-[#E6EAF0] bg-[#F7F9FC] py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
              Our Commitment
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#172B3A] sm:mt-2 sm:text-4xl">
              Why Choose Shiv (Ghadge) Diagnosis Lab?
            </h2>
            <p className="mt-2 text-sm text-[#526071] sm:mt-3 sm:text-base">
              Consistent pathology practices focused on patient comfort, careful sample protocols, and timely reporting.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
            {WHY_CHOOSE_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group flex items-start gap-3.5 rounded-2xl border border-[#E6EAF0] bg-white p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4512A]/45 hover:shadow-xs sm:block sm:p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4F8] text-[#172B3A] transition-colors group-hover:bg-[#FFF3EE] group-hover:text-[#F4512A] sm:h-12 sm:w-12">
                    <Icon size={20} className="sm:h-[22px] sm:w-[22px]" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#172B3A] sm:mt-4 sm:text-base">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#526071] sm:mt-2 sm:text-sm">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Safety First (Compact horizontal cards on mobile, full grid cards on sm+) */}
      <section id="safety" className="bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
              Clinical Hygiene Standards
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#172B3A] sm:mt-2 sm:text-4xl">
              Safety First
            </h2>
            <p className="mt-2 text-sm text-[#526071] sm:mt-3 sm:text-base">
              We follow strict bio-safety and sterilization protocols at every collection station.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {SAFETY_CARDS.map((card) => (
              <article
                key={card.title}
                className="group grid grid-cols-[108px_1fr] overflow-hidden rounded-2xl border border-[#E6EAF0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F4512A]/45 hover:shadow-sm sm:block"
              >
                <div className="h-full overflow-hidden bg-[#EFF4F8] sm:h-auto">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full min-h-[104px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-[16/10] sm:min-h-0"
                  />
                </div>
                <div className="flex flex-col justify-center p-3.5 sm:block sm:p-6">
                  <h3 className="text-sm font-bold text-[#172B3A] sm:text-lg">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#526071] sm:mt-2 sm:text-sm">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Sample Collection & Handling (Compact on mobile, full two-column on lg+) */}
      <section className="border-y border-[#E6EAF0] bg-[#EFF4F8]/60 py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-2xl border border-[#E6EAF0] bg-white shadow-xs sm:rounded-3xl">
                <img
                  src="/images/sample-collection.jpg"
                  alt="Barcoded blood and urine sample vials beside a temperature-controlled sample transport container"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-[4/3]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
                Traceability &amp; Integrity
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#172B3A] sm:mt-2 sm:text-4xl">
                Sample Collection &amp; Handling
              </h2>
              <p className="mt-2 text-sm text-[#526071] sm:mt-3 sm:text-base">
                Every blood and urine specimen follows a structured verification workflow from collection to analysis.
              </p>

              <div className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3.5">
                {COLLECTION_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="flex items-start gap-3 rounded-2xl border border-[#E6EAF0] bg-white p-3 transition-colors hover:border-[#F4512A]/45 sm:gap-4 sm:p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#F4512A] sm:h-11 sm:w-11">
                        <Icon size={18} className="sm:h-5 sm:w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#172B3A] sm:text-base">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#526071] sm:text-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Smart Reporting Turnaround Cards (Compact horizontal cards on mobile, full cards on sm+) */}
      <section className="bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#F4512A] uppercase">
                Digital &amp; Printed Reports
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#172B3A] sm:mt-2 sm:text-4xl">
                Smart Reporting
              </h2>
              <p className="mt-2 text-sm text-[#526071] sm:mt-3 sm:text-base">
                Receive your laboratory reports conveniently via WhatsApp or Email, or collect printed copies directly at our desk.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-10 sm:gap-6 md:grid-cols-2">
            {REPORTING_CARDS.map((card) => (
              <article
                key={card.title}
                className="group grid grid-cols-[112px_1fr] overflow-hidden rounded-2xl border border-[#E6EAF0] bg-[#F7F9FC] transition-all duration-200 hover:border-[#F4512A]/45 hover:shadow-sm sm:grid-cols-12"
              >
                <div className="h-full overflow-hidden bg-white sm:col-span-5">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full min-h-[124px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:min-h-[210px]"
                  />
                </div>

                <div className="flex flex-col justify-center p-3.5 sm:col-span-7 sm:p-6">
                  <div className="inline-flex w-fit items-center gap-1 rounded-full bg-[#FFF3EE] px-2.5 py-0.5 text-[10px] font-bold text-[#F4512A] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs">
                    <Clock size={12} className="sm:h-[13px] sm:w-[13px]" aria-hidden="true" />
                    <span>{card.badge}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#172B3A] sm:mt-3 sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#F4512A] sm:text-sm">
                    {card.subtitle}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#526071] sm:mt-2.5 sm:text-sm">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
