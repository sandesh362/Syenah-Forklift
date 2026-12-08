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

export type EnquiryResult =
  | { status: 'success' }
  | { status: 'not-configured' }
  | { status: 'error'; message: string };

/**
 * Integration boundary for a future server-side enquiry endpoint.
 * Do not store personal data in browser storage. The frontend must not claim receipt
 * until a backend has accepted the enquiry.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  if (import.meta.env.VITE_ENQUIRY_API_ENABLED !== 'true') {
    return { status: 'not-configured' };
  }

  try {
    const response = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      return { status: 'error', message: 'The enquiry service could not accept this request. Please try again later.' };
    }
    return { status: 'success' };
  } catch {
    return { status: 'error', message: 'A network issue prevented the request from reaching the enquiry service.' };
  }
}
