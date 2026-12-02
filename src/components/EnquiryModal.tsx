import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultDestination?: string;
  defaultServiceType?: string;
  packageId?: string;
  packageTitle?: string;
}

export default function EnquiryModal({
  open,
  onClose,
  defaultDestination,
  defaultServiceType,
  packageId,
  packageTitle,
}: EnquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7410]">
              ELITE HOLIDAYS · Ayodhya Concierge
            </p>
            <h2 id="enquiry-modal-title" className="font-display text-2xl font-bold text-[#0B192C] mt-1">
              Request Your Custom Travel Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#0B192C] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <EnquiryForm
          defaultDestination={defaultDestination}
          defaultServiceType={defaultServiceType}
          packageId={packageId}
          packageTitle={packageTitle}
          compact
        />
      </div>
    </div>
  );
}
