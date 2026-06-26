export type Language = "ar" | "en";

export type ToolId = "seo-assistant" | "word-counter" | "compound-calc" | "password-qr" | "adsense-guide" | "domain-manager";

export interface OutlineItem {
  heading: string;
  description: string;
}

export interface SEOContentResult {
  seoTitle: string;
  metaDescription: string;
  targetAudience: string;
  lsiKeywords: string[];
  articleOutline: OutlineItem[];
  schemaJSON: string;
  fullDraft: string;
  seoScoreTips: string[];
}
