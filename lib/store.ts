import { create } from 'zustand';
import {
  AIProvider,
  AISettings,
  ContentFormat,
  StyleWriter,
  TargetAudience,
  TokenUsage,
} from './types';

interface AppState {
  // URLs and Content
  urls: string[];
  crawledContent: string[];

  // Form Fields
  keyword: string;
  language: string;
  contentFormat: ContentFormat;
  brandName: string;
  categoryNews: string;
  sector: string;
  styleWriter: StyleWriter | '';
  tone: string;

  // Target Audience
  targetAudience: TargetAudience;

  // AI Settings
  aiSettings: AISettings;

  // Search
  searchQueries: string[];
  searchType: 'google' | 'perplexity';
  referralInfo: Record<string, string[]>;

  // Sub-prompt
  useSubprompt: boolean;
  subprompt: string;

  // Generated Content
  outputIdea: string;
  outputOutline: string;
  outputContent: string;
  outputSecondContent: string;
  combinedContent: string;

  // Token Usage
  tokenUsage: TokenUsage[];
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCost: number;

  // Loading States
  isLoading: {
    crawl: boolean;
    searchUrls: boolean;
    searchInfo: boolean;
    idea: boolean;
    outline: boolean;
    content: boolean;
    secondContent: boolean;
  };

  // Actions
  setUrls: (urls: string[]) => void;
  setCrawledContent: (content: string[]) => void;
  setKeyword: (keyword: string) => void;
  setLanguage: (language: string) => void;
  setContentFormat: (format: ContentFormat) => void;
  setBrandName: (name: string) => void;
  setCategoryNews: (category: string) => void;
  setSector: (sector: string) => void;
  setStyleWriter: (style: StyleWriter | '') => void;
  setTone: (tone: string) => void;
  setTargetAudience: (audience: Partial<TargetAudience>) => void;
  setAISettings: (settings: Partial<AISettings>) => void;
  setSearchQueries: (queries: string[]) => void;
  setSearchType: (type: 'google' | 'perplexity') => void;
  setReferralInfo: (info: Record<string, string[]>) => void;
  setUseSubprompt: (use: boolean) => void;
  setSubprompt: (prompt: string) => void;
  setOutputIdea: (idea: string) => void;
  setOutputOutline: (outline: string) => void;
  setOutputContent: (content: string) => void;
  setOutputSecondContent: (content: string) => void;
  setCombinedContent: (content: string) => void;
  addTokenUsage: (usage: TokenUsage) => void;
  setLoading: (key: keyof AppState['isLoading'], value: boolean) => void;
  clearAll: () => void;
  clearOutputs: () => void;
}

const initialAISettings: AISettings = {
  provider: 'Claude',
  model: 'claude-3-7-sonnet-20250219',
  temperature: 0.7,
  topP: 0.9,
  maxTokens: 8192,
};

export const useAppStore = create<AppState>((set) => ({
  // Initial State
  urls: [],
  crawledContent: [],
  keyword: '',
  language: 'Vietnamese',
  contentFormat: 'Blog Post',
  brandName: '',
  categoryNews: '',
  sector: '',
  styleWriter: '',
  tone: '',
  targetAudience: {},
  aiSettings: initialAISettings,
  searchQueries: [],
  searchType: 'google',
  referralInfo: {},
  useSubprompt: false,
  subprompt: '',
  outputIdea: '',
  outputOutline: '',
  outputContent: '',
  outputSecondContent: '',
  combinedContent: '',
  tokenUsage: [],
  totalInputTokens: 0,
  totalOutputTokens: 0,
  totalCost: 0,
  isLoading: {
    crawl: false,
    searchUrls: false,
    searchInfo: false,
    idea: false,
    outline: false,
    content: false,
    secondContent: false,
  },

  // Actions
  setUrls: (urls) => set({ urls }),
  setCrawledContent: (content) => set({ crawledContent: content }),
  setKeyword: (keyword) => set({ keyword }),
  setLanguage: (language) => set({ language }),
  setContentFormat: (format) => set({ contentFormat: format }),
  setBrandName: (name) => set({ brandName: name }),
  setCategoryNews: (category) => set({ categoryNews: category }),
  setSector: (sector) => set({ sector }),
  setStyleWriter: (style) => set({ styleWriter: style }),
  setTone: (tone) => set({ tone }),
  setTargetAudience: (audience) =>
    set((state) => ({
      targetAudience: { ...state.targetAudience, ...audience },
    })),
  setAISettings: (settings) =>
    set((state) => ({
      aiSettings: { ...state.aiSettings, ...settings },
    })),
  setSearchQueries: (queries) => set({ searchQueries: queries }),
  setSearchType: (type) => set({ searchType: type }),
  setReferralInfo: (info) => set({ referralInfo: info }),
  setUseSubprompt: (use) => set({ useSubprompt: use }),
  setSubprompt: (prompt) => set({ subprompt: prompt }),
  setOutputIdea: (idea) => set({ outputIdea: idea }),
  setOutputOutline: (outline) => set({ outputOutline: outline }),
  setOutputContent: (content) => set({ outputContent: content }),
  setOutputSecondContent: (content) => set({ outputSecondContent: content }),
  setCombinedContent: (content) => set({ combinedContent: content }),
  addTokenUsage: (usage) =>
    set((state) => ({
      tokenUsage: [...state.tokenUsage, usage],
      totalInputTokens: state.totalInputTokens + usage.inputTokens,
      totalOutputTokens: state.totalOutputTokens + usage.outputTokens,
      totalCost: state.totalCost + usage.totalCost,
    })),
  setLoading: (key, value) =>
    set((state) => ({
      isLoading: { ...state.isLoading, [key]: value },
    })),
  clearAll: () =>
    set({
      urls: [],
      crawledContent: [],
      keyword: '',
      language: 'Vietnamese',
      contentFormat: 'Blog Post',
      brandName: '',
      categoryNews: '',
      sector: '',
      styleWriter: '',
      tone: '',
      targetAudience: {},
      aiSettings: initialAISettings,
      searchQueries: [],
      searchType: 'google',
      referralInfo: {},
      useSubprompt: false,
      subprompt: '',
      outputIdea: '',
      outputOutline: '',
      outputContent: '',
      outputSecondContent: '',
      combinedContent: '',
      tokenUsage: [],
      totalInputTokens: 0,
      totalOutputTokens: 0,
      totalCost: 0,
    }),
  clearOutputs: () =>
    set({
      outputIdea: '',
      outputOutline: '',
      outputContent: '',
      outputSecondContent: '',
      combinedContent: '',
      crawledContent: [],
      referralInfo: {},
    }),
}));
