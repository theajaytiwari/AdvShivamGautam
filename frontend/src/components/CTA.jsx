import React from 'react';
import { siteData } from '../data/content';

export default function CTA({ onOpenConsultation }) {
  return (
    <section className="bg-[#0C0D0D] border-b border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left Column: Client Consultation Image */}
        <div className="relative min-h-[380px] lg:min-h-[500px] overflow-hidden">
          <img
            src={siteData.ctaSection.image}
            alt="Client Legal Consultation"
            className="w-full h-full object-cover filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Right Column: High-Impact Action Box */}
        <div className="flex flex-col justify-center px-8 sm:px-16 lg:px-20 py-20 bg-[#0C0D0D] lg:border-l border-white/10">
          <div className="max-w-md">
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-white mb-6 leading-tight">
              {siteData.ctaSection.heading}
            </h2>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-10">
              {siteData.ctaSection.description}
            </p>

            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all transform hover:scale-[1.02] shadow-xl"
            >
              {siteData.ctaSection.cta}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
