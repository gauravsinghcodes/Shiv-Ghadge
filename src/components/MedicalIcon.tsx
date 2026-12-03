import React from 'react';
import {
  Activity,
  ClipboardPlus,
  Droplet,
  FlaskConical,
  HeartPulse,
  Pill,
  Shield,
  Thermometer,
} from 'lucide-react';
import type { MedicalIconKey } from '../data/tests';

interface MedicalIconProps {
  iconKey: MedicalIconKey;
  size?: number;
  className?: string;
}

/**
 * Unified diagnostic icon system:
 * Uses Lucide React icons for standard medical symbols and clean uniform-stroke
 * custom SVGs only where specialized anatomical/molecular shapes are needed.
 */
export const MedicalIcon: React.FC<MedicalIconProps> = ({
  iconKey,
  size = 24,
  className = '',
}) => {
  const stroke = 1.8;

  switch (iconKey) {
    case 'cbc':
      return <Droplet size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
    case 'diabetes':
      return <Activity size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
    case 'thyroid':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Butterfly-shaped thyroid gland & medical indicator */}
          <path d="M9.5 6.5C7 5 4.5 7.2 4.5 11.2c0 3.5 2 6.3 4.2 6.3 1.4 0 2.3-1.2 2.3-3.2V9.5c0-1.6-.6-2.5-1.5-3Z" />
          <path d="M14.5 6.5C17 5 19.5 7.2 19.5 11.2c0 3.5-2 6.3-4.2 6.3-1.4 0-2.3-1.2-2.3-3.2V9.5c0-1.6.6-2.5 1.5-3Z" />
          <path d="M11 12h2" />
          <path d="M12 4v16" opacity="0.45" />
        </svg>
      );
    case 'liver':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Clean anatomical liver silhouette */}
          <path d="M4.5 9.2C4.5 6.8 6.8 5.5 10.5 5.5c4.8 0 9.5 1.2 9.5 4.3 0 2.6-2.5 4.4-5.8 5-2.6.5-4.4 2.4-6.4 3.4-2 .9-3.3-.6-3.3-3V9.2Z" />
          <path d="M11 5.8v5.5" />
          <path d="M14.5 14.8c0 1.4-1 2.4-2 2.4" />
        </svg>
      );
    case 'kidney':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Paired kidneys */}
          <path d="M7.8 5.5C5.2 5.5 3.5 8 3.5 11.5c0 3.5 1.8 6 4.3 6 1.5 0 2.4-1 2.4-2.5 0-1.2-.8-1.9-.8-3.5s.8-2.3.8-3.5c0-1.5-.9-2.5-2.4-2.5Z" />
          <path d="M16.2 5.5c2.6 0 4.3 2.5 4.3 6 0 3.5-1.8 6-4.3 6-1.5 0-2.4-1-2.4-2.5 0-1.2.8-1.9.8-3.5s-.8-2.3-.8-3.5c0-1.5.9-2.5 2.4-2.5Z" />
          <path d="M10.2 12h3.6" />
        </svg>
      );
    case 'heart':
      return <HeartPulse size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
    case 'vitamin':
      return <Pill size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
    case 'fever':
      return <Thermometer size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
    case 'allergy':
      return <Shield size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
    case 'urine':
      return <FlaskConical size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
    case 'hormonal':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          {/* Molecular ring structure */}
          <polygon points="12 4 17 7 17 13 12 16 7 13 7 7 12 4" />
          <circle cx="12" cy="10" r="2" />
          <path d="M17 7l3-1.5" />
          <path d="M7 13l-3 1.5" />
          <path d="M12 16v4" />
        </svg>
      );
    case 'general':
    default:
      return <ClipboardPlus size={size} strokeWidth={stroke} className={className} aria-hidden="true" />;
  }
};
