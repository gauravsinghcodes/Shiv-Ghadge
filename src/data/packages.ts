import type { MedicalIconKey } from './tests';

export interface HealthPackage {
  id: string;
  name: string;
  category:
    | 'Basic Health Checkup'
    | 'Full Body Health Checkup'
    | 'Diabetes Profile'
    | 'Thyroid Profile'
    | 'Senior Citizen Health Checkup'
    | "Men's Health Package"
    | "Women's Health Package";
  audience: 'general' | 'men' | 'women';
  iconKey: MedicalIconKey;
  shortDescription: string;
  includedPanels: string[];
  preparation: string;
  turnaroundTime: string;
  /** Keep null until confirmed and approved by the laboratory owner. */
  approvedPriceInr: number | null;
}

export interface GenderScreeningOption {
  id: string;
  title: string;
  categoryLabel: string;
  iconKey: MedicalIconKey;
  shortDescription: string;
  verifiedTestsIncluded: string[];
  preparation: string;
  approvedPriceInr: number | null;
}

export const MENS_HEALTH_OPTIONS: GenderScreeningOption[] = [
  {
    id: 'men-general',
    title: 'General & CBC Screening',
    categoryLabel: 'General Health Checkup',
    iconKey: 'cbc',
    shortDescription:
      'Baseline blood and urine evaluation covering Complete Blood Count, ESR, CRP, and routine urinalysis.',
    verifiedTestsIncluded: [
      'Complete Blood Count (CBC)',
      'ESR & CRP',
      'Urine Routine Examination',
    ],
    preparation: 'Confirm with the laboratory whether morning collection is advised.',
    approvedPriceInr: null,
  },
  {
    id: 'men-diabetes',
    title: 'Diabetes Screening',
    categoryLabel: 'Diabetes Screening',
    iconKey: 'diabetes',
    shortDescription:
      'Blood glucose and HbA1c assessment for monitoring blood sugar levels.',
    verifiedTestsIncluded: [
      'Fasting Blood Sugar',
      'Post Prandial Blood Sugar',
      'HbA1c',
      'Urine Sugar & Ketone Bodies',
    ],
    preparation: 'Fasting Blood Sugar typically requires 8–12 hours of overnight fasting.',
    approvedPriceInr: null,
  },
  {
    id: 'men-heart',
    title: 'Heart & Lipid Profile',
    categoryLabel: 'Heart Health',
    iconKey: 'heart',
    shortDescription:
      'Cardiovascular blood markers to support routine lipid and cardiac risk evaluation.',
    verifiedTestsIncluded: ['Lipid Profile', 'CPK-MB', 'Troponin-I', 'CRP'],
    preparation: 'Lipid Profile often requires 9–12 hours overnight fasting; confirm with lab.',
    approvedPriceInr: null,
  },
  {
    id: 'men-thyroid',
    title: 'Thyroid Profile',
    categoryLabel: 'Thyroid Profile',
    iconKey: 'thyroid',
    shortDescription: 'Measurement of T3, T4, and TSH thyroid hormone levels.',
    verifiedTestsIncluded: ['T3', 'T4', 'TSH'],
    preparation: 'Confirm timing with lab if taking thyroid medication.',
    approvedPriceInr: null,
  },
  {
    id: 'men-kidney',
    title: 'Kidney Function (KFT)',
    categoryLabel: 'Kidney Function',
    iconKey: 'kidney',
    shortDescription: 'Blood and urine markers assessing renal filtration and uric acid.',
    verifiedTestsIncluded: [
      'Blood Urea',
      'Serum Creatinine',
      'Uric Acid',
      'Urine Routine & Albumin',
    ],
    preparation: 'No special fasting generally required unless combined with other tests.',
    approvedPriceInr: null,
  },
  {
    id: 'men-liver',
    title: 'Liver Function (LFT)',
    categoryLabel: 'Liver Function',
    iconKey: 'liver',
    shortDescription: 'Hepatic enzyme and bilirubin panel evaluating liver markers.',
    verifiedTestsIncluded: [
      'SGOT (AST)',
      'SGPT (ALT)',
      'Bilirubin',
      'Alkaline Phosphatase',
      'Total Protein',
    ],
    preparation: 'Confirm preparation instructions with the lab or clinician.',
    approvedPriceInr: null,
  },
  {
    id: 'men-vitamin',
    title: 'Vitamin & Bone Profile',
    categoryLabel: 'Vitamin Profile',
    iconKey: 'vitamin',
    shortDescription: 'Assessment of Vitamin D, Vitamin B12, and Calcium levels.',
    verifiedTestsIncluded: ['Vitamin D', 'Vitamin B12', 'Calcium'],
    preparation: 'Inform the lab about any vitamin supplements.',
    approvedPriceInr: null,
  },
  {
    id: 'men-hormone-psa',
    title: 'Male Hormone & PSA Markers',
    categoryLabel: 'Targeted Screening',
    iconKey: 'hormonal',
    shortDescription:
      'Hormonal and screening markers including Testosterone and PSA as advised by your doctor.',
    verifiedTestsIncluded: ['Testosterone', 'PSA (Screening marker)', 'LH & FSH'],
    preparation: 'Screening markers only; consult your clinician for test selection and timing.',
    approvedPriceInr: null,
  },
];

export const WOMENS_HEALTH_OPTIONS: GenderScreeningOption[] = [
  {
    id: 'women-general',
    title: 'General & Anaemia Screening',
    categoryLabel: 'General & Anaemia Screening',
    iconKey: 'cbc',
    shortDescription:
      'Complete Blood Count (CBC) and routine urine evaluation to check hemoglobin and baseline health.',
    verifiedTestsIncluded: [
      'Complete Blood Count (CBC)',
      'ESR',
      'Urine Routine Examination',
    ],
    preparation: 'No special fasting generally required; confirm with the laboratory.',
    approvedPriceInr: null,
  },
  {
    id: 'women-thyroid',
    title: 'Thyroid Profile',
    categoryLabel: 'Thyroid Profile',
    iconKey: 'thyroid',
    shortDescription:
      'Thyroid hormone testing (T3, T4, TSH) frequently advised for metabolic and hormonal evaluation.',
    verifiedTestsIncluded: ['T3', 'T4', 'TSH'],
    preparation: 'Confirm timing with lab if currently on thyroid medication.',
    approvedPriceInr: null,
  },
  {
    id: 'women-hormonal',
    title: 'Hormonal & Fertility Panel',
    categoryLabel: 'Hormonal Testing',
    iconKey: 'hormonal',
    shortDescription:
      'Reproductive hormone evaluation including LH, FSH, Prolactin, Estrogen, and TSH.',
    verifiedTestsIncluded: ['LH', 'FSH', 'Prolactin', 'Estrogen', 'TSH'],
    preparation:
      'Sample timing may depend on cycle day or morning schedule; confirm with your clinician.',
    approvedPriceInr: null,
  },
  {
    id: 'women-vitamin',
    title: 'Vitamin & Calcium Profile',
    categoryLabel: 'Vitamin Profile',
    iconKey: 'vitamin',
    shortDescription:
      'Screening for Vitamin D, Vitamin B12, and Calcium to support nutritional assessment.',
    verifiedTestsIncluded: ['Vitamin D', 'Vitamin B12', 'Calcium'],
    preparation: 'Inform the laboratory if taking calcium or vitamin supplements.',
    approvedPriceInr: null,
  },
  {
    id: 'women-diabetes',
    title: 'Diabetes Screening',
    categoryLabel: 'Diabetes Screening',
    iconKey: 'diabetes',
    shortDescription:
      'Fasting, post-meal glucose, HbA1c, and urine sugar evaluation.',
    verifiedTestsIncluded: [
      'Fasting Blood Sugar',
      'Post Prandial Blood Sugar',
      'HbA1c',
      'Urine Sugar & Ketones',
    ],
    preparation: 'Fasting Blood Sugar typically requires 8–12 hours of overnight fasting.',
    approvedPriceInr: null,
  },
  {
    id: 'women-kidney',
    title: 'Kidney & UTI Screening',
    categoryLabel: 'Kidney Function',
    iconKey: 'kidney',
    shortDescription:
      'Renal markers alongside Urine Routine & Culture testing when clinically indicated.',
    verifiedTestsIncluded: [
      'Blood Urea & Serum Creatinine',
      'Uric Acid',
      'Urine Routine & Microscopy',
      'Urine Culture & Sensitivity (when ordered)',
    ],
    preparation: 'Sterile midstream urine sample preferred for urine examination/culture.',
    approvedPriceInr: null,
  },
  {
    id: 'women-liver',
    title: 'Liver Function (LFT)',
    categoryLabel: 'Liver Function',
    iconKey: 'liver',
    shortDescription:
      'Hepatic enzymes, bilirubin, and total protein evaluation.',
    verifiedTestsIncluded: [
      'SGOT (AST)',
      'SGPT (ALT)',
      'Bilirubin',
      'Alkaline Phosphatase',
      'Total Protein',
    ],
    preparation: 'Confirm any fasting instructions with the lab or clinician.',
    approvedPriceInr: null,
  },
  {
    id: 'women-ca125',
    title: 'Women’s Screening Markers',
    categoryLabel: 'Screening Markers',
    iconKey: 'general',
    shortDescription:
      'Screening marker testing such as CA-125 and CEA when advised by a physician.',
    verifiedTestsIncluded: ['CA-125 (Screening marker)', 'CEA'],
    preparation: 'Screening markers only; test selection should be guided by your clinician.',
    approvedPriceInr: null,
  },
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'pkg-basic',
    name: 'Basic Blood & Urine Screening',
    category: 'Basic Health Checkup',
    audience: 'general',
    iconKey: 'cbc',
    shortDescription:
      'Essential baseline blood count, blood sugar, and routine urine testing offered at our lab.',
    includedPanels: [
      'Complete Blood Count (CBC)',
      'Fasting / Random Blood Sugar',
      'Urine Routine Examination',
      'Urine Microscopy',
    ],
    preparation: 'Confirm fasting requirement with the laboratory before sample collection.',
    turnaroundTime: 'Within 24 hours (Same-day routine)',
    approvedPriceInr: null,
  },
  {
    id: 'pkg-diabetes',
    name: 'Diabetes Care Profile',
    category: 'Diabetes Profile',
    audience: 'general',
    iconKey: 'diabetes',
    shortDescription:
      'Comprehensive blood and urine glucose assessment for routine diabetes screening and follow-up.',
    includedPanels: [
      'Fasting Blood Sugar',
      'Post Prandial Blood Sugar',
      'HbA1c',
      'Urine Sugar & Ketone Bodies',
      'Microalbumin Check',
    ],
    preparation: '8–12 hours overnight fasting required for Fasting Blood Sugar.',
    turnaroundTime: 'Within 24 hours',
    approvedPriceInr: null,
  },
  {
    id: 'pkg-thyroid',
    name: 'Thyroid Function Profile',
    category: 'Thyroid Profile',
    audience: 'general',
    iconKey: 'thyroid',
    shortDescription:
      'Focused thyroid panel evaluating T3, T4, and TSH hormone levels.',
    includedPanels: ['T3', 'T4', 'TSH'],
    preparation: 'Confirm medication timing with the laboratory or clinician.',
    turnaroundTime: 'Within 24 hours',
    approvedPriceInr: null,
  },
  {
    id: 'pkg-organ-wellness',
    name: 'Comprehensive Organ & Vitamin Check',
    category: 'Full Body Health Checkup',
    audience: 'general',
    iconKey: 'heart',
    shortDescription:
      'Combines our verified liver, kidney, lipid, thyroid, diabetes, and vitamin blood panels.',
    includedPanels: [
      'Complete Blood Count (CBC)',
      'Diabetes Panel (FBS, HbA1c)',
      'Liver Function (LFT) & Kidney Function (KFT)',
      'Thyroid Profile (T3, T4, TSH)',
      'Lipid Profile & CRP',
      'Vitamin D, Vitamin B12 & Calcium',
      'Urine Routine Examination',
    ],
    preparation: '8–12 hours overnight fasting typically required for Lipid & Fasting Sugar.',
    turnaroundTime: 'Within 24 hours',
    approvedPriceInr: null,
  },
  {
    id: 'pkg-senior',
    name: 'Senior Citizen Diagnostic Profile',
    category: 'Senior Citizen Health Checkup',
    audience: 'general',
    iconKey: 'kidney',
    shortDescription:
      'Organ function, diabetes, cardiac risk, vitamin, and urine evaluation tailored in consultation with a doctor.',
    includedPanels: [
      'Complete Blood Count (CBC) & ESR',
      'Blood Sugar & HbA1c',
      'Kidney Function (Urea, Creatinine, Uric Acid)',
      'Liver Function (SGOT, SGPT, Bilirubin, Protein)',
      'Lipid Profile & Thyroid (TSH)',
      'Vitamin D, Vitamin B12 & Calcium',
      'Urine Routine & Protein Analysis',
    ],
    preparation: 'Overnight fasting generally advised; confirm exact instructions with the lab.',
    turnaroundTime: 'Within 24 hours',
    approvedPriceInr: null,
  },
  {
    id: 'pkg-men',
    name: "Men's Preventive Screening Bundle",
    category: "Men's Health Package",
    audience: 'men',
    iconKey: 'general',
    shortDescription:
      'Structured combination of verified blood and urine panels supporting male preventive health checks.',
    includedPanels: [
      'CBC & Diabetes Panel (FBS, HbA1c)',
      'Lipid Profile & Heart Check Markers',
      'Liver & Kidney Function Panels',
      'Thyroid Profile (T3, T4, TSH)',
      'Vitamin D, B12 & Calcium',
      'Urine Routine Examination',
    ],
    preparation: '8–12 hours overnight fasting recommended for Lipid & Fasting Sugar.',
    turnaroundTime: 'Within 24 hours',
    approvedPriceInr: null,
  },
  {
    id: 'pkg-women',
    name: "Women's Wellness & Hormone Bundle",
    category: "Women's Health Package",
    audience: 'women',
    iconKey: 'hormonal',
    shortDescription:
      'Combines verified anaemia, thyroid, vitamin, metabolic, and hormone tests offered at the lab.',
    includedPanels: [
      'Complete Blood Count (CBC)',
      'Thyroid Profile (T3, T4, TSH)',
      'Vitamin D, Vitamin B12 & Calcium',
      'Diabetes, Liver & Kidney Panels',
      'Hormonal Panel (LH, FSH, Prolactin — as advised)',
      'Urine Routine Examination',
    ],
    preparation: 'Confirm fasting and cycle-day timing with your clinician or our lab.',
    turnaroundTime: 'Within 24 hours',
    approvedPriceInr: null,
  },
];
