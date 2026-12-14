import React from 'react';
import { siteData } from '../data/content';

export default function Hero({ onOpenConsultation }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-14 lg:pt-0 grid grid-cols-1 lg:grid-cols-2 bg-[#0C0D0D] overflow-hidden"
    >
      {/* Left Column: Supreme Court Building Restricted to Left Section */}
      <div className="relative flex flex-col justify-center px-8 sm:px-14 lg:px-20 pt-28 pb-20 lg:py-28 z-10 overflow-hidden bg-[#0C0D0D]">
        {/* Supreme Court Background Image — Full Opacity */}
        <img
          src="/supreme-court-hero.jpg"
          alt="Supreme Court of India"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01] opacity-100 pointer-events-none select-none z-0"
        />

        {/* Uniform 20% Forest-Green Overlay All Around */}
        <div className="absolute inset-0 bg-[#132c22]/20 pointer-events-none z-0" />

        {/* Content Container */}
        <div className="relative max-w-xl z-20 text-center">
          {/* Subtitle Badge — Poppins SemiBold, Mixed Case with '-' */}
          <div className="hero-fade-1 flex items-center justify-center gap-2.5 mb-6 text-white/90">
            <span
              style={{ fontFamily: "'Poppins', sans-serif" }}
              className="text-sm sm:text-base tracking-wide font-semibold text-white/95"
            >
              {siteData.hero.badge}
            </span>
          </div>

          {/* Main Display Headline */}
          <h1 className="hero-fade-2 text-4xl sm:text-5xl xl:text-6xl font-normal tracking-tight text-white leading-[1.08] mb-8">
            {siteData.hero.title}
          </h1>

          {/* Subtext Description */}
          <p className="hero-fade-3 text-sm sm:text-base text-white/80 leading-relaxed font-normal mb-10 max-w-md mx-auto">
            {siteData.hero.subtitle}
          </p>

          {/* Call to Action Button */}
          <div className="hero-fade-4 flex justify-center">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              {siteData.hero.cta}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Advocate Portrait with Law Library Backdrop */}
      <div className="relative min-h-[460px] lg:min-h-full w-full bg-[#0C0D0D] overflow-hidden flex items-end justify-center z-10">
        {/* Full-Bleed Law Library Portrait */}
        <img
          src={siteData.hero.image}
          alt="Advocate Shivam Gautam - Supreme Court of India"
          className="animate-hero-zoom absolute inset-0 w-full h-full object-cover object-center scale-[1.01] filter contrast-[1.04] brightness-95 select-none pointer-events-none"
        />

        {/* Top & Bottom Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30 pointer-events-none z-10" />

        {/* Three Floating Glass Pills — Vertical Stack near Bottom-Left of Portrait */}
        <div className="absolute left-6 sm:left-10 bottom-10 sm:bottom-14 flex flex-col gap-3 z-20">
          {siteData.hero.badges.map((badge, index) => (
            <div
              key={badge.id}
              className={`hero-badge-${index + 1} animate-liquid-together liquid-capsule group flex items-center gap-3 px-5 py-2.5 sm:px-6 sm:py-2.5 rounded-full text-white text-sm sm:text-[15px] font-normal tracking-wide cursor-default select-none hover:translate-x-1`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)] flex-shrink-0" />
              <span className="text-white/90 group-hover:text-white transition-colors">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
