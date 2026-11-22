import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Values from './components/Values';
import Stats from './components/Stats';
import Team from './components/Team';
import CTA from './components/CTA';
import Footer from './components/Footer';
import DisclaimerModal from './components/DisclaimerModal';
import ConsultationModal from './components/ConsultationModal';

export default function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0C0D0D] text-white selection:bg-[#19392c] selection:text-white">
      {/* Bar Council of India Compliance Modal */}
      <DisclaimerModal />

      {/* Appointment / Consultation Booking Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

      {/* Top Header / Navigation (Pine Green) */}
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Hero Section (Pine Green Left + Portrait with Floating Badges Right) */}
      <Hero onOpenConsultation={() => setConsultationOpen(true)} />

      {/* About Us High-Impact Statement */}
      <About onOpenConsultation={() => setConsultationOpen(true)} />

      {/* 3-Column Practice Area Cards with Dark Background Imagery */}
      <Services onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Interactive Values Component with Floating White Card */}
      <Values />

      {/* 4-Column Stat Counters with Hairline Dividers */}
      <Stats />

      {/* Panoramic Monochrome Chambers / Team Banner */}
      <Team />

      {/* Action / Consultation Section */}
      <CTA onOpenConsultation={() => setConsultationOpen(true)} />

      {/* Architectural Dark Grid Footer */}
      <Footer />
    </div>
  );
}
