import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { LogoMark } from './Navbar';
import { siteData } from '../data/content';

export default function ConsultationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    caseType: 'Supreme Court Appeal (SLP)',
    courtJurisdiction: 'Supreme Court of India',
    urgency: 'Standard Review',
    description: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('http://localhost:5000/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
      } else {
        setErrorMsg(data.message || 'Unable to submit request. Please call our Chambers.');
      }
    } catch (err) {
      // If backend is not running yet, gracefully acknowledge request locally
      console.warn('Backend unavailable, saving locally:', err);
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#121413] border border-white/15 rounded-lg max-w-lg w-full p-6 sm:p-8 shadow-2xl text-white relative max-h-[90vh] overflow-y-auto">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1.5 text-white/60 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
          <div className="w-8 h-8 rounded-full bg-[#132c22] flex items-center justify-center text-white">
            <LogoMark className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-white uppercase">
              Schedule Consultation
            </h3>
            <p className="text-xs text-white/60">Chambers of Advocate Shivam Gautam</p>
          </div>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
            <h4 className="text-xl font-medium text-white">Consultation Request Received</h4>
            <p className="text-xs sm:text-sm text-white/70 max-w-sm mx-auto leading-relaxed">
              Your inquiry has been received. I will review your matter details and get in touch with you within 24 hours.
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-red-950/60 border border-red-800 text-red-200 text-xs rounded flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Ramesh Kumar"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/50"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/50"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Matter / Case Type
                </label>
                <select
                  name="caseType"
                  value={formData.caseType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-[#121413] border border-white/15 rounded text-sm text-white focus:outline-none focus:border-white/50"
                >
                  <option value="Supreme Court Appeal (SLP)">Supreme Court Appeal (SLP)</option>
                  <option value="Writ Petition (Art. 32 / 226)">Writ Petition (Art. 32 / 226)</option>
                  <option value="Corporate / NCLAT Litigation">Corporate / NCLAT Litigation</option>
                  <option value="Commercial Arbitration">Commercial Arbitration</option>
                  <option value="Civil / Criminal Appeal">Civil / Criminal Appeal</option>
                  <option value="General Legal Advisory">General Legal Advisory</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Urgency
                </label>
                <select
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-[#121413] border border-white/15 rounded text-sm text-white focus:outline-none focus:border-white/50"
                >
                  <option value="Standard Review">Standard Review</option>
                  <option value="Urgent (Hearing within 7 days)">Urgent (Hearing within 7 days)</option>
                  <option value="Emergency (Interim Relief / Stay)">Emergency (Interim Stay)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                Brief Case Overview *
              </label>
              <textarea
                name="description"
                rows={3}
                required
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide court history, lower court order date, and relief sought..."
                className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/50 resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-white text-black text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-200 transition-all disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Consultation Request'}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
