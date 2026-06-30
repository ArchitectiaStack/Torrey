import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesPillars from './components/ServicesPillars';
import ResidencesSection from './components/ResidencesSection';
import MaterialsSection from './components/MaterialsSection';
import StatsSection from './components/StatsSection';
import ProcessSection from './components/ProcessSection';
import TestimonialSlider from './components/TestimonialSlider';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-900 text-stone-200 selection:bg-gold-400 selection:text-dark-950 font-sans antialiased">
      {/* Header / Navigation bar */}
      <Header onOpenInquiry={() => setInquiryOpen(true)} />

      {/* Main Page Content */}
      <main className="relative overflow-x-hidden">
        {/* Full-width dramatic Hero Section */}
        <Hero />

        {/* 4 Pillars & Editorial Philosophy Block */}
        <ServicesPillars />

        {/* Homes Showcase Grid & Spec Spotlights */}
        <ResidencesSection />

        {/* Interactive Materials Discovery Accordions */}
        <MaterialsSection />

        {/* Gold Border Metrics Stats Section */}
        <StatsSection />

        {/* Interactive Process Timeline milestones */}
        <ProcessSection />

        {/* Fluid fade testimonials loop */}
        <TestimonialSlider />

        {/* Full input context custom inquiry panel */}
        <ContactSection />
      </main>

      {/* Fully styled directory Footer */}
      <Footer />

      {/* Master Real-time Estate Budget & Siting Estimator Modal */}
      <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </div>
  );
}
