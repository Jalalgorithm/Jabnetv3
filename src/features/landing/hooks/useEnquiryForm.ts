import { useState, type ChangeEvent } from 'react';
import type { EnquiryErrors, EnquiryValues } from '../types';
import { enquiryMailtoUrl, enquiryWhatsappUrl, validateEnquiry } from '../services/enquiryService';

const EMPTY: EnquiryValues = { name: '', company: '', email: '', phone: '', service: '', details: '' };

export type EnquiryChannel = 'whatsapp' | 'email';

/** Controlled enquiry form: validation + hand-off to WhatsApp or email. */
export const useEnquiryForm = () => {
  const [values, setValues] = useState<EnquiryValues>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentVia, setSentVia] = useState<EnquiryChannel | null>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const field = e.target.name as keyof EnquiryValues;
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  /** Validates, then opens the chosen channel. Returns false when invalid. */
  const send = (channel: EnquiryChannel): boolean => {
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSentVia(null);
      return false;
    }
    if (channel === 'whatsapp') {
      window.open(enquiryWhatsappUrl(values), '_blank', 'noopener');
    } else {
      window.location.href = enquiryMailtoUrl(values);
    }
    setSentVia(channel);
    return true;
  };

  return { values, errors, sentVia, onChange, send };
};
