import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import HeroSection from '@/components/landing/HeroSection';
import ProductsPreview from '@/components/landing/ProductsPreview';
import ContactSection from '@/components/landing/ContactSection';
import Navbar from '@/components/landing/Navbar';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar scrolled={scrolled} />
      <HeroSection />
      <ProductsPreview />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">
                Auto<span className="text-emerald-400">mate</span>
              </h3>
              <p className="text-slate-400 mt-2 text-sm">
                Replacing manual tasks with intelligent automation.
              </p>
            </div>
            <div className="flex gap-8 text-sm text-slate-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
              <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} Automate. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}