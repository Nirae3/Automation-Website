import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, ArrowRight } from 'lucide-react';

export default function BenefitsSection() {
  const [receiptsPerWeek, setReceiptsPerWeek] = useState(20);
  const [minutesPerReceipt, setMinutesPerReceipt] = useState(3);

  const weeklyMinutesSaved = receiptsPerWeek * minutesPerReceipt;
  const yearlyHoursSaved = (weeklyMinutesSaved * 4 * 12) / 60;
  const yearlyCostSavings = yearlyHoursSaved * 25; 

  return (
    <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
               <div className="h-px w-8 bg-[#4FC27D]"></div>
               <span className="text-[#4FC27D] font-bold text-sm uppercase tracking-wider">ROI Calculator</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Stop wasting money on <br />
              <span className="text-[#4FC27D]">manual data entry.</span>
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Every minute you spend typing numbers into Excel is money lost. 
              Our automation pays for itself in the first week.
            </p>

            <div className="space-y-6">
              <BenefitItem 
                icon={<Clock className="w-5 h-5 text-[#4FC27D]" />}
                title="Reclaim your time"
                desc="Focus on growing your business, not administrative busywork."
              />
              <BenefitItem 
                icon={<TrendingUp className="w-5 h-5 text-blue-500" />}
                title="Tax-ready instantly"
                desc="Never scramble during tax season again. Your data is always ready."
              />
            </div>
          </motion.div>

          {/* Right: Calculator Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 border border-slate-100 relative"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-8">Adjust to your workflow</h3>

            <SliderGroup 
              label="Receipts per week" 
              value={receiptsPerWeek} 
              min={5} max={100} 
              onChange={setReceiptsPerWeek} 
              unit=""
            />
            
            <SliderGroup 
              label="Minutes per receipt" 
              value={minutesPerReceipt} 
              min={1} max={15} 
              onChange={setMinutesPerReceipt} 
              unit="m"
            />

            {/* Result Box */}
            <div className="mt-8 bg-[#4FC27D] rounded-2xl p-6 text-center text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-110" />
              
              <p className="text-emerald-50 text-xs font-bold uppercase tracking-widest mb-1 relative z-10">Annual Value Created</p>
              <div className="text-5xl font-bold tracking-tight mb-4 relative z-10">
                ${Math.round(yearlyCostSavings).toLocaleString()}
              </div>
              <div className="pt-4 border-t border-white/20 flex justify-center gap-4 text-xs font-medium text-white/90 relative z-10">
                <span>{Math.round(yearlyHoursSaved)} hours saved/yr</span>
                <span>•</span>
                <span>$25/hr avg rate</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function BenefitItem({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-slate-100">
      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-bold text-slate-900">{title}</h4>
        <p className="text-slate-500 text-sm mt-1">{desc}</p>
      </div>
    </div>
  );
}

function SliderGroup({ label, value, min, max, onChange, unit }) {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <label className="text-slate-500 font-medium">{label}</label>
        <span className="text-2xl font-bold text-[#4FC27D]">{value}{unit}</span>
      </div>
      <input 
        type="range" min={min} max={max} value={value} 
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#4FC27D]"
      />
    </div>
  );
}