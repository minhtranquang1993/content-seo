// Type definitions
export type AIProvider = 'OpenAI' | 'Claude' | 'Gemini';

export type ContentFormat =
  | 'Blog Post'
  | 'Article'
  | 'Product Description'
  | 'How-to Guide'
  | 'List Post'
  | 'News Report'
  | 'Case Study'
  | 'Comparison Post'
  | 'Interview'
  | 'Expert Roundup'
  | 'Review'
  | 'Opinion Piece';

export type StyleWriter =
  | 'Descriptive Writing'
  | 'Narrative Writing'
  | 'Expository Writing'
  | 'Persuasive Writing'
  | 'Creative Writing'
  | 'Technical Writing'
  | 'Analytical Writing'
  | 'Reflective Writing'
  | 'Journalistic Writing'
  | 'Academic Writing';

export interface AISettings {
  provider: AIProvider;
  model: string;
  temperature: number;
  topP: number;
  maxTokens: number;
  apiKey?: string;
}

export interface TargetAudience {
  age?: string;
  sex?: string;
  interests?: string;
  location?: string;
  married?: string;
}

export interface ContentRequest {
  keyword: string;
  language: string;
  contentFormat: ContentFormat;
  brandName?: string;
  categoryNews?: string;
  sector?: string;
  styleWriter?: StyleWriter;
  tone?: string;
  targetAudience?: TargetAudience;
  crawledContent?: string[];
  referralInfo?: Record<string, string[]>;
  subprompt?: string;
}

export interface GenerationResponse {
  content: string;
  inputTokens?: number;
  outputTokens?: number;
  cost?: number;
}

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
  totalCost: number;
}
