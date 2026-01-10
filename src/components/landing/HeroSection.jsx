import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, FileSpreadsheet, Check, Sparkles, Zap } from 'lucide-react';
import { Button } from "@/components/ui/button";
import imgReceipts from "../../assets/Reciepts_only.png";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white selection:bg-emerald-100 selection:text-emerald-900">

      {/* --- Dynamic Background Elements (The "Not Boring" Part) --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `radial-gradient(#cbd5e1 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />

        {/* Colorful Gradient Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-emerald-200/40 rounded-full blur-[100px]" />
        <div className="absolute top-[20%] right-[40%] w-[300px] h-[300px] bg-blue-200/30 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* --- LEFT COLUMN: TEXT CONTENT --- */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            {/* Vibrant Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-full px-4 py-1.5 mb-8 shadow-sm cursor-default transition-transform hover:scale-105">
              <Sparkles className="w-4 h-4 text-emerald-500 fill-emerald-500" />
              <span className="text-emerald-800 text-sm font-semibold tracking-wide">AI-Powered Extraction</span>
            </div>

            {/* Headline with Gradient Text */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Turn chaos into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500">
                clarity.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
              Don't let receipts pile up. Snap a photo, send it to Telegram, and watch as we magically extract the data into your spreadsheets.
            </p>

            {/* Buttons with subtle glow */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full h-14 px-8 text-lg font-medium shadow-lg shadow-emerald-500/25 transition-all hover:translate-y-[-2px]"
                onClick={() => document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Automating <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-emerald-600 hover:border-emerald-200 rounded-full h-14 px-8 text-lg transition-all"
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See Demo
              </Button>
            </div>

            {/* Stats / Trust */}
            <div className="flex items-center gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <Zap className="w-4 h-4" />
                </div>
                <span>Avg. 3s processing</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Check className="w-4 h-4" />
                </div>
                <span>99% Accuracy</span>
              </div>
            </div>
          </motion.div>

          {/* --- RIGHT COLUMN: IMAGE & ANIMATION --- */}
          <div className="relative mt-10 lg:mt-0 flex justify-center perspective-1000">

             {/* Decorative Elements behind image */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-emerald-100/50 to-transparent rounded-full blur-3xl -z-10" />
             <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-100 rounded-full blur-xl opacity-60 animate-pulse" />

            {/* Main Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              // !!! RESIZE IMAGE HERE IF NEEDED !!!
              className="relative z-10 w-full max-w-[500px]" 
            >
              <img 
                src={imgReceipts} 
                alt="Pile of crumpled receipts" 
                className="w-full h-auto drop-shadow-2xl"
              />

              {/* SCANNING ANIMATION */}
              {/* Beam */}
              <motion.div 
                className="absolute left-[-10%] right-[-10%] h-[2px] bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,1)] z-20"
                animate={{ top: ["10%", "90%", "10%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Scan Gradient Trail */}
              <motion.div 
                className="absolute left-[-10%] right-[-10%] h-24 bg-gradient-to-b from-emerald-400/20 to-transparent z-10"
                animate={{ top: ["10%", "90%", "10%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating Data Cards - Styled to look like extracted fields */}
              <DataCard 
                label="Merchant" 
                value="Starbucks" 
                icon={<Sparkles className="w-3 h-3 text-amber-500" />}
                top="15%" left="-15%" delay={0.8} 
              />
              <DataCard 
                label="Total" 
                value="$24.50" 
                isHighlight 
                icon={<FileSpreadsheet className="w-3 h-3 text-white" />}
                top="45%" right="-10%" delay={1.1} 
              />
               <DataCard 
                label="Date" 
                value="Jan 09" 
                icon={<Camera className="w-3 h-3 text-blue-500" />}
                bottom="15%" left="-5%" delay={1.4} 
              />

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Styled Data Card Component
function DataCard({ label, value, icon, top, bottom, left, right, delay, isHighlight }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.5, type: "spring" }}
      className={`absolute px-4 py-2.5 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-3 z-30 cursor-default hover:scale-105 transition-transform
        ${isHighlight 
          ? 'bg-slate-900 border border-slate-800 text-white' 
          : 'bg-white/95 backdrop-blur-md border border-white/50 text-slate-800'
        }`}
      style={{ top, bottom, left, right }}
    >
      <div className={`p-1.5 rounded-lg ${isHighlight ? 'bg-slate-800' : 'bg-slate-100'}`}>
        {icon}
      </div>
      <div>
        <p className={`text-[10px] uppercase font-bold tracking-wider ${isHighlight ? 'text-slate-400' : 'text-slate-400'}`}>
          {label}
        </p>
        <p className="text-sm font-bold leading-none">{value}</p>
      </div>
    </motion.div>
  );
}