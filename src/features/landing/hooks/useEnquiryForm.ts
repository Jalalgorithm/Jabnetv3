import { useState, type ChangeEvent } from 'react';
import type { EnquiryErrors, EnquiryValues } from '../types';
import { enquiryMailtoUrl, enquiryWhatsappUrl, validateEnquiry } from '../services/enquiryService';

const EMPTY: EnquiryValues = { name: '', company: '', email: '', phone: '', service: '', details: '' };

export type EnquiryChannel = 'whatsapp' | 'email';

/** Controlled enquiry form: validation + hand-off to WhatsApp or email. */
export const useEnquiryForm = () => {
  const [values, setValues] = useState<EnquiryValues>(EMPTY);
  const [attempted, setAttempted] = useState(false);
  const [draftChannel, setDraftChannel] = useState<EnquiryChannel | null>(null);
  const errors: EnquiryErrors = attempted ? validateEnquiry(values) : {};

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.currentTarget;
    setValues((previous) => ({ ...previous, [name]: value }));
    setDraftChannel(null);
  };

  /** Validates, then opens the chosen channel. Returns false when invalid. */
  const send = (channel: EnquiryChannel): boolean => {
    const found = validateEnquiry(values);
    setAttempted(true);
    if (Object.keys(found).length > 0) {
      setDraftChannel(null);
      return false;
    }
    if (channel === 'whatsapp') {
      window.open(enquiryWhatsappUrl(values), '_blank', 'noopener');
    } else {
      window.location.href = enquiryMailtoUrl(values);
    }
    setDraftChannel(channel);
    return true;
  };

  return { values, errors, draftChannel, onChange, send };
};
