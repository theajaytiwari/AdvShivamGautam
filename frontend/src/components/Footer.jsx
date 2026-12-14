import React from 'react';
import { Instagram, Youtube, Twitter, Linkedin } from 'lucide-react';
import { siteData } from '../data/content';

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#0C0D0D] text-white">
      
      {/* 3-Column Top Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Column 1: Monogram, Description & Socials */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <img
                  src="/logo.png"
                  alt="Shivam Gautam Logo"
                  className="w-7 h-7 object-contain"
                />
                <span className="font-bold tracking-tight text-lg uppercase flex items-center">
                  SHIVAM GAUTAM
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm mb-8">
                {siteData.footer.description}
              </p>
            </div>

            {/* Social Icons (Rounded Outlines) */}
            <div className="flex items-center gap-3">
              <a
                href={siteData.footer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#footer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#footer"
                aria-label="Twitter / X"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#footer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Dual-Column Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              {siteData.footer.linksCol1.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="space-y-4">
              {siteData.footer.linksCol2.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="block text-xs uppercase tracking-wider text-white/70 hover:text-white transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Chambers Contact & Physical Address */}
          <div className="md:col-span-4 space-y-6">
            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light">
              {siteData.footer.addressLine1},<br />
              {siteData.footer.addressLine2}
            </p>

            <div className="space-y-2">
              <a
                href={`tel:${siteData.brand.phone}`}
                className="block text-sm sm:text-base text-white hover:text-emerald-400 underline underline-offset-4 font-normal"
              >
                {siteData.footer.phone}
              </a>
              <a
                href={`mailto:${siteData.brand.email}`}
                className="block text-sm sm:text-base text-white hover:text-emerald-400 underline underline-offset-4 font-normal"
              >
                {siteData.footer.email}
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Hairline Bar */}
      <div className="border-t border-white/10 py-8 px-6 sm:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>{siteData.footer.copyright}</p>
          <div className="flex gap-6">
            <a href="#hero" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#hero" className="hover:text-white transition-colors">BCI Disclaimer</a>
            <a href="#hero" className="hover:text-white transition-colors">Terms of Practice</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
