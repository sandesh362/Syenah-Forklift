export type EnquiryType = 'product' | 'rental' | 'spare-parts' | 'maintenance' | 'installation' | 'customized-solution' | 'service' | 'general';

export interface EnquiryPayload {
  type: EnquiryType;
  fullName: string;
  businessEmail: string;
  phone: string;
  companyName: string;
  country: string;
  state: string;
  city: string;
  category: string;
  productModel?: string;
  quantity?: string;
  rentalDuration?: string;
  ratedCapacity?: string;
  liftingHeight?: string;
  timeframe?: string;
  requirements: string;
  consent: boolean;
  sourcePath: string;
}
