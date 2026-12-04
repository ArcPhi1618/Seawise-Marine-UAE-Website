import { Check, CheckCircle2, Copy } from 'lucide-react';
import { inquiryName } from './model';
import type { InquiryFormData } from './types';
interface Props {
  formData: InquiryFormData;
  referenceNumber: string;
  copied: boolean;
  handleCopyDetails: () => void;
  handleReset: () => void;
}
export function InquiryReceipt({
  formData,
  referenceNumber,
  copied,
  handleCopyDetails,
  handleReset,
}: Props) {
  return (
    <div className="bg-marine-panel border border-neutral-800 p-6 sm:p-8 text-center text-neutral-200">
      <div className="w-14 h-14 mx-auto rounded-full bg-neutral-900 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mb-4">
        <CheckCircle2 className="w-7 h-7" />
      </div>

      <span className="inline-block px-2.5 py-1 text-[10px] font-tech font-bold uppercase tracking-widest bg-emerald-950/40 text-emerald-400 border border-emerald-800/60 mb-3">
        Inquiry Successfully Dispatched
      </span>

      <h3 className="font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-wider mb-2">
        Thank You, {inquiryName(formData)}
      </h3>

      <p className="text-sm text-neutral-300 max-w-md mx-auto mb-6 font-light">
        Your maritime inquiry has been logged into our operations queue. Our Marine Superintendents
        or Commercial Desk will evaluate your vessel specifications and respond promptly.
      </p>

      {/* Reference Box */}
      <div className="bg-neutral-900 border border-neutral-800 p-4 max-w-md mx-auto text-left mb-6">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-3">
          <span className="text-xs font-tech text-neutral-400 uppercase tracking-wider">
            Inquiry Reference
          </span>
          <span className="text-xs font-tech font-bold text-white">{referenceNumber}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-neutral-400 block">Service:</span>
            <span className="text-neutral-200 font-medium">{formData.serviceRequired}</span>
          </div>
          <div>
            <span className="text-neutral-400 block">Vessel / Project:</span>
            <span className="text-neutral-200 font-medium">
              {formData.vesselProject || 'General Inquiry'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={handleCopyDetails}
          className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-display uppercase tracking-wider border border-neutral-700 transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{copied ? 'Copied to Clipboard' : 'Copy Inquiry Summary'}</span>
        </button>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white text-neutral-950 hover:bg-neutral-200 text-xs font-display font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer border border-neutral-300"
        >
          <span>Submit Another Inquiry</span>
        </button>
      </div>
    </div>
  );
}
