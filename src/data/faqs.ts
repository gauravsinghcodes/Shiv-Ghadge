export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-types',
    question: 'What types of diagnostic tests are available?',
    answer:
      'Shiv (Ghadge) Diagnosis Lab specializes strictly in clinical blood and urine diagnostics—including Complete Blood Count (CBC), fever & infection panels, diabetes testing, thyroid profiles, liver & kidney function tests, heart & lipid checks, vitamin profiles, allergy testing, hormonal/fertility panels, screening markers, and routine/culture urine analysis. Medical imaging and radiology services (such as X-ray, ultrasound, or CT) are not provided.',
  },
  {
    id: 'faq-enquire',
    question: 'How can I enquire about a test or check pricing?',
    answer:
      'You can enquire directly by calling +91 92261 39378, messaging us on WhatsApp, or submitting the enquiry form in the Contact Us section. Our team will confirm test availability, preparation requirements, and applicable charges.',
  },
  {
    id: 'faq-fasting',
    question: 'Do I need to fast before a blood test?',
    answer:
      'Preparation requirements vary depending on the specific test. Tests such as Fasting Blood Sugar and Lipid Profile typically require 8–12 hours of overnight fasting (plain water is usually allowed), whereas many routine tests do not require fasting. Always confirm exact preparation instructions with our laboratory or your prescribing clinician prior to sample collection.',
  },
  {
    id: 'faq-reports',
    question: 'How and when can I obtain my reports?',
    answer:
      'Reports are delivered digitally via WhatsApp or Email, and physical copies can also be collected at the lab. Routine blood and urine test reports are typically available within 24 hours (same-day delivery), while microbiological Culture & Sensitivity tests take up to 72 hours.',
  },
  {
    id: 'faq-hours',
    question: 'What are the laboratory’s operating hours?',
    answer:
      'We are open daily from 8:00 AM to 8:00 PM at Shrirampur - Rahuri Rd, Rahuri Factory, Deolali Pravara, Maharashtra 413706. We recommend calling +91 92261 39378 beforehand if you plan an early morning fasting visit.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact the laboratory?',
    answer:
      'You can call us at +91 92261 39378, message us on WhatsApp using the WhatsApp button on this page, or visit us in person at Shrirampur - Rahuri Rd, Rahuri Factory, Deolali Pravara, Maharashtra 413706.',
  },
];
