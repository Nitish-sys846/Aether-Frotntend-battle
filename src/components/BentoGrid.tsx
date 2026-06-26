/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Terminal as TermIcon, Activity, Database, Server, Compass, CheckCircle, Zap } from "lucide-react";
import { BENTO_FEATURES } from "../constants";

const INTEGRATIONS = [
  { name: "PostgreSQL", icon: Database, color: "text-blue-400 bg-blue-400/5 border-blue-500/20" },
  { name: "Firestore DB", icon: Database, color: "text-amber-400 bg-amber-400/5 border-amber-500/20" },
  { name: "Cloud Storage", icon: Server, color: "text-emerald-400 bg-emerald-400/5 border-emerald-500/20" },
  { name: "Google Sheets", icon: Server, color: "text-green-400 bg-green-400/5 border-green-500/20" },
  { name: "Gmail API", icon: Compass, color: "text-red-400 bg-red-400/5 border-red-500/20" },
  { name: "OAuth SSO", icon: CheckCircle, color: "text-violet-400 bg-violet-400/5 border-violet-500/20" }
];

const REGIONS_DETAILS = {
  sf: { name: "San Francisco (US-West)", latency: "6.2ms", load: "34%", ip: "34.120.42.1" },
  tky: { name: "Tokyo (AP-Northeast)", latency: "8.9ms", load: "42%", ip: "35.210.15.8" },
  fra: { name: "Frankfurt (EU-Central)", latency: "7.8ms", load: "28%", ip: "34.141.201.5" },
  ldn: { name: "London (UK-South)", latency: "7.1ms", load: "31%", ip: "34.105.88.12" }
};

export default function BentoGrid() {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "Edge router init: Tokyo-East [PoP 14]",
    "Heartbeat check: 200 OK (0.24ms)",
    "Metrics pushed: prometheus-gateway [tls]"
  ]);

  const [activeTab, setActiveTab] = useState<"sf" | "tky" | "fra" | "ldn">("sf");

  // Simulated live log ticker
  useEffect(() => {
    const endpoints = [
      "GET /v1/inference/chat",
      "POST /v1/auth/provision",
      "GET /v1/telemetry/metrics",
      "PUT /v1/cache/purge"
    ];
    const regions = ["SF-West-1", "TKY-East-2", "FRA-North-1", "LDN-South-4"];

    const interval = setInterval(() => {
      const randomEndpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
      const randomRegion = regions[Math.floor(Math.random() * regions.length)];
      const randomMs = (Math.random() * 8 + 4).toFixed(2);
      const timestamp = new Date().toLocaleTimeString();

      const logLine = `[${timestamp}] 200 OK -> ${randomRegion} | ${randomEndpoint} (${randomMs}ms)`;

      setTerminalLogs((prev) => {
        const next = [logLine, ...prev];
        return next.slice(0, 5); // keep last 5
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="features" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-border to-transparent" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] font-bold text-brand-emerald uppercase tracking-widest px-3 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/20">
            Engine Architecture
          </span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-white tracking-tight mt-4">
            Bento Features Platform
          </h2>
          <p className="font-sans text-sm text-zinc-400 mt-3">
            Explore why thousands of enterprise teams deploy mission-critical workloads across our isolated Edge virtualization network.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {BENTO_FEATURES.map((feature) => {
            return (
              <div
                key={feature.id}
                className={`p-6 rounded-2xl border border-brand-border bg-brand-card/60 backdrop-blur-sm relative overflow-hidden flex flex-col justify-between group hover:border-zinc-700 hover:bg-brand-card/90 transition-all duration-300 ${feature.spanClass}`}
              >
                {/* Visual Accent */}
                <div className="absolute -right-12 -top-12 w-24 h-24 rounded-full bg-brand-accent/5 blur-xl group-hover:bg-brand-accent/10 transition-colors" />

                {/* Top descriptive section */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[9px] font-bold text-brand-accent uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-900 border border-brand-border">
                      {feature.category}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-brand-accent transition-colors" />
                  </div>
                  <h3 className="font-sans text-sm font-bold text-white group-hover:text-brand-accent transition-colors">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-xs text-zinc-500 mt-1 leading-relaxed max-w-xl">
                    {feature.description}
                  </p>
                </div>

                {/* Dynamic visual representation based on visualType */}
                <div className="mt-4 flex-grow flex items-end">
                  {/* TERMINAL TYPE */}
                  {feature.visualType === "terminal" && (
                    <div className="w-full h-24 bg-[#050507] rounded-lg border border-brand-border p-2.5 font-mono text-[9px] text-zinc-400 overflow-hidden relative">
                      <div className="flex items-center gap-1.5 mb-1.5 border-b border-brand-border/40 pb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                        <span className="text-zinc-600">edge_telemetry_stream.stdout</span>
                      </div>
                      <div className="flex flex-col gap-1 leading-tight select-none">
                        {terminalLogs.map((log, lIdx) => (
                          <div key={lIdx} className="truncate hover:text-white transition-colors">
                            {log}
                          </div>
                        ))}
                      </div>
                      <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-[#050507] to-transparent pointer-events-none" />
                    </div>
                  )}

                  {/* CHART TYPE */}
                  {feature.visualType === "chart" && (
                    <div className="w-full h-24 flex items-end justify-between px-2 pt-2 gap-1.5 relative">
                      {/* Interactive responsive SVG micro-chart */}
                      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 40">
                        <defs>
                          <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="var(--color-brand-accent)" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="var(--color-brand-accent)" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M 0 35 Q 20 10 40 28 T 80 8 T 100 3"
                          fill="none"
                          stroke="var(--color-brand-accent)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 0 35 Q 20 10 40 28 T 80 8 T 100 3 L 100 40 L 0 40 Z"
                          fill="url(#chart-glow)"
                        />
                      </svg>
                      {/* Floating metadata */}
                      <div className="absolute top-1 right-2 bg-zinc-900 border border-brand-border px-1.5 py-0.5 rounded text-[8px] font-mono text-zinc-400">
                        P99 Latency: <span className="text-brand-emerald font-bold">7.42ms</span>
                      </div>
                      <div className="absolute bottom-1 left-2 text-[8px] font-mono text-zinc-600">
                        Interval: 1m
                      </div>
                    </div>
                  )}

                  {/* BADGE CLOUD TYPE */}
                  {feature.visualType === "badge-cloud" && (
                    <div className="flex flex-wrap gap-2 w-full pt-2">
                      {INTEGRATIONS.map((int, iIdx) => {
                        const Icon = int.icon;
                        return (
                          <span
                            key={iIdx}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[9px] font-mono transition-all duration-150 ${int.color}`}
                          >
                            <Icon className="w-3 h-3" />
                            {int.name}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {/* STATUS TYPE */}
                  {feature.visualType === "status" && (
                    <div className="w-full flex flex-col gap-2">
                      {/* Region active toggles */}
                      <div className="grid grid-cols-4 gap-1.5 bg-black/40 p-1 rounded-lg border border-brand-border/60">
                        {Object.keys(REGIONS_DETAILS).map((regKey) => (
                          <button
                            key={regKey}
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveTab(regKey as any);
                            }}
                            className={`py-1 text-center font-mono text-[9px] font-semibold uppercase rounded transition-colors ${
                              activeTab === regKey
                                ? "bg-zinc-800 text-white"
                                : "text-zinc-500 hover:text-zinc-300"
                            }`}
                          >
                            {regKey}
                          </button>
                        ))}
                      </div>
                      {/* Active tab metric card */}
                      <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-brand-border/40 font-mono text-[9px] flex items-center justify-between">
                        <div>
                          <span className="text-zinc-500 block">Edge Region Bounds</span>
                          <span className="text-white font-bold">
                            {REGIONS_DETAILS[activeTab as keyof typeof REGIONS_DETAILS].name}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-zinc-500 block">P99 Gateway Latency</span>
                          <span className="text-brand-emerald font-bold">
                            {REGIONS_DETAILS[activeTab as keyof typeof REGIONS_DETAILS].latency}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* INTERACTIVE BUILDER TYPE */}
                  {feature.visualType === "interactive" && (
                    <div className="w-full bg-black/40 p-3 rounded-xl border border-brand-border/60 flex items-center justify-between gap-4 font-mono text-[9px]">
                      <div className="flex items-center gap-1.5">
                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-brand-border flex items-center justify-center text-brand-accent">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-white font-bold">Incoming Web Request</span>
                          <span className="text-zinc-500 text-[8px]">Client browser connection</span>
                        </div>
                      </div>
                      <div className="flex-grow flex items-center justify-center">
                        <div className="h-0.5 w-full bg-gradient-to-r from-brand-accent/80 via-brand-violet to-brand-emerald relative overflow-hidden">
                          <div className="absolute inset-y-0 w-8 bg-white/40 blur-sm animate-pulse-glow" />
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-right">
                        <div className="flex flex-col">
                          <span className="text-brand-emerald font-bold">Edge Instance</span>
                          <span className="text-zinc-500 text-[8px]">Micro-container executed</span>
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-brand-border flex items-center justify-center text-brand-emerald">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
