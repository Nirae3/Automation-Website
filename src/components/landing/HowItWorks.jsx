import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Send, Sparkles, FolderOpen, ArrowRight, Check } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: Camera,
      title: "Take a Photo",
      description: "Snap a picture of your receipt using your phone's camera. Any angle, any lighting—our AI handles it.",
      highlight: "Works with any receipt format"
    },
    {
      number: "02",
      icon: Send,
      title: "Send via Telegram",
      description: "Forward the photo to our dedicated Telegram bot. No signup, no login—just send and done.",
      highlight: "Instant processing"
    },
    {
      number: "03",
      icon: Sparkles,
      title: "AI Processes It",
      description: "Our intelligent system extracts all relevant data: store name, date, items, totals, and more.",
      highlight: "99% accuracy rate"
    },
    {
      number: "04",
      icon: FolderOpen,
      title: "Saved to Drive",
      description: "The receipt image and extracted data are automatically saved to your Google Drive, organized by date.",
      highlight: "Searchable & organized"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
            Four simple steps to freedom
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            No complicated setup. No learning curve. Just a seamless workflow that saves you hours every week.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-full relative z-10 hover:shadow-lg transition-shadow">
                  {/* Step number */}
                  <div className="absolute -top-4 -right-2 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/30">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8 text-emerald-600" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Highlight */}
                  <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <Check className="w-4 h-4" />
                    {step.highlight}
                  </div>
                </div>

                {/* Arrow (mobile & tablet) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <ArrowRight className="w-6 h-6 text-emerald-300 rotate-90 md:rotate-0" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Demo preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  See it in action
                </h3>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Watch how a simple photo transforms into organized, searchable data in your Google Drive—all in under 30 seconds.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/10 rounded-full px-4 py-2 text-white text-sm backdrop-blur-sm">
                    ⚡ Instant processing
                  </div>
                  <div className="bg-white/10 rounded-full px-4 py-2 text-white text-sm backdrop-blur-sm">
                    🔒 Secure & private
                  </div>
                  <div className="bg-white/10 rounded-full px-4 py-2 text-white text-sm backdrop-blur-sm">
                    📁 Auto-organized
                  </div>
                </div>
              </div>

              {/* Visual representation */}
              <div className="flex items-center justify-center gap-4">
                <motion.div
                  className="w-20 h-28 bg-white rounded-xl shadow-2xl flex items-center justify-center"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Camera className="w-8 h-8 text-slate-400" />
                </motion.div>
                <ArrowRight className="w-6 h-6 text-emerald-400" />
                <motion.div
                  className="w-20 h-28 bg-emerald-500 rounded-xl shadow-2xl flex items-center justify-center"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                >
                  <Sparkles className="w-8 h-8 text-white" />
                </motion.div>
                <ArrowRight className="w-6 h-6 text-emerald-400" />
                <motion.div
                  className="w-20 h-28 bg-white rounded-xl shadow-2xl flex items-center justify-center"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                >
                  <FolderOpen className="w-8 h-8 text-emerald-600" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}