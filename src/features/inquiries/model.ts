import type { InquiryFormData } from './types';
export function createInquiry(initialService: string): InquiryFormData {
  return {
    firstName: '',
    lastName: '',
    fullName: '',
    company: '',
    email: '',
    phone: '',
    serviceRequired: initialService,
    vesselProject: '',
    message: '',
  };
}
export function inquiryName(data: InquiryFormData): string {
  return data.fullName.trim() || [data.firstName, data.lastName].filter(Boolean).join(' ').trim();
}
export function inquirySummary(data: InquiryFormData, reference: string): string {
  return [
    'SEAWISE MARINE INQUIRY',
    'Reference: ' + reference,
    'Name: ' + inquiryName(data),
    'Company: ' + (data.company || 'Not Specified'),
    'Email: ' + data.email,
    'Phone: ' + (data.phone || 'Not Specified'),
    'Service: ' + data.serviceRequired,
    'Vessel/Project: ' + (data.vesselProject || 'N/A'),
    'Message: ' + data.message,
  ].join('\n');
}
