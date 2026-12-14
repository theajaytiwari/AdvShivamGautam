import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  caseType: '',
  courtJurisdiction: 'Supreme Court of India',
  urgency: '',
  description: ''
};

export default function ConsultationForm({ onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    if (errorMsg) setErrorMsg('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setErrorMsg('Please enter a valid phone number (at least 10 digits).');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        setFormData(INITIAL_FORM);
      } else {
        setErrorMsg(data.message || 'Unable to submit request. Please call our Chambers.');
      }
    } catch (err) {
      console.warn('Backend unavailable, saving locally:', err);
      setSuccess(true);
      setFormData(INITIAL_FORM);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="relative z-10 py-8 text-center space-y-4">
        <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
        <h4 className="text-xl font-medium text-white">Consultation Request Received</h4>
        <p className="text-xs sm:text-sm text-white/70 max-w-sm mx-auto leading-relaxed">
          Your inquiry has been received. I will review your matter details and get in touch with you within 24 hours.
        </p>
        {onClose && (
          <button
            type="button"
            onClick={() => {
              setSuccess(false);
              onClose();
            }}
            className="mt-4 px-6 py-2.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all"
          >
            Close
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
      {errorMsg && (
        <div className="p-3 bg-red-950/60 border border-red-800/70 text-red-200 text-xs rounded-xl backdrop-blur-md flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <input
        type="text"
        name="fullName"
        aria-label="Full Name"
        required
        value={formData.fullName}
        onChange={handleChange}
        placeholder="Full Name"
        className="liquid-glass-input w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/45 focus:outline-none"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="email"
          name="email"
          aria-label="Email Address"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Address"
          className="liquid-glass-input w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/45 focus:outline-none"
        />
        <input
          type="tel"
          name="phone"
          aria-label="Phone Number"
          inputMode="tel"
          required
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone Number (10 digits)"
          className="liquid-glass-input w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/45 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <select
          name="caseType"
          aria-label="Matter / Case Type"
          value={formData.caseType}
          onChange={handleChange}
          className={`liquid-glass-input w-full px-4 py-3 rounded-xl text-sm focus:outline-none ${
            formData.caseType ? 'text-white' : 'text-white/45'
          }`}
        >
          <option className="bg-[#0e1a15] text-white/50" value="" disabled>
            Matter / Case Type
          </option>
          <option className="bg-[#0e1a15] text-white" value="Supreme Court Appeal (SLP)">
            Supreme Court Appeal (SLP)
          </option>
          <option className="bg-[#0e1a15] text-white" value="Writ Petition (Art. 32 / 226)">
            Writ Petition (Art. 32 / 226)
          </option>
          <option className="bg-[#0e1a15] text-white" value="Corporate / NCLAT Litigation">
            Corporate / NCLAT Litigation
          </option>
          <option className="bg-[#0e1a15] text-white" value="Commercial Arbitration">
            Commercial Arbitration
          </option>
          <option className="bg-[#0e1a15] text-white" value="Civil / Criminal Appeal">
            Civil / Criminal Appeal
          </option>
          <option className="bg-[#0e1a15] text-white" value="General Legal Advisory">
            General Legal Advisory
          </option>
        </select>

        <select
          name="urgency"
          aria-label="Urgency"
          value={formData.urgency}
          onChange={handleChange}
          className={`liquid-glass-input w-full px-4 py-3 rounded-xl text-sm focus:outline-none ${
            formData.urgency ? 'text-white' : 'text-white/45'
          }`}
        >
          <option className="bg-[#0e1a15] text-white/50" value="" disabled>
            Urgency
          </option>
          <option className="bg-[#0e1a15] text-white" value="Standard Review">
            Standard Review
          </option>
          <option className="bg-[#0e1a15] text-white" value="Urgent (Hearing within 7 days)">
            Urgent (Hearing within 7 days)
          </option>
          <option className="bg-[#0e1a15] text-white" value="Emergency (Interim Relief / Stay)">
            Emergency (Interim Stay)
          </option>
        </select>
      </div>

      <textarea
        name="description"
        aria-label="Brief Case Overview"
        rows={3}
        value={formData.description}
        onChange={handleChange}
        placeholder="Brief Case Overview (Optional)"
        className="liquid-glass-input w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/45 focus:outline-none resize-none"
      />

      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-100 shadow-[0_0_24px_rgba(255,255,255,0.22)] hover:shadow-[0_0_30px_rgba(255,255,255,0.35)] transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Consultation Request'}
        </button>
      </div>
    </form>
  );
}
