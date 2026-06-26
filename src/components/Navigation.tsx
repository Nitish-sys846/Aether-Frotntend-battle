/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Terminal, Menu, X, ArrowUpRight, Cpu, HelpCircle, Activity, DollarSign } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = React.useMemo(() => [
    { label: "Bento Features", href: "#features", icon: Activity },
    { label: "Interactive API", href: "#playground", icon: Cpu },
    { label: "Pricing Calculator", href: "#pricing", icon: DollarSign },
    { label: "FAQ Support", href: "#faq", icon: HelpCircle },
  ], []);

  return (
    <header
      id="app-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-brand-bg/85 backdrop-blur-md border-b border-brand-border/60 py-3 shadow-md" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            id="brand-logo-link"
            href="#"
            className="flex items-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-md group"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-900 border border-brand-border group-hover:border-brand-accent/50 transition-colors duration-200">
              <Terminal className="w-5 h-5 text-brand-accent group-hover:text-brand-accent transition-colors" />
              <div className="absolute inset-0 rounded-lg bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 animate-pulse-glow" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-bold tracking-wider uppercase text-white leading-none">
                AETHER
              </span>
              <span className="font-sans text-[10px] text-zinc-500 font-medium tracking-wide mt-0.5 leading-none">
                AI DEV PLATFORM
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  id={`nav-link-${item.href.replace("#", "")}`}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md font-sans text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent"
                >
                  <Icon className="w-3.5 h-3.5 opacity-60" />
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Action Call to Actions */}
          <div className="hidden md:flex items-center gap-3">
            <span 
              id="platform-status-badge"
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 font-semibold"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              EDGE COMPILER v1.2: ONLINE
            </span>
            <a
              id="cta-console-btn"
              href="#playground"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 border border-brand-border hover:border-zinc-700 font-sans text-xs font-medium text-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent active:scale-[0.98]"
            >
              Console Login
            </a>
            <a
              id="cta-get-started-btn"
              href="#pricing"
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover font-sans text-xs font-medium text-white shadow-lg shadow-brand-accent/15 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent active:scale-[0.98]"
            >
              Get Started <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono text-emerald-400">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE
            </span>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-zinc-900 border border-brand-border text-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-menu"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation-menu"
        className={`fixed inset-x-0 top-[60px] p-4 bg-brand-bg/95 backdrop-blur-xl border-b border-brand-border shadow-xl md:hidden transition-all duration-300 transform ${
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                id={`mobile-nav-link-${item.href.replace("#", "")}`}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-zinc-900/30 hover:bg-zinc-900/80 border border-transparent hover:border-brand-border/40 font-sans text-sm font-medium text-zinc-300 hover:text-white transition-all"
              >
                <Icon className="w-4 h-4 text-brand-accent" />
                {item.label}
              </a>
            );
          })}
          <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-brand-border/60">
            <a
              id="mobile-cta-console"
              href="#playground"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center py-2.5 rounded-lg bg-zinc-900 border border-brand-border font-sans text-xs font-semibold text-white"
            >
              Console Login
            </a>
            <a
              id="mobile-cta-signup"
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-1 py-2.5 rounded-lg bg-brand-accent hover:bg-brand-accent-hover font-sans text-xs font-semibold text-white shadow-md shadow-brand-accent/15"
            >
              Get Started <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
