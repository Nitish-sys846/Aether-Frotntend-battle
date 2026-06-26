/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Terminal, Shield, Cpu, RefreshCw, Layers, CheckCircle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const linksSection = [
    {
      title: "Core Platform",
      links: [
        { label: "Edge Functions", href: "#features" },
        { label: "Predictive Warmup", href: "#features" },
        { label: "Pricing Structure", href: "#pricing" },
        { label: "API Simulator", href: "#playground" }
      ]
    },
    {
      title: "System Integrity",
      links: [
        { label: "Security VPC", href: "#" },
        { label: "HIPAA & SOC2", href: "#" },
        { label: "Status Monitor", href: "#features" },
        { label: "Service Level Agreement", href: "#pricing" }
      ]
    },
    {
      title: "Developer Resources",
      links: [
        { label: "Documentation Core", href: "#" },
        { label: "Discord Community", href: "#" },
        { label: "GitHub Repository", href: "#" },
        { label: "Enterprise Support", href: "#faq" }
      ]
    }
  ];

  return (
    <footer id="app-footer" className="bg-brand-bg border-t border-brand-border/60 pt-16 pb-8 text-zinc-400 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo and Brand tagline */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-brand-border flex items-center justify-center">
                <Terminal className="w-4 h-4 text-brand-accent" />
              </div>
              <span className="font-mono text-sm font-bold tracking-wider uppercase text-white">
                AETHER PLATFORM
              </span>
            </div>
            <p className="font-sans text-xs text-zinc-500 leading-relaxed max-w-sm mb-6">
              A high-performance, developer-first edge execution platform designed for ultra-low latency AI integration, persistent pooling, and multi-region micro-container hosting.
            </p>
            {/* Live Infrastructure Card */}
            <div className="p-4 rounded-xl bg-brand-card border border-brand-border/80 max-w-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="font-sans text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                  SYSTEM INTEGRITY STATUS
                </span>
                <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono font-medium">
                  <CheckCircle className="w-3 h-3 text-emerald-500" />
                  99.999% OPERATIONAL
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-brand-border/40 font-mono text-[10px]">
                <div className="flex flex-col">
                  <span className="text-zinc-500">P99 Gateway Latency</span>
                  <span className="text-white font-medium">7.42ms</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-500">Active Nodes</span>
                  <span className="text-white font-medium">1,482 (Global)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic footer columns */}
          {linksSection.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-3">
              <h4 className="font-sans text-xs font-semibold text-white tracking-wider uppercase">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2 font-sans text-xs">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      href={link.href}
                      className="text-zinc-500 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom Metadata and Compliance */}
        <div className="pt-8 border-t border-brand-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[11px] text-zinc-500">
          <div className="flex items-center gap-4">
            <span>&copy; {currentYear} Aether AI Developer Platform. All rights reserved.</span>
            <span className="hidden sm:inline text-zinc-700">|</span>
            <a href="#" className="hover:text-zinc-300">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-300">Terms of Service</a>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-brand-accent/70" />
              SOC2 Type II Certified
            </span>
            <span className="flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-brand-violet/70" />
              GDPR & HIPAA Compliant Workspace
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
