import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../lib/whatsapp';

export function WhatsAppLink({
  message,
  label = 'WhatsApp',
  className = '',
  ariaLabel,
}: {
  message: string;
  label?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const href = createWhatsAppUrl(message);
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
      <MessageCircle size={16} aria-hidden="true" />{label}
    </a>
  );
}
