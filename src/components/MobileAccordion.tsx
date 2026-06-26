/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { FAQ_ITEMS } from "../constants";

export default function MobileAccordion() {
  const [openId, setOpenId] = useState<string | null>("pricing-scaling");

  const handleToggle = React.useCallback((id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  }, []);

  return (
    <section id="faq" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-border to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-[10px] font-bold text-brand-accent uppercase tracking-widest px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20">
            System FAQs
          </span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-white tracking-tight mt-4">
            Architecture Board Inquiries
          </h2>
          <p className="font-sans text-sm text-zinc-400 mt-3">
            Read technical specifications concerning edge isolation, container pre-warming, and VPC clusters.
          </p>
        </div>

        {/* Accordion container */}
        <div className="flex flex-col gap-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-brand-card border-brand-border"
                    : "bg-brand-card/30 border-brand-border/40 hover:border-zinc-800"
                }`}
              >
                {/* Accordion Trigger button */}
                <button
                  id={`faq-btn-${item.id}`}
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full flex items-center justify-between p-5 text-left transition-colors font-sans text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
                >
                  <span className="flex items-center gap-3 pr-4">
                    <HelpCircle className="w-4 h-4 text-brand-accent/80 flex-shrink-0" />
                    {item.question}
                  </span>
                  <div
                    className={`p-1.5 rounded-lg bg-zinc-950 border border-brand-border flex items-center justify-center transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-brand-accent" : "text-zinc-500"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Panel content */}
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${item.id}`}
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] border-t border-brand-border/40" : "max-h-0 pointer-events-none"
                  } overflow-hidden`}
                >
                  <div className="p-5 font-sans text-xs text-zinc-400 leading-relaxed bg-black/20">
                    <p className="mb-4">{item.answer}</p>
                    <a
                      id={`faq-docs-link-${item.id}`}
                      href="#"
                      className="inline-flex items-center gap-1 text-brand-accent hover:text-white text-[10px] font-mono font-bold tracking-wider uppercase transition-colors"
                    >
                      Read full spec documentation
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
