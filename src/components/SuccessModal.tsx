import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-warm-black/80 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-red/40 bg-surface-warm/95 p-8 text-center shadow-2xl shadow-red-rim backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Confirmation Modal"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface-card text-muted hover:text-cream transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red/20 border border-red/40 shadow-red-rim text-red">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <h3 id="success-modal-title" className="mt-5 text-xl font-display font-bold text-cream">
          Message Received
        </h3>

        <p className="mt-2 text-sm text-cream/80 leading-relaxed">
          Your message has been dispatched successfully. I will review your inquiry and get back to you shortly.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-full bg-red py-3 text-xs font-mono font-semibold uppercase tracking-widest text-white shadow-red-rim hover:brightness-110 active:scale-95 transition-all"
        >
          Acknowledge & Dismiss
        </button>
      </div>
    </div>
  );
};
