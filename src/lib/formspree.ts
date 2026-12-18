import type { EnquiryPayload } from './enquiry';
import { productCategories, services } from '../data/catalog';

const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

function isFormspreeEndpoint(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'formspree.io' && /^\/f\/[\w-]+$/.test(url.pathname);
  } catch {
    return false;
  }
}

function optional(value: string | undefined): string | undefined {
  return value || undefined;
}

/** Sends a readable, complete enquiry to the Formspree form configured for this site. */
export async function submitEnquiry(payload: EnquiryPayload): Promise<void> {
  if (!isFormspreeEndpoint(formspreeEndpoint)) {
    throw new Error('Email submission is not configured. Please use WhatsApp or contact the business directly.');
  }

  const categoryName = productCategories.find((item) => item.id === payload.category)?.name
    ?? services.find((item) => item.id === payload.category)?.name
    ?? payload.category;
  let response: Response;
  try {
    response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        _subject: `Website enquiry: ${payload.type}`,
        'Full name': payload.fullName,
        'Business email': payload.businessEmail,
        'Phone number': payload.phone,
        'Company name': payload.companyName,
        Country: optional(payload.country),
        'State / province': optional(payload.state),
        City: optional(payload.city),
        'Product or service category': optional(categoryName),
        'Product model': optional(payload.productModel),
        'Quantity or fleet size': optional(payload.quantity),
        'Rental duration': optional(payload.rentalDuration),
        'Rated capacity': optional(payload.ratedCapacity),
        'Lifting height': optional(payload.liftingHeight),
        'Enquiry timeframe': optional(payload.timeframe),
        'Requirements or message': payload.requirements,
        'Enquiry type': payload.type,
        'Source page': payload.sourcePath,
      }),
    });
  } catch {
    throw new Error('We could not submit your enquiry. Please check your connection and try again.');
  }

  if (response.ok) return;

  let message = 'We could not submit your enquiry. Please try again or contact the business directly.';
  try {
    const body = await response.json() as { errors?: Array<{ message?: string }> };
    const details = body.errors?.map((error) => error.message).filter(Boolean).join(' ');
    if (details) message = details;
  } catch {
    // A non-JSON response still receives a safe, actionable error message.
  }
  throw new Error(message);
}
