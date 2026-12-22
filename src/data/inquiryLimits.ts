// Validation limits synchronized verbatim with firebase-blueprint.json & firestore.rules
export const INQUIRY_LIMITS = {
  businessName: { min: 2, max: 120 },
  ownerName: { min: 2, max: 100 },
  mobileNumber: { min: 7, max: 20, pattern: /^[0-9+\-\s()]{7,20}$/ },
  notes: { max: 600 },
  adminNotes: { max: 600 },
} as const;

export type InquiryServiceType = 'website' | 'marketing_game' | 'both';
export type InquiryStatus = 'new' | 'contacted' | 'in_progress' | 'completed';

export interface BusinessInquiryRecord {
  id: string;
  businessName: string;
  ownerName: string;
  mobileNumber: string;
  email?: string;
  address?: string;
  serviceType: InquiryServiceType;
  notes: string;
  adminNotes?: string;
  status: InquiryStatus;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}
