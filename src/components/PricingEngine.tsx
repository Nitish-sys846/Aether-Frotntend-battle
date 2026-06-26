/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, Info, Calculator, CreditCard, Sparkles, Server } from "lucide-react";
import { PRICING_TIERS } from "../constants";

export default function PricingEngine() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("annually");
  const [apiRequests, setApiRequests] = useState<number>(5); // in Millions
  const [cpuCores, setCpuCores] = useState<number>(4); // cores
  const [storageGb, setStorageGb] = useState<number>(25); // GBs

  // Determine which plan corresponds to current slider configurations
  const selectedPlanId = React.useMemo(() => {
    if (apiRequests <= 0.5 && cpuCores <= 2 && storageGb <= 5) {
      return "sandbox";
    } else if (apiRequests <= 10 && cpuCores <= 8 && storageGb <= 100) {
      return "pro";
    } else {
      return "enterprise";
    }
  }, [apiRequests, cpuCores, storageGb]);

  // Dynamic cost calculation logic
  const currentCost = React.useMemo(() => {
    // Base cost calculations based on sliders
    let baseRate = 0;
    const breakdownList: string[] = [];

    // 1. Calculate API Request costs
    if (apiRequests <= 0.1) {
      baseRate += 0;
      breakdownList.push("Base Sandbox API usage (Free)");
    } else {
      // Pro base covers up to 5M, additional costs $6 per Million
      baseRate += 29;
      breakdownList.push("Pro base API quota (Up to 5M): $29/mo");
      if (apiRequests > 5) {
        const extraApis = apiRequests - 5;
        const extraApisCost = extraApis * 6.5;
        baseRate += extraApisCost;
        breakdownList.push(`Additional API volume (+${extraApis.toFixed(0)}M reqs): $${extraApisCost.toFixed(0)}/mo`);
      }
    }

    // 2. Calculate CPU core costs
    if (cpuCores > 2) {
      const extraCores = cpuCores - 2;
      const coresCost = extraCores * 12;
      baseRate += coresCost;
      breakdownList.push(`Dedicated vCPU cores (+${extraCores} vCPU): $${coresCost}/mo`);
    }

    // 3. Calculate storage costs
    if (storageGb > 5) {
      const extraStorage = storageGb - 5;
      const storageCost = Math.ceil(extraStorage * 0.18);
      baseRate += storageCost;
      breakdownList.push(`NVMe persistent volume (+${extraStorage} GB): $${storageCost}/mo`);
    }

    // Apply billing cycle discount (20% for annual)
    const annualRate = baseRate * 0.8;

    return {
      monthly: Math.round(baseRate),
      annually: Math.round(annualRate),
      breakdown: breakdownList
    };
  }, [apiRequests, cpuCores, storageGb]);

  return (
    <section id="pricing" className="py-24 bg-zinc-950 border-t border-brand-border/60 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 developer-grid opacity-[0.2] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-violet/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] font-bold text-brand-violet uppercase tracking-widest px-3 py-1 rounded-full bg-brand-violet/10 border border-brand-violet/20">
            Platform Economics
          </span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-white tracking-tight mt-4">
            Predictable Developer Rates
          </h2>
          <p className="font-sans text-sm text-zinc-400 mt-3">
            Scale seamlessly from localhost to multi-region global clusters. Compute and resource quotas are calculated dynamically in our state simulator.
          </p>

          {/* Billing cycle selector */}
          <div className="inline-flex items-center gap-2 mt-8 p-1 rounded-full bg-zinc-900 border border-brand-border">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-full font-sans text-xs font-semibold transition-all ${
                billingCycle === "monthly"
                  ? "bg-brand-accent text-white shadow-sm"
                  : "bg-transparent text-zinc-400 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("annually")}
              className={`px-4 py-1.5 rounded-full font-sans text-xs font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === "annually"
                  ? "bg-brand-accent text-white shadow-sm"
                  : "bg-transparent text-zinc-400 hover:text-white"
              }`}
            >
              Annually (Save 20%)
              <span className="bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono font-bold text-emerald-400 px-1.5 py-0.5 rounded-full">
                Promo
              </span>
            </button>
          </div>
        </div>

        {/* Dynamic Calculator & Plan Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Area - Sliders & Custom Rate Engine */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl border border-brand-border bg-brand-card/70 backdrop-blur-sm shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-brand-accent" />
              <h3 className="font-sans text-sm font-bold text-white uppercase tracking-wider">
                Interactive Resource Sandbox
              </h3>
            </div>

            <div className="flex flex-col gap-8">
              {/* API Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <label htmlFor="range-api-reqs" className="font-sans text-zinc-400 font-semibold flex items-center gap-1">
                    API Request volume
                    <span className="text-[10px] text-zinc-500 font-normal">(Monthly operations)</span>
                  </label>
                  <span className="font-mono font-bold text-brand-accent text-sm">
                    {apiRequests === 50 ? "50M+ (Enterprise)" : `${apiRequests.toFixed(1)} Million`}
                  </span>
                </div>
                <input
                  id="range-api-reqs"
                  type="range"
                  min="0.1"
                  max="50"
                  step="0.5"
                  value={apiRequests}
                  onChange={(e) => setApiRequests(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-accent"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                  <span>100K (Sandbox limit)</span>
                  <span>10M</span>
                  <span>50M (Enterprise border)</span>
                </div>
              </div>

              {/* vCPU Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <label htmlFor="range-cpu" className="font-sans text-zinc-400 font-semibold flex items-center gap-1">
                    vCPU Allocation
                    <span className="text-[10px] text-zinc-500 font-normal">(Edge Container Threads)</span>
                  </label>
                  <span className="font-mono font-bold text-brand-violet text-sm">
                    {cpuCores} vCPU {cpuCores <= 2 ? "(Shared)" : "(Dedicated)"}
                  </span>
                </div>
                <input
                  id="range-cpu"
                  type="range"
                  min="1"
                  max="32"
                  step="1"
                  value={cpuCores}
                  onChange={(e) => setCpuCores(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-violet"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                  <span>1 Core</span>
                  <span>8 Cores</span>
                  <span>32 Cores (Enterprise Mem)</span>
                </div>
              </div>

              {/* Storage Slider */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <label htmlFor="range-storage" className="font-sans text-zinc-400 font-semibold flex items-center gap-1">
                    NVMe Persistent SSD Storage
                    <span className="text-[10px] text-zinc-500 font-normal">(Edge local mount)</span>
                  </label>
                  <span className="font-mono font-bold text-brand-amber text-sm">
                    {storageGb} GB volume
                  </span>
                </div>
                <input
                  id="range-storage"
                  type="range"
                  min="1"
                  max="500"
                  step="5"
                  value={storageGb}
                  onChange={(e) => setStorageGb(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-amber"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                  <span>1 GB (Free tier)</span>
                  <span>100 GB</span>
                  <span>500 GB (Enterprise max)</span>
                </div>
              </div>
            </div>

            {/* Custom specification summary breakdown */}
            <div className="mt-8 pt-6 border-t border-brand-border/60">
              <span className="font-sans text-[10px] font-bold text-zinc-500 uppercase tracking-wider block mb-3">
                Calculated Resource Rate Breakdown
              </span>
              <div className="flex flex-col gap-2">
                {currentCost.breakdown.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-zinc-400">
                    <Check className="w-3.5 h-3.5 text-brand-emerald flex-shrink-0" />
                    <span className="font-sans leading-none">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Area - Dynamic Selected Plan Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {PRICING_TIERS.map((tier) => {
              const isSelected = selectedPlanId === tier.id;
              const displayPrice =
                tier.id === "sandbox"
                  ? "0"
                  : billingCycle === "annually"
                  ? Math.round(tier.baseAnnualPrice * (currentCost.annually / (PRICING_TIERS[1].baseAnnualPrice || 1))).toString()
                  : Math.round(tier.baseMonthlyPrice * (currentCost.monthly / (PRICING_TIERS[1].baseMonthlyPrice || 1))).toString();

              // Make pricing values dynamic based on sliders, except for Sandbox (which is always 0)
              const rateValue = tier.id === "sandbox" ? 0 : billingCycle === "annually" ? currentCost.annually : currentCost.monthly;

              return (
                <div
                  key={tier.id}
                  className={`p-6 rounded-2xl border transition-all duration-300 relative flex flex-col ${
                    isSelected
                      ? "bg-brand-card/90 border-brand-accent/50 shadow-lg shadow-brand-accent/5 scale-[1.02] z-10"
                      : "bg-brand-card/30 border-brand-border/60 opacity-65 hover:opacity-90"
                  }`}
                >
                  {/* Badge */}
                  {tier.badge && (
                    <span
                      className={`absolute top-4 right-4 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-brand-accent/15 text-brand-accent border border-brand-accent/30"
                          : "bg-zinc-800 text-zinc-400 border border-transparent"
                      }`}
                    >
                      {tier.badge}
                    </span>
                  )}

                  {/* Header info */}
                  <div className="mb-4">
                    <h4 className="font-sans text-sm font-bold text-white flex items-center gap-2">
                      {tier.name}
                      {isSelected && (
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                      )}
                    </h4>
                    <p className="font-sans text-xs text-zinc-500 mt-1 leading-relaxed">
                      {tier.description}
                    </p>
                  </div>

                  {/* Dynamic Pricing values */}
                  <div className="flex items-baseline gap-1.5 my-4">
                    <span className="font-mono text-3xl font-extrabold text-white tracking-tight">
                      ${tier.id === "sandbox" ? "0" : tier.id === "enterprise" && rateValue > 500 ? "Custom" : rateValue}
                    </span>
                    <span className="font-sans text-xs text-zinc-500">
                      {tier.id === "sandbox" ? "" : rateValue > 500 && tier.id === "enterprise" ? "" : `/ month (${billingCycle})`}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-[1px] bg-brand-border/60 my-2" />

                  {/* Features List */}
                  <ul className="flex flex-col gap-2.5 my-4">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-zinc-400">
                        <Check className="w-4 h-4 text-brand-emerald flex-shrink-0" />
                        <span className="font-sans">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA button */}
                  <button
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold font-sans transition-all active:scale-[0.98] mt-auto ${
                      isSelected
                        ? "bg-brand-accent hover:bg-brand-accent-hover text-white shadow-md shadow-brand-accent/15"
                        : "bg-zinc-900 border border-brand-border hover:border-zinc-700 text-zinc-300"
                    }`}
                  >
                    {tier.id === "sandbox" ? "Start Prototyping" : tier.id === "enterprise" ? "Contact Architecture Board" : "Deploy Custom Spec"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
