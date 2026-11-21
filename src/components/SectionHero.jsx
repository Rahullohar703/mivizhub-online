import React from 'react';
import { motion } from 'framer-motion';
import Container from './ui/Container';
import Section from './ui/Section';
import { ArrowFillButton } from './ui/arrow-fill-button';
import { ArrowRight, ArrowDown } from 'lucide-react';

export default function SectionHero({ onOpenBooking }) {
  return (
    <Section id="hero" className="pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-b from-slate-50 via-white to-blue-50/30 text-slate-900 border-b border-slate-200 relative overflow-hidden">
      {/* High-Attention Vibrant Ambient Background Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.12)_0%,rgba(14,165,233,0.06)_40%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/4 -right-40 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Subtle modern tech grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:24px_24px]" 
        aria-hidden="true" 
      />

      <Container className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">
        
        {/* Eyebrow Badge with Real Emoji and Pulsing Live Dot */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200 mb-6 shadow-sm shadow-blue-500/10 backdrop-blur-sm hover:scale-105 transition-transform duration-200"
        >
          <span className="text-sm">🚀</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
          </span>
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-700">
            Growth &amp; AI Automation for Industry
          </span>
        </motion.div>

        {/* Primary Headline with Consistent Typography */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6 max-w-5xl mx-auto"
        >
          Build a Stronger Business. Win More Opportunities.{' '}
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent drop-shadow-xs">
            Automate the Work Holding You Back.
          </span>
        </motion.h1>

        {/* Body Copy with Clean Hierarchy (No AI Slop) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-8 space-y-2.5 px-2"
        >
          <p className="font-sans text-base sm:text-lg md:text-xl text-slate-700 font-medium leading-relaxed">
            We help construction, real estate, engineering, manufacturing, and operations-heavy businesses attract better customers, convert more enquiries, and streamline everyday operations.
          </p>
          <p className="font-sans text-xs sm:text-sm md:text-base text-slate-500 font-normal">
            From marketing and lead generation to AI-powered automation, we build systems designed around how your industry actually works.
          </p>
        </motion.div>

        {/* CTAs with ArrowFillButton (Fully Responsive on Mobile) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto mb-6 px-4"
        >
          {/* Primary Action Button */}
          <ArrowFillButton 
            onClick={() => onOpenBooking ? onOpenBooking('Growth Strategy Call') : null}
            btnText="Book Your Growth Strategy Call"
            size="lg"
            bgColor="#0f172a"
            textColor="#ffffff"
            fillBgColor="#2563eb"
            fillTextColor="#ffffff"
            arrowColor="#ffffff"
            hoverArrowColor="#ffffff"
            className="w-full sm:w-auto shadow-xl shadow-slate-900/15 hover:shadow-2xl hover:shadow-blue-600/25 transition-all duration-300"
          />

          {/* Secondary Action Button */}
          <ArrowFillButton 
            btnText="Explore Our Solutions" 
            href="#solutions" 
            size="lg"
            bgColor="#ffffff"
            textColor="#0f172a"
            fillBgColor="#2563eb"
            fillTextColor="#ffffff"
            arrowColor="#ffffff"
            hoverArrowColor="#ffffff"
            className="w-full sm:w-auto border-2 border-slate-200 hover:border-blue-600 shadow-sm hover:shadow-md transition-all duration-300"
          />
        </motion.div>

        {/* Trust Line */}
        <p className="font-sans text-xs sm:text-sm text-slate-500 font-semibold mb-10">
          Built for businesses where projects, people, operations, and sales are complex.
        </p>

        {/* Hero Interactive Visual Showcase: High-End System Console */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-5xl mx-auto px-2"
        >
          <div className="relative group">
            {/* Ambient dynamic glow halo */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 opacity-25 blur-lg group-hover:opacity-40 transition-all duration-500" />
            
            <div className="relative bg-white/95 backdrop-blur-xl border-2 border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl">
              
              {/* Console Header Bar */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100 text-xs text-slate-500 font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="ml-2 font-sans font-bold text-slate-700 hidden sm:inline">
                    MivizHub Operations Engine • Live Flow
                  </span>
                </div>
                <div className="flex items-center gap-2 font-sans font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60 text-[11px]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Autonomous Pipeline Active</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-5">
                
                {/* Node 1: Inbound Lead Capture */}
                <motion.div 
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex items-center gap-3 text-left w-full p-3.5 rounded-2xl bg-gradient-to-b from-blue-50/60 to-slate-50 border border-blue-200/80 hover:border-blue-400 hover:shadow-lg transition-all duration-200 cursor-default"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-xl shadow-md shadow-blue-500/25">
                    🔍
                  </div>
                  <div>
                    <span className="font-sans text-[11px] font-extrabold text-blue-600 uppercase tracking-wider block">Stage 01 • Discovery</span>
                    <h4 className="font-heading text-sm font-bold text-slate-900 leading-snug">SEO &amp; Local Maps</h4>
                    <span className="font-sans text-xs text-slate-500">Nearby high-intent buyers find you first</span>
                  </div>
                </motion.div>

                {/* Connector Arrow */}
                <div className="flex text-blue-500 items-center justify-center py-1 md:py-0">
                  <ArrowRight className="hidden md:block w-5 h-5 animate-pulse text-blue-600" />
                  <ArrowDown className="md:hidden w-4 h-4 animate-bounce text-blue-600" />
                </div>

                {/* Node 2: AI Qualification */}
                <motion.div 
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex items-center gap-3 text-left w-full p-3.5 rounded-2xl bg-gradient-to-b from-indigo-50/70 to-slate-50 border border-indigo-200/80 hover:border-indigo-400 hover:shadow-lg transition-all duration-200 cursor-default"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 text-xl shadow-md shadow-indigo-500/25">
                    🤖
                  </div>
                  <div>
                    <span className="font-sans text-[11px] font-extrabold text-indigo-700 uppercase tracking-wider block">Stage 02 • 24/7 AI Ops</span>
                    <h4 className="font-heading text-sm font-bold text-slate-900 leading-snug">Instant Qualification</h4>
                    <span className="font-sans text-xs text-slate-500">&lt;60s response to all calls &amp; inquiries</span>
                  </div>
                </motion.div>

                {/* Connector Arrow */}
                <div className="flex text-emerald-500 items-center justify-center py-1 md:py-0">
                  <ArrowRight className="hidden md:block w-5 h-5 animate-pulse text-emerald-600" />
                  <ArrowDown className="md:hidden w-4 h-4 animate-bounce text-emerald-600" />
                </div>

                {/* Node 3: Revenue Pipeline */}
                <motion.div 
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="flex-1 flex items-center gap-3 text-left w-full p-3.5 rounded-2xl bg-gradient-to-b from-emerald-50/60 to-slate-50 border border-emerald-200/80 hover:border-emerald-400 hover:shadow-lg transition-all duration-200 cursor-default"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 text-xl shadow-md shadow-emerald-500/25">
                    📈
                  </div>
                  <div>
                    <span className="font-sans text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider block">Stage 03 • Revenue</span>
                    <h4 className="font-heading text-sm font-bold text-slate-900 leading-snug">Quotation &amp; Follow-up</h4>
                    <span className="font-sans text-xs text-slate-500">Automated deal tracking into your CRM</span>
                  </div>
                </motion.div>

              </div>

              {/* Bottom Quick Metric Ticker with Enhanced Visuals */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80">
                  <span>⚡</span> &lt;60s Inbound Response
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80">
                  <span>📞</span> Zero Missed Enquiries
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80">
                  <span>🛠️</span> Integrates With Your Stack
                </span>
              </div>
            </div>
          </div>
        </motion.div>

      </Container>
    </Section>
  );
}
