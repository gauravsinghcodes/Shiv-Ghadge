export type MedicalIconKey =
  | 'cbc'
  | 'diabetes'
  | 'thyroid'
  | 'liver'
  | 'kidney'
  | 'heart'
  | 'vitamin'
  | 'fever'
  | 'allergy'
  | 'urine'
  | 'hormonal'
  | 'general';

export type TestCategory =
  | 'Fever & Infection'
  | 'Diabetes'
  | 'Kidney Function'
  | 'Liver Function'
  | 'Thyroid'
  | 'Heart & Lipid Profile'
  | 'Vitamin Profile'
  | 'Allergy'
  | 'Hormonal Tests'
  | 'General Health Checkup'
  | 'Urine Analysis';

export type SampleType = 'Blood' | 'Urine' | 'Blood & Urine';

export interface DiagnosticTest {
  id: string;
  name: string;
  category: TestCategory;
  sampleType: SampleType;
  iconKey: MedicalIconKey;
  shortDescription: string;
  includedTests: string[];
  turnaroundTime: string;
  preparation: string;
  /** Keep null until the laboratory confirms and approves published pricing. */
  approvedPriceInr: number | null;
  note?: string;
}

export interface CategoryTile {
  id: string;
  label: string;
  category: TestCategory;
  iconKey: MedicalIconKey;
  sampleHint: SampleType;
}

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'cat-fever',
    label: 'Fever & Infection',
    category: 'Fever & Infection',
    iconKey: 'fever',
    sampleHint: 'Blood',
  },
  {
    id: 'cat-diabetes',
    label: 'Diabetes',
    category: 'Diabetes',
    iconKey: 'diabetes',
    sampleHint: 'Blood & Urine',
  },
  {
    id: 'cat-thyroid',
    label: 'Thyroid',
    category: 'Thyroid',
    iconKey: 'thyroid',
    sampleHint: 'Blood',
  },
  {
    id: 'cat-liver',
    label: 'Liver Function',
    category: 'Liver Function',
    iconKey: 'liver',
    sampleHint: 'Blood',
  },
  {
    id: 'cat-kidney',
    label: 'Kidney Function',
    category: 'Kidney Function',
    iconKey: 'kidney',
    sampleHint: 'Blood & Urine',
  },
  {
    id: 'cat-heart',
    label: 'Heart & Lipid Profile',
    category: 'Heart & Lipid Profile',
    iconKey: 'heart',
    sampleHint: 'Blood',
  },
  {
    id: 'cat-vitamin',
    label: 'Vitamin Profile',
    category: 'Vitamin Profile',
    iconKey: 'vitamin',
    sampleHint: 'Blood',
  },
  {
    id: 'cat-allergy',
    label: 'Allergy',
    category: 'Allergy',
    iconKey: 'allergy',
    sampleHint: 'Blood',
  },
  {
    id: 'cat-hormonal',
    label: 'Hormonal Tests',
    category: 'Hormonal Tests',
    iconKey: 'hormonal',
    sampleHint: 'Blood',
  },
  {
    id: 'cat-urine',
    label: 'Urine Analysis',
    category: 'Urine Analysis',
    iconKey: 'urine',
    sampleHint: 'Urine',
  },
  {
    id: 'cat-general',
    label: 'Screening Markers',
    category: 'General Health Checkup',
    iconKey: 'general',
    sampleHint: 'Blood',
  },
];

export const DIAGNOSTIC_TESTS: DiagnosticTest[] = [
  // Blood Analysis Panels (verified from shivghadgelab.in)
  {
    id: 'fever',
    name: 'Fever & Infection Panel',
    category: 'Fever & Infection',
    sampleType: 'Blood',
    iconKey: 'fever',
    shortDescription:
      'Blood evaluation covering CBC, inflammatory markers, typhoid, dengue, and malaria screening.',
    includedTests: [
      'Complete Blood Count (CBC)',
      'ESR',
      'CRP',
      'Widal Test',
      'Dengue (NS1, IgG, IgM)',
      'Malaria Blood Test',
    ],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'No special fasting is typically required. Confirm timing and medication notes with the laboratory or your clinician.',
    approvedPriceInr: null,
  },
  {
    id: 'diabetes',
    name: 'Diabetes Blood & Urine Panel',
    category: 'Diabetes',
    sampleType: 'Blood & Urine',
    iconKey: 'diabetes',
    shortDescription:
      'Blood glucose, HbA1c, and urine sugar/ketone screening for diabetes monitoring.',
    includedTests: [
      'Fasting Blood Sugar',
      'Post Prandial Blood Sugar',
      'HbA1c',
      'Urine Sugar',
      'Urine Ketone Bodies',
    ],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'Fasting Blood Sugar generally requires 8–12 hours of overnight fasting (plain water allowed); Post Prandial is collected 2 hours after a meal. Confirm exact requirements with the lab.',
    approvedPriceInr: null,
  },
  {
    id: 'kidneys',
    name: 'Kidney Function Panel (KFT)',
    category: 'Kidney Function',
    sampleType: 'Blood & Urine',
    iconKey: 'kidney',
    shortDescription:
      'Renal markers combining blood urea, creatinine, uric acid, and urine albumin checks.',
    includedTests: [
      'Blood Urea',
      'Serum Creatinine',
      'Uric Acid',
      'Urine Routine Examination',
      'Urine Albumin',
    ],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'Preparation requirements vary by test; please confirm hydration or fasting guidance with the laboratory or your prescribing clinician.',
    approvedPriceInr: null,
  },
  {
    id: 'liver',
    name: 'Liver Function Panel (LFT)',
    category: 'Liver Function',
    sampleType: 'Blood',
    iconKey: 'liver',
    shortDescription:
      'Hepatic enzyme, bilirubin, and protein assessment to evaluate liver health.',
    includedTests: [
      'SGOT (AST)',
      'SGPT (ALT)',
      'Bilirubin',
      'Alkaline Phosphatase',
      'Total Protein',
    ],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'Usually does not require strict fasting, though morning sample collection may be advised. Confirm with the laboratory beforehand.',
    approvedPriceInr: null,
  },
  {
    id: 'thyroid',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Thyroid',
    sampleType: 'Blood',
    iconKey: 'thyroid',
    shortDescription:
      'Essential thyroid hormone panel measuring T3, T4, and Thyroid Stimulating Hormone.',
    includedTests: ['T3', 'T4', 'TSH'],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'Inform the laboratory if you take thyroid medication, as clinicians often advise drawing the sample before the morning dose.',
    approvedPriceInr: null,
  },
  {
    id: 'heart',
    name: 'Heart Check & Lipid Panel',
    category: 'Heart & Lipid Profile',
    sampleType: 'Blood',
    iconKey: 'heart',
    shortDescription:
      'Cardiovascular blood panel including Lipid Profile, CPK-MB, Troponin-I, and CRP.',
    includedTests: ['Lipid Profile', 'CPK-MB', 'Troponin-I', 'CRP'],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'Lipid Profile testing often requires 9–12 hours of fasting. Confirm specific preparation instructions with the laboratory or clinician.',
    approvedPriceInr: null,
  },
  {
    id: 'vitamin',
    name: 'Vitamin & Calcium Profile',
    category: 'Vitamin Profile',
    sampleType: 'Blood',
    iconKey: 'vitamin',
    shortDescription:
      'Key nutritional deficiency check for Vitamin D, Vitamin B12, and Calcium levels.',
    includedTests: ['Vitamin D', 'Vitamin B12', 'Calcium'],
    turnaroundTime: 'Within 24 hours',
    preparation:
      'No special fasting is generally needed unless bundled with other fasting tests. Confirm with the lab if taking supplements.',
    approvedPriceInr: null,
  },
  {
    id: 'allergy',
    name: 'Allergy Screening Panel',
    category: 'Allergy',
    sampleType: 'Blood',
    iconKey: 'allergy',
    shortDescription:
      'Blood tests for eosinophil count, Total IgE, and complete blood count assessment.',
    includedTests: ['Absolute Eosinophil Count', 'Total IgE', 'CBC'],
    turnaroundTime: 'Within 24 hours',
    preparation:
      'No fasting required. Consult the laboratory or your clinician regarding any ongoing anti-allergy medications.',
    approvedPriceInr: null,
  },
  {
    id: 'infertility',
    name: 'Hormonal & Fertility Panel',
    category: 'Hormonal Tests',
    sampleType: 'Blood',
    iconKey: 'hormonal',
    shortDescription:
      'Reproductive hormone evaluation including LH, FSH, Prolactin, Testosterone/Estrogen, and TSH.',
    includedTests: ['LH', 'FSH', 'Prolactin', 'Testosterone / Estrogen', 'TSH'],
    turnaroundTime: 'Within 24 hours',
    preparation:
      'Timing of sample collection (e.g., morning hours or specific cycle days) may depend on your doctor’s advice. Please confirm before visiting.',
    approvedPriceInr: null,
  },
  {
    id: 'cancer',
    name: 'Screening Markers Panel',
    category: 'General Health Checkup',
    sampleType: 'Blood',
    iconKey: 'general',
    shortDescription:
      'Tumor marker blood screening tests including PSA, CA-125, CEA, and AFP.',
    includedTests: ['PSA', 'CA-125', 'CEA', 'AFP'],
    turnaroundTime: 'Within 24 hours',
    preparation:
      'Screening markers only. Should be requested and interpreted in consultation with a qualified physician.',
    approvedPriceInr: null,
    note: 'Screening markers only',
  },

  // Urine Analysis Panels (verified from shivghadgelab.in)
  {
    id: 'u-routine',
    name: 'Urine Routine Examination',
    category: 'Urine Analysis',
    sampleType: 'Urine',
    iconKey: 'urine',
    shortDescription:
      'Standard physical and chemical urinalysis checking pH, gravity, protein, sugar, and bile.',
    includedTests: [
      'Color & Appearance',
      'pH Level',
      'Specific Gravity',
      'Protein / Albumin',
      'Sugar / Glucose',
      'Bile Salts & Bile Pigments',
    ],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'A clean-catch midstream sample in a sterile container is preferred (often first morning sample). Confirm instructions at the lab.',
    approvedPriceInr: null,
  },
  {
    id: 'u-micro',
    name: 'Urine Microscopy',
    category: 'Urine Analysis',
    sampleType: 'Urine',
    iconKey: 'urine',
    shortDescription:
      'Microscopic sediment analysis for pus cells, RBCs, epithelial cells, casts, and crystals.',
    includedTests: [
      'Pus Cells',
      'Red Blood Cells',
      'Epithelial Cells',
      'Casts',
      'Crystals',
      'Bacteria & Yeast',
    ],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'Collect a fresh midstream urine sample in a clean, sterile lab-provided container and submit promptly.',
    approvedPriceInr: null,
  },
  {
    id: 'u-sugar',
    name: 'Urine Sugar & Ketones',
    category: 'Urine Analysis',
    sampleType: 'Urine',
    iconKey: 'diabetes',
    shortDescription:
      'Focused urine screening for glucose, ketone bodies, and microalbumin check.',
    includedTests: [
      'Urine Glucose (Qualitative)',
      'Urine Ketone Bodies',
      'Microalbumin Check',
    ],
    turnaroundTime: 'Within 24 hours (Same-day routine reporting)',
    preparation:
      'Follow your clinician’s guidance on sample timing (fasting or post-meal urine sample depending on test order).',
    approvedPriceInr: null,
  },
  {
    id: 'u-culture',
    name: 'Urine Culture & Sensitivity',
    category: 'Urine Analysis',
    sampleType: 'Urine',
    iconKey: 'urine',
    shortDescription:
      'Microbiological bacterial culture, colony count, and antibiotic sensitivity testing.',
    includedTests: [
      'Bacterial Culture',
      'Antibiotic Sensitivity',
      'Colony Count',
    ],
    turnaroundTime: 'Up to 72 hours',
    preparation:
      'Collect a sterile midstream sample before starting antibiotics whenever possible. Confirm specific instructions with the lab.',
    approvedPriceInr: null,
  },
  {
    id: 'u-protein',
    name: 'Urine Protein Analysis',
    category: 'Urine Analysis',
    sampleType: 'Urine',
    iconKey: 'kidney',
    shortDescription:
      'Quantitative urine protein evaluation including albumin, microalbumin, and protein/creatinine ratio.',
    includedTests: [
      'Total Protein',
      'Albumin',
      'Microalbumin',
      'Protein/Creatinine Ratio',
    ],
    turnaroundTime: 'Within 24 hours',
    preparation:
      'Confirm with the laboratory whether a spot sample or timed urine collection is required for your clinician’s request.',
    approvedPriceInr: null,
  },
];
