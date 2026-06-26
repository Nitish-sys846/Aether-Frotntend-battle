/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Terminal, Play, Check, Copy, RotateCcw, AlertTriangle, Send } from "lucide-react";
import { API_ENDPOINTS } from "../constants";
import { ApiEndpoint } from "../types";

export default function ApiPlayground() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [requestBody, setRequestBody] = useState("");
  const [responseOutput, setResponseOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  const currentEndpoint = API_ENDPOINTS[selectedIdx];

  // Sync request body when selected endpoint changes
  useEffect(() => {
    if (currentEndpoint.requestBody) {
      setRequestBody(currentEndpoint.requestBody);
    } else {
      setRequestBody("");
    }
    setResponseOutput("");
    setLogs([]);
  }, [selectedIdx, currentEndpoint.requestBody]);

  const handleCopy = React.useCallback(() => {
    const textToCopy = responseOutput || currentEndpoint.responseBody;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [responseOutput, currentEndpoint.responseBody]);

  const handleTriggerRequest = React.useCallback(async () => {
    setLoading(true);
    setLogs([]);
    setResponseOutput("");
    setActiveStep(0);

    const simulationSteps = [
      { delay: 150, log: "🔌 [0.00s] INIT: Establishing handshake with regional edge node..." },
      { delay: 300, log: "🔑 [0.08s] AUTH: Checking HMAC headers and temporary access keys..." },
      { delay: 450, log: "🔀 [0.18s] ROUTE: Selected optimized cluster node near current PoP..." },
      { delay: 350, log: "🧠 [0.29s] EXEC: Invoking micro-container thread isolation..." },
      { delay: 250, log: "📡 [0.38s] STREAM: Returning response content payload..." }
    ];

    for (let i = 0; i < simulationSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, simulationSteps[i].delay));
      setLogs((prev) => [...prev, simulationSteps[i].log]);
      setActiveStep(i + 1);
    }

    setResponseOutput(currentEndpoint.responseBody);
    setLoading(false);
  }, [currentEndpoint.responseBody]);

  return (
    <section id="playground" className="py-20 bg-brand-bg relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-brand-violet/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-[10px] font-bold text-brand-accent uppercase tracking-widest px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20">
            Interactive Console
          </span>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-white tracking-tight mt-4">
            Test the Edge Sandbox Live
          </h2>
          <p className="font-sans text-sm text-zinc-400 mt-3">
            Prototype your APIs in real time. Choose an optimized endpoint below, tweak the payload configurations, and execute directly inside our simulated edge compiler.
          </p>
        </div>

        {/* Console Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-brand-border/80 bg-brand-card/90 overflow-hidden shadow-2xl">
          {/* Sidebar - Endpoint Selector */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-brand-border/60 p-5 bg-black/40">
            <h3 className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-brand-accent" />
              API Directory
            </h3>
            <div className="flex flex-col gap-2">
              {API_ENDPOINTS.map((endpoint, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-3.5 rounded-lg border text-xs transition-all duration-150 flex flex-col gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent ${
                    selectedIdx === idx
                      ? "bg-zinc-900/80 border-brand-border text-white shadow-sm"
                      : "bg-transparent border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/30"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono font-bold tracking-wider">{endpoint.path}</span>
                    <span
                      className={`font-mono text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                        endpoint.method === "POST"
                          ? "bg-brand-violet/10 text-brand-violet border border-brand-violet/20"
                          : "bg-brand-accent/10 text-brand-accent border border-brand-accent/20"
                      }`}
                    >
                      {endpoint.method}
                    </span>
                  </div>
                  <span className="font-sans text-[11px] text-zinc-500 line-clamp-1">
                    {endpoint.description}
                  </span>
                </button>
              ))}
            </div>

            {/* Simulated API Key Info */}
            <div className="mt-8 p-3.5 rounded-lg bg-brand-bg/50 border border-brand-border/40 font-mono text-[10px] text-zinc-500">
              <div className="flex items-center gap-1.5 text-brand-amber font-semibold mb-1">
                <AlertTriangle className="w-3 h-3" />
                <span>SANDBOX SECURED</span>
              </div>
              <p className="leading-relaxed">
                Requests are pre-authenticated with client certificate <code className="text-zinc-300 font-bold">test_pk_edge_42</code>. Rate limited to 10 RPS in playground.
              </p>
            </div>
          </div>

          {/* Editor & Console - Main Area */}
          <div className="lg:col-span-8 flex flex-col min-h-[500px]">
            {/* Header control bar */}
            <div className="flex items-center justify-between p-4 border-b border-brand-border/60 bg-black/20">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
                <span className="font-bold text-white">{currentEndpoint.method}</span>
                <span className="text-zinc-500">https://api.aether.edge{currentEndpoint.path}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (currentEndpoint.requestBody) {
                      setRequestBody(currentEndpoint.requestBody);
                    }
                    setResponseOutput("");
                    setLogs([]);
                  }}
                  title="Reset playground"
                  className="p-1.5 rounded-lg border border-brand-border hover:bg-zinc-900 text-zinc-500 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleTriggerRequest}
                  disabled={loading}
                  className="flex items-center gap-1.5 px-4 py-2 bg-brand-accent hover:bg-brand-accent-hover disabled:bg-zinc-800 disabled:text-zinc-500 rounded-lg text-white font-sans text-xs font-semibold shadow-md shadow-brand-accent/15 transition-all active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Executing...
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 fill-current" />
                      Run Code
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Editor Workspace */}
            <div className="grid grid-cols-1 md:grid-cols-2 flex-grow">
              {/* Request editor (JSON text block) */}
              <div className="border-b md:border-b-0 md:border-r border-brand-border/60 flex flex-col">
                <div className="bg-black/35 px-4 py-2 border-b border-brand-border/40 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-zinc-400 font-semibold tracking-wider">
                    REQUEST BODY (EDITABLE)
                  </span>
                  <span className="font-mono text-[9px] text-zinc-600">JSON</span>
                </div>
                {currentEndpoint.requestBody ? (
                  <textarea
                    id="api-request-body-input"
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    disabled={loading}
                    className="w-full flex-grow p-4 bg-transparent font-mono text-[11px] text-zinc-300 resize-none focus:outline-none focus:ring-0 leading-relaxed min-h-[180px] md:min-h-0"
                    placeholder="Enter JSON payload..."
                    spellCheck="false"
                  />
                ) : (
                  <div className="flex-grow flex items-center justify-center p-6 text-center text-zinc-600 font-sans text-xs">
                    This endpoint uses standard HTTP GET. No request body required.
                  </div>
                )}
              </div>

              {/* Response output (Pre block) */}
              <div className="flex flex-col bg-[#050507]">
                <div className="bg-black/35 px-4 py-2 border-b border-brand-border/40 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-zinc-400 font-semibold tracking-wider">
                    RESPONSE PAYLOAD
                  </span>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 font-mono text-[10px] text-zinc-500 hover:text-white transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-brand-emerald" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 flex-grow font-mono text-[11px] overflow-auto leading-relaxed max-h-[300px] md:max-h-none min-h-[180px] md:min-h-0">
                  {loading || logs.length > 0 ? (
                    <div className="flex flex-col gap-1.5 mb-4 pb-4 border-b border-brand-border/40">
                      {logs.map((log, lIdx) => (
                        <div key={lIdx} className="text-brand-accent/80 animate-fade-in">
                          {log}
                        </div>
                      ))}
                      {loading && (
                        <div className="flex items-center gap-1.5 text-zinc-600 mt-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-ping" />
                          <span>Processing micro-thread...</span>
                        </div>
                      )}
                    </div>
                  ) : null}

                  {responseOutput ? (
                    <pre className="text-brand-emerald">{responseOutput}</pre>
                  ) : !loading ? (
                    <pre className="text-zinc-600 italic">
                      {"// Click \"Run Code\" to invoke live edge request..."}
                    </pre>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Performance status bar */}
            <div className="p-3 bg-black/45 border-t border-brand-border/60 flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono text-zinc-500">
              <div className="flex items-center gap-4">
                <span>
                  SSL: <span className="text-zinc-300 font-bold">TLSv1.3 AES_256_GCM</span>
                </span>
                <span>
                  Server IP: <span className="text-zinc-300 font-bold">34.120.42.1</span>
                </span>
              </div>
              {responseOutput && (
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 font-bold">⚡ STATUS: 200 OK</span>
                  <span>TIME: <span className="text-white font-bold">7.42 ms</span></span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
