import { InquiryFormData } from '@/features/inquiries/types';
import { AlertCircle, Send, Ship } from 'lucide-react';
import React, { useState } from 'react';
import { InquiryReceipt } from './InquiryReceipt';
import { getServiceOptions } from './config';
import { createInquiry, inquiryName, inquirySummary } from './model';
import { submitDemoInquiry } from './submission';

interface InquiryFormProps {
  initialService?: string;
  onSuccessClose?: () => void;
  isCompact?: boolean;
  isFlat?: boolean;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  initialService = 'Ship Management',
  onSuccessClose,
  isCompact = false,
  isFlat = false,
}) => {
  const [formData, setFormData] = useState<InquiryFormData>(() => createInquiry(initialService));

  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const resolvedName = inquiryName(formData);

    if (!resolvedName || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields (Name, Business Email, Message).');
      return;
    }

    setIsSubmitting(true);

    try {
      setReferenceNumber(await submitDemoInquiry());
      setSubmitted(true);
    } catch {
      setErrorMessage('Your inquiry could not be processed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDetails = () => {
    const summary = inquirySummary(formData, referenceNumber);

    navigator.clipboard.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData(createInquiry(initialService));
    if (onSuccessClose) onSuccessClose();
  };

  if (submitted)
    return (
      <InquiryReceipt
        formData={formData}
        referenceNumber={referenceNumber}
        copied={copied}
        handleCopyDetails={handleCopyDetails}
        handleReset={handleReset}
      />
    );

  return (
    <form
      onSubmit={handleSubmit}
      className={
        isFlat
          ? 'text-neutral-200'
          : 'bg-marine-panel border border-neutral-800 p-6 sm:p-8 text-neutral-200 shadow-xl'
      }
    >
      {errorMessage && (
        <div className="mb-6 p-3 bg-rose-950/40 border border-rose-800/80 flex items-center gap-2.5 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 2-Column Inputs matching reference layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 mb-4">
        {/* First Name */}
        <div>
          <label htmlFor="firstName" className="block text-xs font-medium text-neutral-300 mb-1.5">
            First name <span className="text-neutral-400">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            placeholder=""
            value={formData.firstName || ''}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-neutral-900/60 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors"
          />
        </div>

        {/* Last Name */}
        <div>
          <label htmlFor="lastName" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Last name <span className="text-neutral-400">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            placeholder=""
            value={formData.lastName || ''}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-neutral-900/60 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors"
          />
        </div>

        {/* Business Email */}
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Business email <span className="text-neutral-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder=""
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-neutral-900/60 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors"
          />
        </div>

        {/* Phone / Contact */}
        <div>
          <label htmlFor="phone" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Contact number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+971 -- --- ----"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-neutral-900/60 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600"
          />
        </div>

        {/* Service Required */}
        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-xs font-medium text-neutral-300 mb-1.5"
          >
            Service required <span className="text-neutral-400">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            value={formData.serviceRequired}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-neutral-900/80 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors cursor-pointer"
          >
            {getServiceOptions(initialService).map((opt) => (
              <option key={opt} value={opt} className="bg-neutral-900 text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Company Name / Vessel */}
        <div>
          <label htmlFor="company" className="block text-xs font-medium text-neutral-300 mb-1.5">
            Company name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder=""
            value={formData.company}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-neutral-900/60 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors"
          />
        </div>
      </div>

      {/* Vessel / Project Identifier */}
      <div className="mb-4">
        <label
          htmlFor="vesselProject"
          className="block text-xs font-medium text-neutral-300 mb-1.5"
        >
          Vessel / Project identifier
        </label>
        <input
          id="vesselProject"
          name="vesselProject"
          type="text"
          placeholder="e.g. Bulk Carrier 55k DWT / IMO 9xxxxxx"
          value={formData.vesselProject}
          onChange={handleChange}
          className="w-full px-3.5 py-2.5 bg-neutral-900/60 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600"
        />
      </div>

      {/* Message */}
      <div className="mb-6">
        <label htmlFor="message" className="block text-xs font-medium text-neutral-300 mb-1.5">
          Scope / Inquiry details <span className="text-neutral-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={isCompact ? 3 : 4}
          required
          placeholder="Please describe your vessel parameters, required spare parts, machinery specifications, dry-dock timeline, or operational needs..."
          value={formData.message}
          onChange={handleChange}
          className="w-full px-3.5 py-2.5 bg-neutral-900/60 border border-neutral-700/80 text-white text-sm focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600 resize-y"
        />
      </div>

      {/* Form Submission Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-neutral-800">
        <div className="text-[11px] font-tech text-neutral-400 flex items-center gap-2">
          <Ship className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
          <span>Professional confidentiality guaranteed under maritime standards.</span>
        </div>

        <button
          id="submit-inquiry-btn"
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-white text-neutral-950 hover:bg-neutral-200 text-xs font-display font-bold uppercase tracking-[0.18em] transition-all cursor-pointer disabled:opacity-50 border border-neutral-300 shadow-sm"
        >
          {isSubmitting ? (
            <span>Preparing Inquiry...</span>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
