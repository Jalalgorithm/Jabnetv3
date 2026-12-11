import { COMPANY } from '@/lib/company';
import { toInternationalNg } from '@/utils';
import { ENQUIRY_COPY, SERVICE_OPTIONS } from '../data/content';
import type { EnquiryErrors, EnquiryValues } from '../types';

/**
 * Enquiries are delivered without a backend: the form builds a pre-filled
 * WhatsApp message (or email) that the visitor sends themselves.
 */

const EMAIL_RE = /^[^\s@]+@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z\d](?:[a-z\d-]*[a-z\d])?$/i;
const PHONE_RE = /^\+?[\d\s().-]+$/;

export const validateEnquiry = (v: EnquiryValues): EnquiryErrors => {
  const errors: EnquiryErrors = {};
  const messages = ENQUIRY_COPY.errors;
  const phone = v.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (!v.name.trim()) errors.name = messages.name;
  if (!v.company.trim()) errors.company = messages.company;
  if (!v.email.trim()) errors.email = messages.email;
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = messages.emailFormat;
  if (!phone) errors.phone = messages.phone;
  else if (!PHONE_RE.test(phone) || digits.length < 7 || digits.length > 15) errors.phone = messages.phoneFormat;
  if (!SERVICE_OPTIONS.some((option) => option === v.service)) errors.service = messages.service;
  if (!v.details.trim()) errors.details = messages.details;
  return errors;
};

export const buildEnquiryText = (v: EnquiryValues): string =>
  [
    `${COMPANY.name} — ENQUIRY`,
    `Name: ${v.name.trim()}`,
    `Company: ${v.company.trim()}`,
    `Email: ${v.email.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Service: ${v.service}`,
    `Project details: ${v.details.trim()}`,
  ]
    .join('\n');

export const whatsappUrl = (text: string): string =>
  `https://wa.me/${toInternationalNg(COMPANY.whatsapp)}?text=${encodeURIComponent(text)}`;

export const enquiryWhatsappUrl = (v: EnquiryValues): string => whatsappUrl(buildEnquiryText(v));

export const enquiryMailtoUrl = (v: EnquiryValues): string =>
  `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Enquiry: ${v.service}`)}&body=${encodeURIComponent(buildEnquiryText(v))}`;
