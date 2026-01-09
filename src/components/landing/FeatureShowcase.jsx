import React from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  Send, 
  FolderOpen, 
  Zap, 
  Clock, 
  Shield, 
  FileText,
  Bot,
  Cloud
} from 'lucide-react';

export default function FeatureShowcase() {
  const features = [
    {
      icon: Camera,
      title: "Snap & Send",
      description: "Just take a photo of any receipt and send it through Telegram. No apps to download, no forms to fill.",
      color: "emerald"
    },
    {
      icon: Bot,
      title: "AI Extraction",
      description: "Our intelligent system reads and extracts all key information—merchant, amount, date, items—automatically.",
      color: "teal"
    },
    {
      icon: Cloud,
      title: "Auto-Organized",
      description: "Everything saves directly to your Google Drive, neatly organized in folders with searchable data.",
      color: "cyan"
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Your data is encrypted end-to-end. We never store your receipts on our servers permanently.",
      color: "slate"
    },
    {
      icon: Clock,
      title: "Save Hours Weekly",
      description: "No more manual data entry or lost receipts. Reclaim your time for what actually matters.",
      color: "emerald"
    },
    {
      icon: FileText,
      title: "Export Ready",
      description: "All extracted data is formatted and ready for accounting software, tax preparation, or expense reports.",
      color: "teal"
    }
  ];

  const colorStyles = {
    emerald: {
      bg: "bg-emerald-50",
      icon: "bg-emerald-100 text-emerald-600",
      border: "border-emerald-100"
    },
    teal: {
      bg: "bg-teal-50",
      icon: "bg-teal-100 text-teal-600",
      border: "border-teal-100"
    },
    cyan: {
      bg: "bg-cyan-50",
      icon: "bg-cyan-100 text-cyan-600",
      border: "border-cyan-100"
    },
    slate: {
      bg: "bg-slate-50",
      icon: "bg-slate-100 text-slate-600",
      border: "border-slate-100"
    }
  };

  return (
    <section id="features" className="py-24 bg-white">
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
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
            Everything you need to automate receipts
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            A complete solution that handles the entire workflow—from capturing receipts to organizing them in the cloud.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = colorStyles[feature.color];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`group relative p-8 rounded-3xl border ${colors.border} ${colors.bg} transition-all hover:shadow-xl hover:shadow-slate-200/50`}
              >
                <div className={`w-14 h-14 rounded-2xl ${colors.icon} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}