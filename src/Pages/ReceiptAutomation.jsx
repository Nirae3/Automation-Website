import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  Send, 
  FolderOpen, 
  Sparkles,
  ArrowLeft,
  Check,
  ArrowRight,
  Clock,
  Shield,
  Zap,
  FileText,
  TrendingUp,
  Minus,
  Plus
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import Navbar from '@/components/landing/Navbar';

export default function ReceiptAutomation() {
  const [receiptsPerWeek, setReceiptsPerWeek] = useState(20);
  const [minutesPerReceipt, setMinutesPerReceipt] = useState(3);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculations
  const weeklyMinutesSaved = receiptsPerWeek * minutesPerReceipt;
  const monthlyHoursSaved = (weeklyMinutesSaved * 4) / 60;
  const yearlyHoursSaved = monthlyHoursSaved * 12;
  const yearlyCostSavings = yearlyHoursSaved * 25;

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

  const features = [
    {
      icon: Camera,
      title: "Snap & Send",
      description: "Just take a photo and send via Telegram. No apps to download, no forms to fill."
    },
    {
      icon: Sparkles,
      title: "AI Extraction",
      description: "Automatically reads merchant, amount, date, items, and more with 99% accuracy."
    },
    {
      icon: FolderOpen,
      title: "Auto-Organized",
      description: "Saves to Google Drive with searchable data, organized by date and category."
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "End-to-end encryption. We never permanently store your receipts."
    },
    {
      icon: Clock,
      title: "Save Hours Weekly",
      description: "Eliminate manual data entry and never lose a receipt again."
    },
    {
      icon: FileText,
      title: "Export Ready",
      description: "Data formatted for accounting software, tax prep, and expense reports."
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar scrolled={scrolled} />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Background decoration */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Link 
            to={createPageUrl('Home')} 
            className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300 text-sm font-medium">Receipt Automation</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Never manually enter receipt data again
              </h1>
              
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Snap a photo of your receipt, send it via Telegram, and watch it automatically appear in your Google Drive—organized and data-extracted.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-8"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  See How It Works
                </Button>
              </div>
            </motion.div>

            {/* Visual Demo */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-20 bg-slate-800 rounded-[3rem] p-3 shadow-2xl">
                <div className="bg-slate-900 rounded-[2.5rem] p-6 h-[500px] flex flex-col">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-700">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                      <Send className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Receipt Bot</p>
                      <p className="text-emerald-400 text-xs">Online</p>
                    </div>
                  </div>

                  <div className="flex-1 py-6 space-y-4">
                    <motion.div
                      className="flex justify-end"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                    >
                      <div className="bg-emerald-500 rounded-2xl rounded-tr-md p-3 max-w-[200px]">
                        <div className="bg-white/20 rounded-lg p-4 mb-2 flex items-center justify-center">
                          <Camera className="w-8 h-8 text-white/80" />
                        </div>
                        <p className="text-white text-xs">receipt_photo.jpg</p>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex justify-start"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5 }}
                    >
                      <div className="bg-slate-700 rounded-2xl rounded-tl-md p-4 max-w-[220px]">
                        <p className="text-white text-sm mb-3">✅ Receipt processed!</p>
                        <div className="bg-slate-600 rounded-lg p-3 space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Store:</span>
                            <span className="text-white">Walmart</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Total:</span>
                            <span className="text-emerald-400 font-semibold">$45.67</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Date:</span>
                            <span className="text-white">Jan 15, 2025</span>
                          </div>
                        </div>
                        <p className="text-emerald-400 text-xs mt-3 flex items-center gap-1">
                          <FolderOpen className="w-3 h-3" />
                          Saved to Google Drive
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Everything you need
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              A complete solution that handles the entire workflow—from capturing receipts to organizing them in the cloud.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              How it works
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Four simple steps to automate your receipt management.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 h-full relative">
                  <div className="absolute -top-4 -right-2 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.number}
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 mb-4">{step.description}</p>
                  <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <Check className="w-4 h-4" />
                    {step.highlight}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Calculate your time savings
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Adjust to match your workflow and see how much time you'll save.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Calculator */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                <h3 className="text-xl font-semibold text-slate-900 mb-8">
                  Adjust to match your workflow
                </h3>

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
                  💡 Based on an average value of $25/hour for your time. Actual savings may vary.
                </p>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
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

              <div className="mt-8 space-y-4">
                <h4 className="font-semibold text-slate-900">Beyond time savings:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {["No more lost receipts", "Instant expense reports", "Tax-ready documentation", "Reduced human error"].map((benefit, i) => (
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

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to automate your receipts?
            </h2>
            <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
              Join businesses saving hours every week. Setup takes less than 5 minutes.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-10 py-6 text-lg shadow-xl"
              >
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-10 py-6 text-lg border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                Schedule a Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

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
              <Link to={createPageUrl('Home')} className="hover:text-white transition-colors">Home</Link>
              <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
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