/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Terminal, ArrowUpRight, Sparkles } from "lucide-react";
import Navigation from "./components/Navigation";
import BentoGrid from "./components/BentoGrid";
import ApiPlayground from "./components/ApiPlayground";
import PricingEngine from "./components/PricingEngine";
import MobileAccordion from "./components/MobileAccordion";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg relative overflow-x-hidden select-none">
      {/* Absolute Header Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none z-0">
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-brand-accent/10 blur-[120px]" />
        <div className="absolute top-0 inset-0 developer-grid opacity-[0.25] animate-grid-flow [mask-image:linear-gradient(to_bottom,black_40%,transparent_95%)]" />
      </div>

      {/* Global Sticky Navigation */}
      <Navigation />

      {/* Main Page Content wrapper */}
      <main id="app-main-content" className="relative z-10 pt-28">
        {/* HERO SECTION */}
        <section id="hero" className="relative pt-16 pb-20 md:pt-24 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-brand-border text-[10px] font-mono text-zinc-400 font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
              Edge Compilation Layer v1.2 Release
            </span>
          </div>

          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.1] mb-6">
            The Edge Isolation <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-violet to-brand-amber">AI Execution</span> Network
          </h1>

          <p className="font-sans text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
            A secure, multi-region developer cloud designed to host low-latency API workloads. Deploy pre-authenticated micro-containers with persistent multiplexed database connection caching.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              id="hero-cta-sandbox"
              href="#playground"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-accent hover:bg-brand-accent-hover text-white font-sans text-xs font-bold shadow-lg shadow-brand-accent/15 transition-all duration-150 active:scale-[0.98]"
            >
              Initialize API Sandbox
              <Terminal className="w-4 h-4" />
            </a>
            <a
              id="hero-cta-pricing"
              href="#pricing"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 border border-brand-border hover:border-zinc-700 text-zinc-300 font-sans text-xs font-bold transition-all duration-150 active:scale-[0.98]"
            >
              Calculate Spec Quotas
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Micro Telemetry statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-2xl bg-brand-card/40 border border-brand-border/60 max-w-5xl mx-auto backdrop-blur-sm relative overflow-hidden">
            <div className="p-4 text-center">
              <span className="font-mono text-xs text-zinc-500 uppercase block mb-1">Global Nodes</span>
              <span className="font-mono text-lg font-bold text-white block">1,482 PoPs</span>
              <span className="font-sans text-[10px] text-brand-emerald mt-0.5 inline-block">● Active Uplink</span>
            </div>
            <div className="p-4 text-center border-l border-brand-border/40">
              <span className="font-mono text-xs text-zinc-500 uppercase block mb-1">Avg Latency</span>
              <span className="font-mono text-lg font-bold text-white block">7.42ms</span>
              <span className="font-sans text-[10px] text-zinc-500 mt-0.5 inline-block">Edge connection</span>
            </div>
            <div className="p-4 text-center border-l border-brand-border/40">
              <span className="font-mono text-xs text-zinc-500 uppercase block mb-1">Active Containers</span>
              <span className="font-mono text-lg font-bold text-white block">42,801+</span>
              <span className="font-sans text-[10px] text-brand-emerald mt-0.5 inline-block">Healthy thread</span>
            </div>
            <div className="p-4 text-center border-l border-brand-border/40">
              <span className="font-mono text-xs text-zinc-500 uppercase block mb-1">Monthly Traffic</span>
              <span className="font-mono text-lg font-bold text-white block">2.1 Billion</span>
              <span className="font-sans text-[10px] text-zinc-500 mt-0.5 inline-block">Secure requests</span>
            </div>
          </div>
        </section>

        {/* BENTO GRID DISPLAY SECTION */}
        <BentoGrid />

        {/* CODE PLAYGROUND SANDBOX */}
        <ApiPlayground />

        {/* PRICING ENGINE CALCULATOR */}
        <PricingEngine />

        {/* FAQ SYSTEM COLLAPSIBLE ACCORDION */}
        <MobileAccordion />
      </main>

      {/* GLOBAL FOOTER */}
      <Footer />
    </div>
  );
}
