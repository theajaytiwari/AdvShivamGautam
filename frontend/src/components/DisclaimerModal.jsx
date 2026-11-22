import React, { useState, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { LogoMark } from './Navbar';

export default function DisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if the user has already acknowledged the BCI disclaimer
    const acknowledged = localStorage.getItem('bci_disclaimer_accepted');
    if (!acknowledged) {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('bci_disclaimer_accepted', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all">
      <div className="bg-[#121413] border border-white/15 rounded-lg max-w-xl w-full p-8 shadow-2xl text-white relative">
        
        {/* Header with Monogram */}
        <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
          <div className="w-8 h-8 rounded-full bg-[#132c22] flex items-center justify-center text-white">
            <LogoMark className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-white uppercase">
              Bar Council of India Disclaimer
            </h3>
            <p className="text-xs text-white/50">Mandatory Regulatory Acknowledgment</p>
          </div>
        </div>

        {/* Disclaimer Text */}
        <div className="space-y-3 text-xs sm:text-sm text-white/75 leading-relaxed max-h-[300px] overflow-y-auto pr-2">
          <p>
            As per the rules of the <strong>Bar Council of India</strong>, advocates are not permitted to advertise or solicit work in any manner or form.
          </p>
          <p>
            By clicking <strong>"I AGREE & ENTER"</strong>, you acknowledge and confirm that:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-white/70">
            <li>You are seeking information relating to the legal practice of Advocate Shivam Gautam of your own accord.</li>
            <li>There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort by the Advocate or Chambers.</li>
            <li>The content provided on this website is solely for informational purposes and does not establish an advocate-client relationship.</li>
          </ul>
        </div>

        {/* Action Button */}
        <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={handleAccept}
            className="w-full sm:w-auto px-8 py-3 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all"
          >
            I AGREE & ENTER
          </button>
        </div>

      </div>
    </div>
  );
}
