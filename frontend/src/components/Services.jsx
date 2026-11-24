import React from 'react';
import { siteData } from '../data/content';

export default function Services({ onOpenConsultation }) {
  return (
    <section id="services" className="bg-[#0C0D0D] border-b border-white/10">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-24 pb-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white max-w-2xl">
          {siteData.services.heading}
        </h2>
      </div>

      {/* 3-Column Services Cards with Image Backdrops & Hairline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/10">
        {siteData.services.items.map((item, index) => (
          <div
            key={item.number}
            className={`group relative min-h-[520px] flex flex-col justify-between p-8 sm:p-10 overflow-hidden cursor-pointer ${
              index !== 2 ? 'border-b md:border-b-0 md:border-r border-white/10' : ''
            }`}
          >
            {/* Background Image with Dark Vignette Overlay */}
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover filter brightness-50 group-hover:scale-105 group-hover:brightness-40 transition-all duration-700 ease-out z-0"
            />
            
            {/* Heavy Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 pointer-events-none z-0" />

            {/* Hover Down-Slide Deep Forest Green Overlay (#16322C) */}
            <div className="absolute inset-0 bg-[#16322C] -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out pointer-events-none z-[1]" />

            {/* Card Content - Top */}
            <div className="relative z-10">
              <span className="text-sm sm:text-base font-normal font-sans tracking-normal text-white block mb-6">
                {item.number}
              </span>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-white mb-4">
                {item.title}
              </h3>
            </div>

            {/* Card Content - Bottom */}
            <div className="relative z-10 pt-12">
              <p className="text-sm text-white/75 leading-relaxed mb-8 group-hover:text-white/90 transition-colors duration-300">
                {item.description}
              </p>
              
              <button
                onClick={onOpenConsultation}
                className="px-6 py-2.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all transform hover:scale-[1.02]"
              >
                {item.ctaText}
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
