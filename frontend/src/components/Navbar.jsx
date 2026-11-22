import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { siteData } from '../data/content';

export const LogoMark = ({ className = "w-4 h-4 text-white" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
  </svg>
);

export default function Navbar({ onOpenConsultation }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollOpacity, setScrollOpacity] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scroll = window.scrollY;
          // Smooth progressive fade from 0px to 140px scroll
          const progress = Math.min(scroll / 140, 1);
          // Smooth quadratic easing for fluid optical fade
          const eased = Math.pow(progress, 1.2);
          setScrollOpacity(eased);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeOpacity = mobileMenuOpen ? 0.98 : scrollOpacity * 0.95;
  const blurAmount = Math.min(scrollOpacity * 12, 12);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 transition-colors duration-300">
      
      {/* Progressive Fade-In Theme Background Layer (No Drop Shadow) */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-150 ease-out"
        style={{
          backgroundColor: `rgba(14, 34, 26, ${activeOpacity})`,
          backdropFilter: blurAmount > 0.5 ? `blur(${blurAmount}px)` : 'none',
          WebkitBackdropFilter: blurAmount > 0.5 ? `blur(${blurAmount}px)` : 'none',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand / Logo - Advocate Shivam Gautam */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <img
            src="/logo.png"
            alt="Shivam Gautam Logo"
            className="w-9 h-9 object-contain group-hover:opacity-80 transition-opacity duration-300"
          />
          <span className="font-bold tracking-tight text-base sm:text-lg text-white uppercase flex items-center">
            SHIVAM GAUTAM
          </span>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8">
          {siteData.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs uppercase tracking-wider font-medium text-white/80 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          
          <div className="relative group cursor-pointer flex items-center gap-1 text-xs uppercase tracking-wider font-medium text-white/80 hover:text-white">
            <span>ALL PAGES</span>
            <ChevronDown className="w-3.5 h-3.5" />
            
            {/* Dropdown menu matching same green theme color */}
            <div className="absolute top-full right-0 mt-3 w-52 bg-[#0e221a] border border-white/10 rounded-lg shadow-2xl p-2 hidden group-hover:block transition-all">
              <a href="#services" className="block px-3 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded">Practice Areas</a>
              <a href="#values" className="block px-3 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded">Core Principles</a>
              <a href="#team" className="block px-3 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded">Chambers & Research</a>
              <a href="#footer" className="block px-3 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded">Contact Advocate</a>
            </div>
          </div>
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenConsultation}
            className="px-6 py-2.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            LET'S TALK
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onOpenConsultation}
            className="px-4 py-1.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full"
          >
            TALK
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-white/80"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown matching same green theme color */}
      {mobileMenuOpen && (
        <div className="md:hidden relative z-10 bg-[#0e221a] border-b border-white/10 px-6 py-6 space-y-4">
          {siteData.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm uppercase tracking-wider font-medium text-white/80 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenConsultation();
            }}
            className="w-full mt-4 py-3 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full"
          >
            SCHEDULE AN APPOINTMENT
          </button>
        </div>
      )}
    </header>
  );
}
