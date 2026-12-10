export interface ServiceItem {
  /** Short glyph shown in the icon tile. */
  icon: string;
  title: string;
  description: string;
  points: string[];
}

export interface Capability {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface NumberedItem {
  label: string;
  title: string;
  description: string;
}

export interface EnquiryValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  details: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;
