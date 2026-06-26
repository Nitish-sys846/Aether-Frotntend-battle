/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PricingTier, BentoFeature, FAQItem, ApiEndpoint } from "./types";

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "sandbox",
    name: "Developer Sandbox",
    description: "Perfect for testing, prototyping, and non-commercial exploration.",
    baseMonthlyPrice: 0,
    baseAnnualPrice: 0,
    features: [
      "100,000 API calls/month",
      "2 vCPU shared instances",
      "1 GB persistent SSD storage",
      "Community support on Discord",
      "Core AI integrations"
    ],
    badge: "Free forever"
  },
  {
    id: "pro",
    name: "Production Pro",
    description: "For scaling applications and medium production traffic.",
    baseMonthlyPrice: 49,
    baseAnnualPrice: 39,
    features: [
      "5,000,000 API calls/month",
      "4 vCPU dedicated instances",
      "25 GB persistent NVMe storage",
      "Email & priority SLA support",
      "Advanced caching & analytics",
      "Custom domains & OAuth SSO"
    ],
    isPopular: true,
    badge: "Most Popular"
  },
  {
    id: "enterprise",
    name: "Enterprise Custom",
    description: "For large-scale, high-availability deployments requiring isolation.",
    baseMonthlyPrice: 199,
    baseAnnualPrice: 159,
    features: [
      "Unlimited API calls",
      "Up to 32 vCPU high-mem nodes",
      "Up to 1 TB isolated NVMe",
      "24/7 Phone & dedicated architect support",
      "Full HIPAA & SOC2 compliance",
      "Multi-region failover clusters"
    ],
    badge: "Custom Scale"
  }
];

export const BENTO_FEATURES: BentoFeature[] = [
  {
    id: "realtime-telemetry",
    title: "Instant Edge Telemetry",
    description: "Stream millisecond-level request logs and health traces directly to standard output or cloud monitoring. No external sidecar needed.",
    category: "Monitoring",
    visualType: "terminal",
    spanClass: "md:col-span-2 md:row-span-2"
  },
  {
    id: "api-performance",
    title: "Sub-10ms P99 Latency",
    description: "Our edge gateway routes your functions with localized memory caching and predictive connection pooling.",
    category: "Performance",
    visualType: "chart",
    spanClass: "md:col-span-1 md:row-span-2"
  },
  {
    id: "ecosystem",
    title: "Native Cloud Connections",
    description: "Zero-config drivers for Firestore, PostgreSQL, Google Cloud Storage, and secure Google Workspace APIs.",
    category: "Integrations",
    visualType: "badge-cloud",
    spanClass: "md:col-span-1 md:row-span-1"
  },
  {
    id: "status-engine",
    title: "Global Multi-Region Health",
    description: "Built-in heartbeat checks with automatic geographic failover. Guaranteed uptime of 99.999% globally.",
    category: "Reliability",
    visualType: "status",
    spanClass: "md:col-span-1 md:row-span-1"
  },
  {
    id: "interactive-builder",
    title: "Low-Code API Flow Sandbox",
    description: "Prototype, modify parameters, and run mock SDK queries live in our embedded web terminal simulator.",
    category: "Developer Experience",
    visualType: "interactive",
    spanClass: "md:col-span-2 md:row-span-1"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "pricing-scaling",
    question: "How does the scaling engine calculate API quotas?",
    answer: "Our pricing uses strict monthly bounds based on base tiers, combined with soft-scaling burst capabilities. If you exceed your tier limits on the Sandbox or Pro tiers, we notify you and allow an additional 15% burst capacity. Pro tiers can configure automatic pay-as-you-go overages ($0.0001 per additional call) to prevent traffic interruption."
  },
  {
    id: "compliance-security",
    question: "Is the platform SOC2, HIPAA, or GDPR compliant?",
    answer: "Yes, our Enterprise tier offers dedicated, fully-isolated tenant VPC clusters that run on certified Google Cloud infrastructure. These environments support HIPAA Business Associate Agreements (BAAs), SOC2 Type II reporting, and full GDPR localized data storage requirements so user workloads stay strictly within region bounds."
  },
  {
    id: "cold-starts",
    question: "Do serverless functions suffer from cold starts?",
    answer: "We utilize predictive pre-warming of micro-containers. Our route optimizer anticipates client request frequencies based on traffic patterns and keeps warm instances on our edge proxy, keeping cold starts under 12ms — practically indistinguishable from continuous instances."
  },
  {
    id: "framework-compatibility",
    question: "Can I deploy standard Next.js, Express, or Vite endpoints?",
    answer: "Absolutely. The platform runs standard Web Standard Requests and Responses. You can import any Node.js package or bundle client asset outputs. Our engine automatically transpiles and distributes your built code across global Points of Presence (PoPs) using standard ES Module syntax."
  },
  {
    id: "database-connect",
    question: "How does persistent database pooling work?",
    answer: "Our native DB drivers establish a persistent, multiplexed connection pool between our edge routers and your Firestore, Cloud SQL, or external databases. This reduces TCP and TLS handshake overhead, saving up to 120ms of latency per query compared to standard serverless setups."
  }
];

export const API_ENDPOINTS: ApiEndpoint[] = [
  {
    method: "POST",
    path: "/v1/inference/chat",
    description: "Stream conversational AI tokens with latency optimization parameters.",
    requestBody: `{
  "model": "gemini-3.5-flash",
  "temperature": 0.4,
  "messages": [
    { "role": "user", "content": "Optimize this SQL query..." }
  ]
}`,
    responseBody: `{
  "id": "chat-9821-z",
  "object": "chat.completion",
  "created": 1782294101,
  "usage": { "prompt_tokens": 12, "completion_tokens": 85 },
  "choices": [
    { "message": { "role": "assistant", "content": "SELECT * FROM users USE INDEX (idx_status)..." } }
  ]
}`
  },
  {
    method: "GET",
    path: "/v1/telemetry/metrics",
    description: "Retrieve localized edge node health and transaction statistics in Prometheus format.",
    responseBody: `{
  "status": "healthy",
  "uptime_seconds": 864201,
  "p99_latency_ms": 7.42,
  "success_rate": 0.99998,
  "active_instances": 42
}`
  },
  {
    method: "POST",
    path: "/v1/auth/provision",
    description: "Securely generate temporary micro-session JWTs for client authentication.",
    requestBody: `{
  "clientId": "app_dev_42",
  "scopes": ["read:logs", "write:deployments"],
  "expiresIn": 3600
}`,
    responseBody: `{
  "token_type": "Bearer",
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expires_in": 3600,
  "status": "active"
}`
  }
];
