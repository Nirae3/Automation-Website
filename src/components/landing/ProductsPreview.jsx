import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Mail, Calendar, FileText, Sparkles, Bot } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ProductsPreview() {
  const products = [
    {
      id: 'receipt-automation',
      title: 'Receipt Automation',
      description: 'Snap a photo, send via Telegram, and have it automatically saved to Google Drive with extracted data.',
      icon: Camera,
      color: 'emerald',
      status: 'Available Now',
      gradient: 'from-emerald-500 to-teal-600',
      features: ['Photo to Drive', 'AI Data Extraction', 'Auto-Organized']
    },
    {
      id: 'email-automation',
      title: 'Email Automation',
      description: 'Automatically categorize, label, and respond to emails based on custom rules and AI understanding.',
      icon: Mail,
      color: 'blue',
      status: 'Coming Soon',
      gradient: 'from-blue-500 to-cyan-600',
      features: ['Smart Sorting', 'Auto-Replies', 'Priority Detection']
    },
    {
      id: 'calendar-sync',
      title: 'Calendar Intelligence',
      description: 'Sync meetings across platforms, get AI-generated summaries, and never miss an important event.',
      icon: Calendar,
      color: 'purple',
      status: 'Coming Soon',
      gradient: 'from-purple-500 to-pink-600',
      features: ['Cross-Platform Sync', 'Smart Reminders', 'Meeting Prep']
    },
    {
      id: 'document-processing',
      title: 'Document Processing',
      description: 'Extract data from invoices, contracts, and forms automatically. Convert any document to structured data.',
      icon: FileText,
      color: 'orange',
      status: 'Coming Soon',
      gradient: 'from-orange-500 to-red-600',
      features: ['Data Extraction', 'Multi-Format Support', 'Workflow Integration']
    }
  ];

  return (
    <section id="products" className="py-24 bg-white">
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
            Our Products
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
            Automation solutions for every workflow
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Replace manual tasks with intelligent automation. More products launching soon.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link 
                to={product.status === 'Available Now' ? createPageUrl('ReceiptAutomation') : '#'}
                className="block group"
              >
                <div className="relative h-full bg-slate-50 rounded-3xl p-8 border-2 border-slate-100 hover:border-emerald-200 transition-all hover:shadow-xl hover:shadow-slate-200/50">
                  {/* Status badge */}
                  <div className="absolute top-6 right-6">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      product.status === 'Available Now' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-slate-200 text-slate-600'
                    }`}>
                      {product.status}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-6`}>
                    <product.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.map((feature, i) => (
                      <span key={i} className="text-xs font-medium px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  {product.status === 'Available Now' ? (
                    <div className="flex items-center gap-2 text-emerald-600 font-semibold group-hover:gap-3 transition-all">
                      Learn More
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-slate-400 font-semibold">
                      <Sparkles className="w-5 h-5" />
                      Coming Soon
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Products CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-slate-50 to-emerald-50 rounded-2xl p-6 border border-slate-100">
            <Bot className="w-12 h-12 text-emerald-600" />
            <div className="text-left">
              <p className="text-slate-900 font-semibold">Need a custom automation?</p>
              <p className="text-slate-600 text-sm">We build tailored solutions for your specific workflow.</p>
            </div>
            <Button
              className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-6 ml-4"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}