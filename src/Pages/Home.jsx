import React from 'react';
import Navbar from '../components/landing/Navbar'; 
import HeroSection from "../components/landing/HeroSection";
import HowItWorks from "../components/landing/HowItWorks";
import BenefitsSection from "../components/landing/BenefitsSection";
import ContactSection from "../components/landing/ContactSection";

export default function Home() {
  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      <Navbar />

      <main>
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. ROI Calculator (High Impact Section) */}
        <div id="benefits" className="relative z-20">
          <BenefitsSection />
        </div>

        {/* 3. Process: How does it work? */}
        <div id="how-it-works">
          <HowItWorks />
        </div>

        {/* 4. Action: Contact Form */}
        <div id="contact">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}