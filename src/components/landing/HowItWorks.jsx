import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Send, Sparkles, FileSpreadsheet, ArrowRight, ArrowDown } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    { 
      id: 1, 
      title: "Snap a Photo", 
      description: "Take a picture of your receipt directly in the chat.", 
      icon: Camera,
      badge: "Easy"
    },
    { 
      id: 2, 
      title: "Send to Telegram", 
      description: "Forward the photo to our bot. No login required.", 
      icon: Send,
      badge: "Fast"
    },
    { 
      id: 3, 
      title: "AI Extraction", 
      description: "Our engine reads the merchant, date, and total instantly.", 
      icon: Sparkles,
      badge: "Smart"
    },
    { 
      id: 4, 
      title: "Sync to Sheets", 
      description: "Data appears in your Google Sheet, organized and ready.", 
      icon: FileSpreadsheet,
      badge: "Done"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-gradient-to-r from-transparent via-[#4FC27D]/5 to-transparent -translate-y-1/2 -skew-y-3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[#4FC27D] font-bold text-sm uppercase tracking-wider">
            Simple Workflow
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-6">
            From pocket to spreadsheet.
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Turn a crumpled receipt into structured data in four simple steps.
          </p>
        </div>

        {/* Steps Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              
              {/* Connector Arrow (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[25%] -right-[50%] w-full flex justify-center z-0 pointer-events-none opacity-30">
                  <ArrowRight className="w-8 h-8 text-[#4FC27D]" />
                </div>
              )}

              {/* Connector Arrow (Mobile) */}
              {index < steps.length - 1 && (
                <div className="lg:hidden absolute -bottom-8 left-1/2 -translate-x-1/2 z-0 opacity-30">
                  <ArrowDown className="w-6 h-6 text-[#4FC27D]" />
                </div>
              )}

              {/* The "Phone Mockup" Visual */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative mb-8"
              >
                {/* Phone Frame */}
                <div className="w-40 h-64 bg-slate-50 border-[6px] border-slate-100 rounded-[2.5rem] shadow-xl flex flex-col items-center justify-center relative overflow-hidden group-hover:border-[#4FC27D]/20 group-hover:shadow-[#4FC27D]/10 transition-all duration-500">
                  
                  {/* Screen Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50 opacity-50" />
                  
                  {/* Abstract UI Elements inside phone */}
                  <div className="absolute top-6 w-16 h-2 bg-slate-200 rounded-full opacity-50" />
                  <div className="absolute bottom-6 w-10 h-10 rounded-full border-2 border-slate-200 opacity-50" />

                  {/* Main Icon */}
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#4FC27D] group-hover:scale-110 transition-transform duration-500">
                    <step.icon className="w-8 h-8" />
                  </div>
                  
                  {/* Floating Badge */}
                  <div className="absolute bottom-16 bg-[#4FC27D]/10 px-3 py-1 rounded-full text-[10px] font-bold text-[#2E7D52] uppercase tracking-wide">
                    {step.badge}
                  </div>
                </div>

                {/* Step Number Bubble */}
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-full shadow-md border border-slate-100 flex items-center justify-center font-bold text-slate-300 group-hover:text-[#4FC27D] group-hover:border-[#4FC27D] transition-colors">
                  {index + 1}
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (index * 0.1) }}
              >
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#4FC27D] transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed px-2">
                  {step.description}
                </p>
              </motion.div>
            </div>
          ))}

        </div>

        {/* Optional: Add a subtle visual path behind on desktop */}
        <svg className="hidden lg:block absolute top-[30%] left-0 w-full h-24 pointer-events-none -z-10 opacity-20" preserveAspectRatio="none">
          <path d="M0,50 Q300,0 600,50 T1200,50" fill="none" stroke="#4FC27D" strokeWidth="2" strokeDasharray="8 8" />
        </svg>

      </div>
    </section>
  );
}