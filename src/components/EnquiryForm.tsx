import { useMemo, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { productCategories, services } from '../data/catalog';
import { siteConfig } from '../data/site';
import type { EnquiryPayload, EnquiryType } from '../lib/enquiry';
import { submitEnquiry } from '../lib/formspree';
import { buildEnquiryMessage, createWhatsAppUrl, normalizedMobileDigits } from '../lib/whatsapp';

interface FormState {
  type: EnquiryType;
  fullName: string;
  businessEmail: string;
  phone: string;
  companyName: string;
  country: string;
  state: string;
  city: string;
  category: string;
  productModel: string;
  quantity: string;
  rentalDuration: string;
  ratedCapacity: string;
  liftingHeight: string;
  timeframe: string;
  requirements: string;
  consent: boolean;
  website: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;
const enquiryTypes: Array<{ value: EnquiryType; label: string }> = [
  { value: 'product', label: 'Product enquiry' }, { value: 'rental', label: 'Equipment rental' },
  { value: 'spare-parts', label: 'Spare parts' }, { value: 'maintenance', label: 'Maintenance or repair' },
  { value: 'installation', label: 'Installation or commissioning' }, { value: 'customized-solution', label: 'Customized solution / modernization' },
  { value: 'service', label: 'Other service enquiry' }, { value: 'general', label: 'General enquiry' },
];

function initialForm(type: EnquiryType, category: string, model: string): FormState {
  return { type, fullName: '', businessEmail: '', phone: '', companyName: '', country: '', state: '', city: '', category, productModel: model, quantity: '', rentalDuration: '', ratedCapacity: '', liftingHeight: '', timeframe: '', requirements: '', consent: false, website: '' };
}

function validate(values: FormState, mode: 'quote' | 'contact'): FieldErrors {
  const errors: FieldErrors = {};
  const required = (key: keyof FormState, message: string) => { if (!String(values[key]).trim()) errors[key] = message; };
  required('fullName', 'Enter your full name.');
  required('businessEmail', 'Enter your business email.');
  required('phone', 'Enter a phone number so the team can follow up.');
  required('companyName', 'Enter your company name.');
  if (values.businessEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.businessEmail.trim())) errors.businessEmail = 'Enter an email address in the format name@company.com.';
  if (values.phone && (!/^[+\d\s().-]+$/.test(values.phone.trim()) || values.phone.replace(/\D/g, '').length < 7)) errors.phone = 'Enter a valid phone number with at least 7 digits.';
  if (mode === 'quote') {
    required('country', 'Enter a country.');
    required('city', 'Enter a city.');
    required('category', 'Choose the most relevant product or service category.');
    required('requirements', 'Describe the requirement or operating conditions.');
  } else required('requirements', 'Add a short message so the team understands your enquiry.');
  if (!values.consent) errors.consent = 'Please confirm that you have read the privacy notice.';
  return errors;
}

function Field({ id, label, required, error, hint, children }: { id: string; label: string; required?: boolean; error?: string; hint?: string; children: ReactNode }) {
  return <div className={`form-field${error ? ' has-error' : ''}`}><label htmlFor={id}>{label}{required && <span className="required-mark" aria-hidden="true">*</span>}</label>{children}{hint && !error && <span className="field-hint" id={`${id}-hint`}>{hint}</span>}{error && <span className="field-error" id={`${id}-error`}><AlertCircle size={13} aria-hidden="true" />{error}</span>}</div>;
}

function inputA11y(id: string, error?: string, hint?: string) {
  const describedBy = [error ? `${id}-error` : '', !error && hint ? `${id}-hint` : ''].filter(Boolean).join(' ') || undefined;
  return { 'aria-invalid': Boolean(error), 'aria-describedby': describedBy } as const;
}

function TextInput({ id, error, hint, ...props }: InputHTMLAttributes<HTMLInputElement> & { id: string; error?: string; hint?: string }) {
  return <input id={id} className="form-control" {...inputA11y(id, error, hint)} {...props} />;
}

export function EnquiryForm({ mode = 'quote' }: { mode?: 'quote' | 'contact' }) {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const formRef = useRef<HTMLFormElement>(null);
  const requestedType = searchParams.get('type') ?? (mode === 'contact' ? 'general' : 'product');
  const allowedType = enquiryTypes.some((item) => item.value === requestedType) ? requestedType as EnquiryType : mode === 'contact' ? 'general' : 'product';
  const [values, setValues] = useState<FormState>(() => initialForm(allowedType, searchParams.get('category') ?? '', searchParams.get('model') ?? ''));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{ type: 'success' | 'handoff' | 'error' | 'not-configured'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRental = mode === 'quote' && values.type === 'rental';
  const isProduct = mode === 'quote' && values.type === 'product';
  const whatsappEnabled = Boolean(normalizedMobileDigits());
  const typeOptions = useMemo(() => enquiryTypes.filter((item) => mode === 'quote' || item.value === 'general'), [mode]);

  const setValue = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setStatus(null);
  };

  const getValidatedPayload = (): EnquiryPayload | null => {
    setStatus(null);
    if (values.website.trim()) {
      setStatus({ type: 'error', message: 'The form could not be processed. Please review your details and try again.' });
      return null;
    }
    const nextErrors = validate(values, mode);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return null;
    }
    const payload: EnquiryPayload = {
      type: values.type, fullName: values.fullName.trim(), businessEmail: values.businessEmail.trim(), phone: values.phone.trim(),
      companyName: values.companyName.trim(), country: values.country.trim(), state: values.state.trim(), city: values.city.trim(),
      category: values.category, productModel: values.productModel.trim() || undefined, quantity: values.quantity.trim() || undefined,
      rentalDuration: values.rentalDuration.trim() || undefined, ratedCapacity: values.ratedCapacity.trim() || undefined,
      liftingHeight: values.liftingHeight.trim() || undefined, timeframe: values.timeframe || undefined,
      requirements: values.requirements.trim(), consent: values.consent, sourcePath: location.pathname,
    };
    return payload;
  };

  const handleWhatsAppSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const payload = getValidatedPayload();
    if (!payload) return;
    const whatsappUrl = createWhatsAppUrl(buildEnquiryMessage(payload));
    if (!whatsappUrl) {
      setStatus({ type: 'not-configured', message: `The company mobile number has not been configured. Your details were not sent. Please email ${siteConfig.contact.email} or contact the business directly.` });
      return;
    }
    setStatus({ type: 'handoff', message: 'Opening WhatsApp with your prefilled enquiry. Review the recipient and draft, then tap Send in WhatsApp to complete your request.' });
    window.location.assign(whatsappUrl);
  };

  const handleEmailSubmit = async () => {
    if (isSubmitting) return;
    const payload = getValidatedPayload();
    if (!payload) return;
    setIsSubmitting(true);
    try {
      await submitEnquiry(payload);
      setStatus({ type: 'success', message: 'Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.' });
      setValues(initialForm(allowedType, searchParams.get('category') ?? '', searchParams.get('model') ?? ''));
      setErrors({});
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'We could not submit your enquiry. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const statusClass = status?.type === 'success' ? 'form-status-success' : status?.type === 'handoff' ? 'form-status-handoff' : status?.type === 'not-configured' ? 'form-status-not-configured' : 'form-status-error';
  const categoriesAndServices = <><optgroup label="Product categories">{productCategories.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</optgroup><optgroup label="Service categories">{services.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</optgroup></>;

  return (
    <form ref={formRef} className={`enquiry-form ${mode === 'contact' ? 'contact-form' : 'quote-form'}`} onSubmit={handleWhatsAppSubmit} noValidate>
      {mode === 'quote' && <div className="form-section-heading"><span>01 / Contact information</span><p>Tell us who to contact about the requirement.</p></div>}
      <div className="form-grid">
        <Field id="fullName" label="Full name" required error={errors.fullName}><TextInput id="fullName" name="name" autoComplete="name" required value={values.fullName} error={errors.fullName} onChange={(event) => setValue('fullName', event.target.value)} placeholder="Your name" /></Field>
        <Field id="businessEmail" label="Business email" required error={errors.businessEmail}><TextInput id="businessEmail" name="email" type="email" autoComplete="email" required value={values.businessEmail} error={errors.businessEmail} onChange={(event) => setValue('businessEmail', event.target.value)} placeholder="name@company.com" /></Field>
        <Field id="phone" label="Phone number" required error={errors.phone} hint="Include the country code if calling internationally."><TextInput id="phone" name="tel" type="tel" autoComplete="tel" required value={values.phone} error={errors.phone} hint="Include the country code if calling internationally." onChange={(event) => setValue('phone', event.target.value)} placeholder="Phone number with country code" /></Field>
        <Field id="companyName" label="Company name" required error={errors.companyName}><TextInput id="companyName" name="organization" autoComplete="organization" required value={values.companyName} error={errors.companyName} onChange={(event) => setValue('companyName', event.target.value)} placeholder="Business or organization" /></Field>
      </div>

      {mode === 'quote' && <>
        <div className="form-section-heading"><span>02 / Requirement</span><p>Choose a direction; final scope can be clarified with the team.</p></div>
        <div className="form-grid">
          <Field id="enquiryType" label="Enquiry type" required><select id="enquiryType" name="enquiryType" className="form-control" value={values.type} onChange={(event) => setValue('type', event.target.value as EnquiryType)}>{typeOptions.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select></Field>
          <Field id="category" label="Product or service category" required error={errors.category}><select id="category" name="category" className="form-control" value={values.category} aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? 'category-error' : undefined} onChange={(event) => setValue('category', event.target.value)}><option value="">Select a category</option>{categoriesAndServices}</select></Field>
          <Field id="productModel" label="Product model" hint="Optional — enter a model only if you know it."><TextInput id="productModel" name="model" value={values.productModel} hint="Optional — enter a model only if you know it." onChange={(event) => setValue('productModel', event.target.value)} placeholder="Model or reference" /></Field>
          <Field id="quantity" label="Quantity or fleet size" hint="Optional; an estimate is fine."><TextInput id="quantity" name="quantity" inputMode="numeric" value={values.quantity} hint="Optional; an estimate is fine." onChange={(event) => setValue('quantity', event.target.value)} placeholder="e.g. 2 units" /></Field>
          {isRental && <Field id="rentalDuration" label="Expected rental duration" hint="A rough period is useful; no availability is implied."><TextInput id="rentalDuration" name="rentalDuration" value={values.rentalDuration} hint="A rough period is useful; no availability is implied." onChange={(event) => setValue('rentalDuration', event.target.value)} placeholder="e.g. 3 months" /></Field>}
          {isProduct && <><Field id="ratedCapacity" label="Rated load capacity needed" hint="If known; include units."><TextInput id="ratedCapacity" name="ratedCapacity" value={values.ratedCapacity} hint="If known; include units." onChange={(event) => setValue('ratedCapacity', event.target.value)} placeholder="e.g. kg or tonnes" /></Field><Field id="liftingHeight" label="Required lift height" hint="If applicable; include units."><TextInput id="liftingHeight" name="liftingHeight" value={values.liftingHeight} hint="If applicable; include units." onChange={(event) => setValue('liftingHeight', event.target.value)} placeholder="e.g. mm or m" /></Field></>}
          <Field id="timeframe" label="Expected timeframe"><select id="timeframe" name="timeframe" className="form-control" value={values.timeframe} onChange={(event) => setValue('timeframe', event.target.value)}><option value="">Select if known</option><option value="immediate">As soon as practical</option><option value="1-3-months">Within 1–3 months</option><option value="3-6-months">Within 3–6 months</option><option value="planning">Planning / research stage</option><option value="discuss">To be discussed</option></select></Field>
        </div>
        <div className="form-section-heading"><span>03 / Operating context</span><p>Location and conditions help establish the context of the enquiry.</p></div>
        <div className="form-grid form-location-grid"><Field id="country" label="Country" required error={errors.country}><TextInput id="country" name="country" autoComplete="country-name" required value={values.country} error={errors.country} onChange={(event) => setValue('country', event.target.value)} placeholder="Country" /></Field><Field id="state" label="State / province"><TextInput id="state" name="address-level1" autoComplete="address-level1" value={values.state} onChange={(event) => setValue('state', event.target.value)} placeholder="State or province" /></Field><Field id="city" label="City" required error={errors.city}><TextInput id="city" name="address-level2" autoComplete="address-level2" required value={values.city} error={errors.city} onChange={(event) => setValue('city', event.target.value)} placeholder="City" /></Field></div>
      </>}

      <div className="form-section-heading"><span>{mode === 'quote' ? '04' : '02'} / Additional details</span><p>{mode === 'contact' ? 'Add a short message for the team.' : 'Share the task, operating conditions or constraints that matter.'}</p></div>
      <Field id="requirements" label={mode === 'contact' ? 'Message' : 'Requirements and operating conditions'} required error={errors.requirements} hint="Avoid including sensitive personal or operational information."><textarea id="requirements" name="message" className="form-control form-textarea" required value={values.requirements} aria-invalid={Boolean(errors.requirements)} aria-describedby={errors.requirements ? 'requirements-error' : 'requirements-hint'} onChange={(event) => setValue('requirements', event.target.value)} placeholder={mode === 'contact' ? 'How can we help?' : 'What are you moving, where does it operate, and what should the equipment or service support?'} rows={5} /></Field>

      <div className="hp-field" aria-hidden="true"><label htmlFor="website">Leave this field blank</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => setValue('website', event.target.value)} /></div>
      <div className="form-consent-row"><input id="consent" name="consent" type="checkbox" checked={values.consent} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} onChange={(event) => setValue('consent', event.target.checked)} /><label htmlFor="consent">I have read the <Link to="/privacy-policy">privacy notice</Link> and consent to sending these details to Syenah by email. Continue to WhatsApp opens a prefilled message that I must review and send separately. <span className="required-mark" aria-hidden="true">*</span></label></div>
      {errors.consent && <span className="field-error consent-error" id="consent-error"><AlertCircle size={13} aria-hidden="true" />{errors.consent}</span>}
      <p className="form-privacy-note">Submit sends your enquiry to Syenah by email. {whatsappEnabled ? 'Continue to WhatsApp opens a prefilled draft; it is delivered only if you tap Send in WhatsApp.' : 'A verified company mobile number is not configured, so WhatsApp handoff is unavailable.'} The privacy page is a starter template and has not been legally reviewed. Do not include sensitive information.</p>

      {status && <div className={`form-status ${statusClass}`} role={status.type === 'error' ? 'alert' : 'status'} aria-live={status.type === 'error' ? 'assertive' : 'polite'}>{status.type === 'success' || status.type === 'handoff' ? <CheckCircle2 size={19} aria-hidden="true" /> : <AlertCircle size={19} aria-hidden="true" />}<p>{status.message}</p></div>}
      <div className="form-submit-row"><div className="form-submit-actions"><button className="button button-primary form-submit-button" type="button" onClick={handleEmailSubmit} disabled={isSubmitting}><span>{isSubmitting ? 'Submitting…' : 'Submit'}</span><Send size={16} aria-hidden="true" /></button><button className="button button-secondary form-submit-button" type="submit" disabled={isSubmitting}><span>{whatsappEnabled ? 'Continue to WhatsApp' : 'Prepare enquiry'}</span><Send size={16} aria-hidden="true" /></button></div><span>Required fields are marked <strong>*</strong>. Submit sends your enquiry by email. {whatsappEnabled ? 'WhatsApp sends only after you tap Send.' : 'WhatsApp is unavailable while the company number is unconfigured.'}</span></div>
    </form>
  );
}
