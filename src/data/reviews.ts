export interface GoogleReviewItem {
  id: string;
  reviewerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  dateLabel: string;
  text: string;
}

/**
 * Dummy preview reviews for layout demonstration.
 * Replace with owner-approved genuine patient reviews before publishing live.
 */
export const VERIFIED_GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'dummy-1',
    reviewerName: 'Sample Patient 1',
    rating: 5,
    dateLabel: 'Rahuri Factory',
    text: 'Clean laboratory environment and attentive staff. My blood sample was collected smoothly and the report arrived on time.',
  },
  {
    id: 'dummy-2',
    reviewerName: 'Sample Patient 2',
    rating: 5,
    dateLabel: 'Rahuri Factory',
    text: 'Clear instructions before testing and convenient WhatsApp report delivery. Very helpful experience for routine family checkups.',
  },
  {
    id: 'dummy-3',
    reviewerName: 'Sample Patient 3',
    rating: 5,
    dateLabel: 'Rahuri Factory',
    text: 'Well-organized sample handling and prompt service. Recommended for reliable blood and urine diagnostics in the area.',
  },
];
