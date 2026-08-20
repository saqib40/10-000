import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PhilosophicalManifesto } from './components/PhilosophicalManifesto';
import { ProjectCalculator } from './components/ProjectCalculator';
import { TechStackShowcase } from './components/TechStackShowcase';
import { SyndicateProfiles } from './components/SyndicateProfiles';
import { PricingGuarantee } from './components/PricingGuarantee';
import { ProjectIntakeModal } from './components/ProjectIntakeModal';
import { Footer } from './components/Footer';
import { ArrowUpRight } from 'lucide-react';

export function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [prefilledTopic, setPrefilledTopic] = useState('');

  const handleOpenBooking = (topic = '') => {
    setPrefilledTopic(topic);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f1] text-[#121212] font-sans selection:bg-black selection:text-white">
      
      {/* Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking('')} />

      {/* Core Minimal Sections */}
      <main>
        <Hero onOpenBooking={() => handleOpenBooking('')} />
        <PhilosophicalManifesto />
        <ProjectCalculator onOpenBooking={() => handleOpenBooking('')} />
        <TechStackShowcase onOpenBooking={handleOpenBooking} />
        <SyndicateProfiles />
        <PricingGuarantee onOpenBooking={() => handleOpenBooking('')} />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking('')} />

      {/* Intake / WhatsApp Modal */}
      <ProjectIntakeModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialTopic={prefilledTopic}
      />

      {/* Subtle Floating Contact Pill */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          onClick={() => handleOpenBooking('')}
          className="flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#121212] text-white text-xs font-medium shadow-lg hover:bg-[#2a2a2a] transition-all cursor-pointer"
        >
          <span>Commission (₹10k)</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}

export default App;
