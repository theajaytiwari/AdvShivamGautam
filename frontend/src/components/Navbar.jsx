import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { siteData } from '../data/content';

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी (Hindi)', short: 'HI' },
  { code: 'mr', label: 'मराठी (Marathi)', short: 'MR' },
  { code: 'gu', label: 'ગુજરાતી (Gujarati)', short: 'GU' },
  { code: 'ta', label: 'தமிழ் (Tamil)', short: 'TA' },
  { code: 'te', label: 'తెలుగు (Telugu)', short: 'TE' },
  { code: 'bn', label: 'বাংলা (Bengali)', short: 'BN' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)', short: 'PA' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)', short: 'KN' },
  { code: 'ml', label: 'മലയാളം (Malayalam)', short: 'ML' },
  { code: 'ur', label: 'اردو (Urdu)', short: 'UR' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'ar', label: 'العربية', short: 'AR' }
];

export const LogoMark = ({ className = "w-4 h-4 text-white" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
  </svg>
);

export default function Navbar({ onOpenConsultation }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollOpacity, setScrollOpacity] = useState(0);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(() => localStorage.getItem('site_lang') || 'en');
  const langRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (langCode) => {
    setCurrentLang(langCode);
    localStorage.setItem('site_lang', langCode);
    setLangOpen(false);

    // Update Google Translate cookie for persistence
    if (langCode === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    } else {
      document.cookie = `googtrans=/en/${langCode}; path=/;`;
    }

    // Trigger Google Translate's hidden <select>
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = langCode;
      combo.dispatchEvent(new Event('change'));
    } else {
      window.location.reload();
    }
  };

  const activeLangObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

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

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        
        {/* Brand / Logo - Advocate Shivam Gautam */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <img
            src="/logo.png"
            alt="Shivam Gautam Logo"
            className="w-7 h-7 object-contain group-hover:opacity-80 transition-opacity duration-300"
          />
          <span className="notranslate font-bold tracking-tight text-sm sm:text-base text-white uppercase flex items-center">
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
            
            {/* Liquid Glass Dropdown menu */}
            <div className="absolute top-full right-0 pt-3 hidden group-hover:block">
              <div className="liquid-glass-modal w-56 rounded-2xl p-2 space-y-0.5 transition-all">
                <a href="#services" className="block px-3.5 py-2.5 text-xs text-white/85 hover:text-white hover:bg-white/10 rounded-xl transition-colors">Practice Areas</a>
                <a href="#values" className="block px-3.5 py-2.5 text-xs text-white/85 hover:text-white hover:bg-white/10 rounded-xl transition-colors">Core Principles</a>
                <a href="#team" className="block px-3.5 py-2.5 text-xs text-white/85 hover:text-white hover:bg-white/10 rounded-xl transition-colors">Chambers & Research</a>
                <a href="#footer" className="block px-3.5 py-2.5 text-xs text-white/85 hover:text-white hover:bg-white/10 rounded-xl transition-colors">Contact Advocate</a>
              </div>
            </div>
          </div>
        </nav>

        {/* Action Buttons: Language Switcher + Let's Talk */}
        <div className="hidden md:flex items-center gap-3">
          {/* Liquid Glass Language Switcher */}
          <div ref={langRef} className="relative notranslate">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label="Select Language"
              className="liquid-capsule flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-white/90 hover:text-white tracking-wider"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>{activeLangObj.short}</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
            </button>

            {langOpen && (
              <div className="liquid-glass-modal no-scrollbar absolute top-full right-0 mt-3 w-52 max-h-72 overflow-y-auto rounded-2xl p-2 space-y-0.5 z-50">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleLanguageSelect(lang.code)}
                    className={`w-full text-left px-3.5 py-2 text-xs rounded-xl transition-colors flex items-center justify-between ${
                      currentLang === lang.code
                        ? 'bg-white/15 text-white font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{lang.label}</span>
                    <span className="text-[10px] text-emerald-400/90 font-mono">{lang.short}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-5 py-2 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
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
          {/* Mobile Language Selector */}
          <div className="notranslate pt-2 border-t border-white/10">
            <label className="block text-[11px] uppercase tracking-wider text-white/60 mb-2">
              Language
            </label>
            <select
              value={currentLang}
              onChange={(e) => {
                handleLanguageSelect(e.target.value);
                setMobileMenuOpen(false);
              }}
              className="liquid-glass-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white focus:outline-none"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-[#0e1a15] text-white">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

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
