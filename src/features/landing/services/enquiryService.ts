import { COMPANY } from '@/lib/company';
import { toInternationalNg } from '@/utils';
import type { EnquiryErrors, EnquiryValues } from '../types';

/**
 * Enquiries are delivered without a backend: the form builds a pre-filled
 * WhatsApp message (or email) that the visitor sends themselves.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEnquiry = (v: EnquiryValues): EnquiryErrors => {
  const errors: EnquiryErrors = {};
  if (!v.name.trim()) errors.name = 'Please enter your name.';
  if (!v.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!v.service) errors.service = 'Please choose a service.';
  if (!v.details.trim()) errors.details = 'Please describe your project and site location.';
  return errors;
};

export const buildEnquiryText = (v: EnquiryValues): string =>
  [
    `${COMPANY.name} — ENQUIRY`,
    `Name: ${v.name.trim()}`,
    v.company.trim() && `Company: ${v.company.trim()}`,
    `Email: ${v.email.trim()}`,
    v.phone.trim() && `Phone: ${v.phone.trim()}`,
    `Service: ${v.service}`,
    `Project details: ${v.details.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

export const whatsappUrl = (text: string): string =>
  `https://wa.me/${toInternationalNg(COMPANY.whatsapp)}?text=${encodeURIComponent(text)}`;

export const enquiryWhatsappUrl = (v: EnquiryValues): string => whatsappUrl(buildEnquiryText(v));

export const enquiryMailtoUrl = (v: EnquiryValues): string =>
  `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Enquiry: ${v.service}`)}&body=${encodeURIComponent(buildEnquiryText(v))}`;
