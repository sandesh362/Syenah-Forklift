import { productCategories, services } from '../data/catalog';
import { siteConfig } from '../data/site';
import type { EnquiryPayload, EnquiryType } from './enquiry';

const enquiryTypeLabels: Record<EnquiryType, string> = {
  product: 'Product enquiry',
  rental: 'Equipment rental',
  'spare-parts': 'Spare parts',
  maintenance: 'Maintenance or repair',
  installation: 'Installation or commissioning',
  'customized-solution': 'Customized solution or modernization',
  service: 'Service enquiry',
  general: 'General enquiry',
};

export function normalizedMobileDigits(value: string = siteConfig.contact.mobileNumber): string | null {
  const trimmed = value.trim();
  if (!/^\+[\d\s().-]+$/.test(trimmed)) return null;
  const digits = trimmed.slice(1).replace(/\D/g, '');
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

export function getTelHref(value: string = siteConfig.contact.mobileNumber): string | null {
  const digits = normalizedMobileDigits(value);
  return digits ? `tel:+${digits}` : null;
}

/** WhatsApp Click to Chat URL. The visitor reviews and sends the draft inside WhatsApp. */
export function createWhatsAppUrl(message: string, value: string = siteConfig.contact.mobileNumber): string | null {
  const digits = normalizedMobileDigits(value);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildQuickEnquiryMessage({
  subjectType,
  subject,
  category,
  model,
}: {
  subjectType: 'product' | 'service' | 'general';
  subject: string;
  category?: string;
  model?: string;
}): string {
  const lines = [
    `Hello ${siteConfig.brandName},`,
    `I would like to ask about: ${subjectType === 'product' ? 'Product' : subjectType === 'service' ? 'Service' : 'General enquiry'}.`,
    `Subject: ${subject}`,
    category ? `Category: ${category}` : '',
    model ? `Model reference: ${model}` : '',
    'Please share more information and next steps.',
  ];
  return lines.filter(Boolean).join('\n');
}

export function buildEnquiryMessage(payload: EnquiryPayload): string {
  const categoryName = productCategories.find((item) => item.id === payload.category)?.name
    ?? services.find((item) => item.id === payload.category)?.name
    ?? payload.category;
  const location = [payload.city, payload.state, payload.country].filter(Boolean).join(', ');
  const details = [
    `Hello ${siteConfig.brandName},`,
    'I would like to make an enquiry through your website.',
    '',
    `Enquiry type: ${enquiryTypeLabels[payload.type]}`,
    categoryName ? `Product / service category: ${categoryName}` : '',
    payload.productModel ? `Model reference: ${payload.productModel}` : '',
    payload.quantity ? `Quantity / fleet size: ${payload.quantity}` : '',
    payload.rentalDuration ? `Rental duration: ${payload.rentalDuration}` : '',
    payload.ratedCapacity ? `Rated capacity needed: ${payload.ratedCapacity}` : '',
    payload.liftingHeight ? `Lift height needed: ${payload.liftingHeight}` : '',
    payload.timeframe ? `Timeframe: ${payload.timeframe}` : '',
    location ? `Location: ${location}` : '',
    '',
    `Name: ${payload.fullName}`,
    `Company: ${payload.companyName}`,
    `Business email: ${payload.businessEmail}`,
    `Mobile: ${payload.phone}`,
    '',
    'Requirement / operating conditions:',
    payload.requirements,
  ];
  return details.filter((line) => line !== '').join('\n');
}
