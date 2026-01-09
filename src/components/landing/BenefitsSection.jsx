import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, TrendingUp, Minus, Plus } from 'lucide-react';

export default function BenefitsSection() {
  const [receiptsPerWeek, setReceiptsPerWeek] = useState(20);
  const [minutesPerReceipt, setMinutesPerReceipt] = useState(3);

  // Calculations
  const weeklyMinutesSaved = receiptsPerWeek * minutesPerReceipt;
  const monthlyHoursSaved = (weeklyMinutesSaved * 4) / 60;
  const yearlyHoursSaved = monthlyHoursSaved * 12;
  const yearlyCostSavings = yearlyHoursSaved * 25; // Assuming $25/hour value

  const stats = [
    {
      value: `${Math.round(weeklyMinutesSaved)}`,
      unit: "min",
      label: "Saved per week",
      color: "emerald"
    },
    {
      value: `${monthlyHoursSaved.toFixed(1)}`,
      unit: "hrs",
      label: "Saved per month",
      color: "teal"
    },
    {
      value: `${Math.round(yearlyHoursSaved)}`,
      unit: "hrs",
      label: "Saved per year",
      color: "cyan"
    },
    {
      value: `$${Math.round(yearlyCostSavings).toLocaleString()}`,
      unit: "",
      label: "Annual value",
      color: "emerald"
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
            ROI Calculator
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
            Calculate your time savings
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            See how much time and money you could save by automating your receipt management.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Calculator */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <h3 className="text-xl font-semibold text-slate-900 mb-8">
                Adjust to match your workflow
              </h3>

              {/* Receipts per week slider */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-slate-600 font-medium">
                    Receipts processed per week
                  </label>
                  <span className="text-2xl font-bold text-emerald-600">
                    {receiptsPerWeek}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setReceiptsPerWeek(Math.max(5, receiptsPerWeek - 5))}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-emerald-500 transition-colors"
                  >
                    <Minus className="w-4 h-4 text-slate-600" />
                  </button>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={receiptsPerWeek}
                    onChange={(e) => setReceiptsPerWeek(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
                  />
                  <button
                    onClick={() => setReceiptsPerWeek(Math.min(100, receiptsPerWeek + 5))}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-emerald-500 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>

              {/* Minutes per receipt slider */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-slate-600 font-medium">
                    Minutes spent per receipt (manual)
                  </label>
                  <span className="text-2xl font-bold text-emerald-600">
                    {minutesPerReceipt}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setMinutesPerReceipt(Math.max(1, minutesPerReceipt - 1))}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-emerald-500 transition-colors"
                  >
                    <Minus className="w-4 h-4 text-slate-600" />
                  </button>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={minutesPerReceipt}
                    onChange={(e) => setMinutesPerReceipt(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-emerald-500"
                  />
                  <button
                    onClick={() => setMinutesPerReceipt(Math.min(10, minutesPerReceipt + 1))}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-emerald-500 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-500 bg-white rounded-xl p-4 border border-slate-100">
                💡 Based on an average value of $25/hour for your time. Actual savings may vary based on your specific workflow.
              </p>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`p-6 rounded-3xl ${
                    index === 3 
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white col-span-2' 
                      : 'bg-slate-50 border border-slate-100'
                  }`}
                >
                  <div className={`flex items-baseline gap-1 mb-2 ${index === 3 ? 'justify-center' : ''}`}>
                    <span className={`text-4xl md:text-5xl font-bold ${index === 3 ? 'text-white' : 'text-slate-900'}`}>
                      {stat.value}
                    </span>
                    <span className={`text-xl font-medium ${index === 3 ? 'text-white/80' : 'text-slate-400'}`}>
                      {stat.unit}
                    </span>
                  </div>
                  <p className={`text-sm font-medium ${index === 3 ? 'text-white/80 text-center' : 'text-slate-500'}`}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Additional benefits */}
            <div className="mt-8 space-y-4">
              <h4 className="font-semibold text-slate-900">Beyond time savings:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "No more lost receipts",
                  "Instant expense reports",
                  "Tax-ready documentation",
                  "Reduced human error"
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-600">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-3 h-3 text-emerald-600" />
                    </div>
                    {benefit}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}