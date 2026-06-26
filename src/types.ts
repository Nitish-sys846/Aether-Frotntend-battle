/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PricingMetric {
  apiRequests: number; // in millions
  computeUnits: number; // in hours
  storageGb: number;
  priceMonthly: number;
  priceAnnually: number;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  baseMonthlyPrice: number;
  baseAnnualPrice: number;
  features: string[];
  badge?: string;
  isPopular?: boolean;
}

export interface BentoFeature {
  id: string;
  title: string;
  description: string;
  category: string;
  visualType: "terminal" | "chart" | "badge-cloud" | "status" | "interactive";
  spanClass: string; // Tailwind grid span
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: string;
  requestBody?: string;
  responseBody: string;
}
