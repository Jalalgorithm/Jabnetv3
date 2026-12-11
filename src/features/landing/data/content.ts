import type { NavItem } from '@/types';
import type { Capability, NumberedItem, ServiceItem } from '../types';
import electricalImg from '@/assets/images/electrical-switchgear.webp';
import mechanicalImg from '@/assets/images/mechanical-plant.webp';
// Unsplash License (free): photo-1509390144018 by American Public Power Association; photo-1523559094051 by Ciprian Boiciuc.
import capElectricalImg from '@/assets/images/cap-transformer-substation.jpg';
import capMechanicalImg from '@/assets/images/cap-diesel-engine.jpg';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

export const IMAGES = { electrical: electricalImg, mechanical: mechanicalImg } as const;

export const STRIP_ITEMS = [
  'Power Engineering',
  'Transformers & Switchgear',
  'Diesel Generators',
] as const;

export const ABOUT_SERVICES =
  'We supply and install transformers, feeder pillars, low voltage switchgear and distribution panels, motor control centres, AMF panels and automatic changeovers. We also handle mechanical installation and diesel generator sales and maintenance.';

export const ENQUIRY_COPY = {
  instructions: 'Complete all six fields, then choose WhatsApp or email to open a draft of your enquiry.',
  invalid: 'Please check the highlighted fields before sending your enquiry.',
  errors: {
    name: 'Please enter your name.',
    company: 'Please enter your company or facility name.',
    email: 'Please enter your email address.',
    emailFormat: 'Enter a valid email address, such as you@example.com.',
    phone: 'Please enter your phone number.',
    phoneFormat: 'Enter a valid phone number, such as 0802 123 4567 or +234 802 123 4567.',
    service: 'Please choose a service.',
    details: 'Please describe your project and include the site location.',
  },
  draft: {
    whatsapp: 'Send the prepared message in WhatsApp to deliver your enquiry.',
    email: 'Send the prepared message from your email app to deliver your enquiry.',
  },
};

/** Grouped from the "Nature of Business" list in the company profile. */
export const SERVICES: ServiceItem[] = [
  {
    icon: 'ϟ',
    title: 'Power Engineering & Electrical Supply',
    description: 'Power engineering and general supply of electrical materials and equipment for industrial and commercial projects.',
    points: ['Power engineering', 'General electrical supply', 'Equipment sourcing for projects'],
  },
  {
    icon: '⏚',
    title: 'Transformer Supply & Installation',
    description: 'Supply and installation of transformers and feeder pillars for safe, organised power distribution.',
    points: ['Transformer supply & installation', 'Feeder pillar installation', 'Distribution network support'],
  },
  {
    icon: '▦',
    title: 'LV Switchgear & Distribution Panels',
    description: 'Low voltage switchgear and distribution panels built and installed for reliable facility power.',
    points: ['Low voltage switchgear', 'Low voltage distribution panels', 'Motor control centres (MCC)'],
  },
  {
    icon: '⇄',
    title: 'AMF Panels & Automatic Changeover',
    description: 'Automatic mains failure panels and changeover systems that keep power flowing between grid and generator.',
    points: ['AMF panels', 'Automatic changeover', 'Generator-to-mains integration'],
  },
  {
    icon: '⌁',
    title: 'Industrial Control & Building Installation',
    description: 'Industrial control systems and complete electrical installation for industrial and commercial buildings.',
    points: ['Industrial control', 'Electrical installation of industrial buildings', 'Electrical installation of commercial buildings'],
  },
  {
    icon: '⚙',
    title: 'Mechanical Installation & Diesel Generators',
    description: 'Mechanical installation work plus sales and maintenance of diesel generators.',
    points: ['Mechanical installation', 'Sales of diesel generators', 'Diesel generator maintenance'],
  },
];

export const SERVICE_OPTIONS: string[] = SERVICES.map((s) => s.title);

export const CAPABILITIES: Capability[] = [
  {
    eyebrow: '01 • Electrical engineering',
    title: 'Power, Switchgear & Control',
    description:
      'Transformers, feeder pillars, low voltage switchgear, distribution panels, motor control centres, AMF panels and automatic changeover, plus electrical installation for industrial and commercial buildings.',
    image: capElectricalImg,
    imageAlt: 'Power transformer installed in an electrical substation',
  },
  {
    eyebrow: '02 • Mechanical engineering',
    title: 'Mechanical Installation & Generators',
    description:
      'Mechanical installation for industrial facilities, together with the sales and maintenance of diesel generators to keep operations running.',
    image: capMechanicalImg,
    imageAlt: 'Close-up of a diesel engine with belt-driven pulleys',
  },
];

export const PRINCIPLES: NumberedItem[] = [
  { label: '01 / SAFETY', title: 'Safety-minded work', description: 'Safe working practices that respect the requirements of each site and assignment.' },
  { label: '02 / PRECISION', title: 'Technical care', description: 'Electrical and mechanical tasks approached with a clear scope and attention to technical detail.' },
  { label: '03 / COMMUNICATION', title: 'Clear coordination', description: 'Project discussions and service requirements kept understandable for clients and facility teams.' },
  { label: '04 / SUPPORT', title: 'Ongoing support', description: 'Planned servicing, generator maintenance and follow-up support as projects require.' },
];

export const PROCESS_STEPS: NumberedItem[] = [
  { label: 'STEP 01', title: 'Tell us what you need', description: 'Share your facility location, service requirement and the issue or project you want to discuss.' },
  { label: 'STEP 02', title: 'Discuss the scope', description: 'Clarify the project details, site context, expected work and any relevant technical information.' },
  { label: 'STEP 03', title: 'Plan the work', description: 'Agree on the next steps, timing and the appropriate engineering or maintenance support.' },
  { label: 'STEP 04', title: 'Stay connected', description: 'Keep communication open for project updates, servicing needs and future support.' },
];
