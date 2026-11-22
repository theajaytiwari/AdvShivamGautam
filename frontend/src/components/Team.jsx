import React from 'react';
import { LogoMark } from './Navbar';
import { siteData } from '../data/content';

export default function Team() {
  return (
    <section id="team" className="relative min-h-[550px] lg:min-h-[620px] bg-[#0C0D0D] border-b border-white/10 overflow-hidden flex items-center">
      
      {/* Monochrome Wide Chamber / Corporate Skyline Image */}
      <img
        src={siteData.team.image}
        alt="Chambers of Advocate Shivam Gautam"
        className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 brightness-50"
      />

      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/80" />

      {/* Content Overlay - Left Aligned */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-20 w-full">
        <div className="max-w-2xl">
          
          <div className="flex items-center gap-2.5 mb-6 text-white/90">
            <LogoMark className="w-3.5 h-3.5 text-white" />
            <span className="text-xs uppercase tracking-wider font-medium text-white/90">
              {siteData.team.badge}
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight mb-8">
            {siteData.team.heading}
          </h2>

          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal">
            {siteData.team.description}
          </p>

        </div>
      </div>

    </section>
  );
}
