import React from 'react';
import { X } from 'lucide-react';
import ConsultationForm from './ConsultationForm';

export default function ConsultationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="no-scrollbar fixed inset-0 z-50 flex items-start justify-center px-4 pt-24 sm:pt-28 pb-10 bg-black/40 backdrop-blur-sm overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass-modal rounded-2xl max-w-lg w-full px-6 sm:px-8 pt-8 sm:pt-10 pb-6 sm:pb-8 text-white relative overflow-hidden"
      >
        {/* Subtle Liquid Specular Sheen & Ambient Glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-white/10 blur-3xl" />

        {/* Modal Header */}
        <div className="relative z-20 flex items-start justify-between gap-4 mb-6 border-b border-white/15 pb-4">
          <div>
            <h3
              style={{ fontFamily: "'Poppins', sans-serif" }}
              className="text-lg font-medium tracking-tight text-white"
            >
              Schedule Consultation
            </h3>
            <p className="text-xs text-white/70 mt-0.5">Chambers of Advocate Shivam Gautam</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex-shrink-0 p-2 text-white/70 hover:text-white rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/15 backdrop-blur-md transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ConsultationForm onClose={onClose} />
      </div>
    </div>
  );
}
