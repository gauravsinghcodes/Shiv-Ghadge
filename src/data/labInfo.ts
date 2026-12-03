export const LAB_INFO = {
  brandName: 'Shiv (Ghadge) Diagnosis Lab',
  registeredName: 'Shiv(Ghadge) Clinical Computerised Laboratory',
  tagline: 'Your Health. Our Priority.',
  heroSubtext:
    'Reliable blood and urine diagnostics with a commitment to accuracy, quality, and patient care.',
  establishedYear: 1998,
  yearsExperience: '28+',
  patientsServed: '10,000+',
  totalPanels: '15',
  locationShort: 'Rahuri Factory, Ahilyanagar, Maharashtra',
  addressLine1: 'Shrirampur - Rahuri Rd, Rahuri Factory',
  addressLine2: 'Deolali Pravara, Maharashtra 413706 (Plus Code: FJ32+3W)',
  phoneDisplay: '+91 92261 39378',
  phoneHref: 'tel:+919226139378',
  whatsappNumber: '919226139378',
  whatsappBaseUrl: 'https://wa.me/919226139378',
  operatingHours: 'Open Daily: 8:00 AM – 8:00 PM',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Shiv%20(Ghadge)%20Clinical%20Laboratory%2C%20Shrirampur%20-%20Rahuri%20Rd%2C%20Rahuri%20Factory%2C%20Deolali%20Pravara%2C%20Maharashtra%20413706&t=&z=16&ie=UTF8&iwloc=B&output=embed',
  googleMapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=Shiv+%28Ghadge%29+Clinical+Laboratory+FJ32%2B3W+Rahuri+Factory+Maharashtra+413706',
  headTechnician: {
    name: 'Mr. Nitin Ghadge',
    role: 'Lab Technician & Owner',
    designation: 'Head Technician',
    photoUrl: '/images/owner-nitin-ghadge.jpeg',
    tagline: 'Accuracy with Care',
    bio: 'With 28+ years of experience in clinical pathology, Mr. Ghadge ensures every sample is handled with care and all reports are verified for accuracy.',
  },
  scopeStatement:
    'Diagnostic services are limited to the tests offered by the laboratory. Medical imaging and radiology services are not provided.',
} as const;

export function buildWhatsAppEnquiryUrl(subject?: string): string {
  const text = subject
    ? `Hello Shiv (Ghadge) Diagnosis Lab, I would like to enquire about: ${subject}.`
    : 'Hello Shiv (Ghadge) Diagnosis Lab, I would like to enquire about a diagnostic test.';
  return `${LAB_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}
