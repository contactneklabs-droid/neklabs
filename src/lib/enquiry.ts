export interface EnquiryFormValues {
  fullName: string;
  email: string;
  whatsapp: string;
  category: string;
  budget: string;
  timeline: string;
  description: string;
}

export type EnquiryField = keyof EnquiryFormValues;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const initialEnquiryValues: EnquiryFormValues = {
  fullName: '',
  email: '',
  whatsapp: '',
  category: '',
  budget: '',
  timeline: '',
  description: '',
};

export const projectCategories = [
  'Website Development',
  'Custom Web Applications',
  'Software Engineering',
  'Business Process Automation',
  'Intelligent Digital Solutions',
  'Digital Experiences & Creative Technology',
  'Website Maintenance & Support',
  'Not sure yet',
];

export const budgetOptions = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,000',
  '$7,000 – $15,000',
  '$15,000+',
  'To be discussed',
];

export const timelineOptions = [
  'As soon as possible',
  'Within 1 month',
  '1 – 3 months',
  '3 – 6 months',
  'Flexible / To be discussed',
];

export function validateEnquiry(values: EnquiryFormValues): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = values.whatsapp.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    errors.whatsapp = 'Please enter a valid WhatsApp number with country code.';
  }
  if (!values.category) errors.category = 'Please choose a project category.';
  if (!values.budget) errors.budget = 'Please choose an estimated budget.';
  if (!values.timeline) errors.timeline = 'Please choose an expected timeline.';
  if (values.description.trim().length < 10) {
    errors.description = 'Please describe your project in at least 10 characters.';
  }

  return errors;
}

export function buildProjectBrief(values: EnquiryFormValues): string {
  return [
    'NEW PROJECT ENQUIRY',
    'NEk LABS',
    '',
    'PERSONAL DETAILS',
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `WhatsApp: ${values.whatsapp.trim()}`,
    '',
    'PROJECT DETAILS',
    `Category: ${values.category}`,
    `Budget: ${values.budget}`,
    `Timeline: ${values.timeline}`,
    '',
    'PROJECT OVERVIEW:',
    values.description.trim(),
    '',
    'Source: NEK LABS Website',
  ].join('\n');
}
