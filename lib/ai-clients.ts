import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AISettings, GenerationResponse } from './types';
import { encoding_for_model } from 'tiktoken';

// OpenAI Client
export async function generateWithOpenAI(
  prompt: string,
  settings: AISettings
): Promise<GenerationResponse> {
  const client = new OpenAI({
    apiKey: settings.apiKey || process.env.OPENAI_API_KEY,
  });

  const response = await client.chat.completions.create({
    model: settings.model,
    messages: [{ role: 'user', content: prompt }],
    temperature: settings.temperature,
    top_p: settings.topP,
    max_tokens: settings.maxTokens,
  });

  return {
    content: response.choices[0].message.content || '',
    inputTokens: response.usage?.prompt_tokens,
    outputTokens: response.usage?.completion_tokens,
  };
}

// Claude Client
export async function generateWithClaude(
  prompt: string,
  settings: AISettings
): Promise<GenerationResponse> {
  const client = new Anthropic({
    apiKey: settings.apiKey || process.env.ANTHROPIC_API_KEY,
  });

  // Calculate input tokens
  const encoding = encoding_for_model('gpt-4');
  const inputTokens = encoding.encode(prompt).length;

  const response = await client.messages.create({
    model: settings.model,
    max_tokens: settings.maxTokens,
    temperature: settings.temperature,
    top_p: settings.topP,
    messages: [{ role: 'user', content: prompt }],
  });

  const content = response.content[0].type === 'text' ? response.content[0].text : '';
  const outputTokens = encoding.encode(content).length;

  // Calculate cost (approximate pricing for Claude)
  // Claude 3.5 Sonnet: $3/M input, $15/M output
  const cost = (inputTokens * 3 / 1000000) + (outputTokens * 15 / 1000000);

  return {
    content,
    inputTokens,
    outputTokens,
    cost,
  };
}

// Gemini Client
export async function generateWithGemini(
  prompt: string,
  settings: AISettings
): Promise<GenerationResponse> {
  const genAI = new GoogleGenerativeAI(
    settings.apiKey || process.env.GOOGLE_AI_API_KEY || ''
  );

  const model = genAI.getGenerativeModel({ model: settings.model });

  const result = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: settings.temperature,
      topP: settings.topP,
      maxOutputTokens: settings.maxTokens,
    },
  });

  const response = await result.response;
  return {
    content: response.text(),
  };
}

// Perplexity Client
export async function searchWithPerplexity(query: string): Promise<string> {
  const client = new OpenAI({
    apiKey: process.env.PERPLEXITY_API_KEY,
    baseURL: 'https://api.perplexity.ai',
  });

  const response = await client.chat.completions.create({
    model: 'llama-3.1-sonar-large-128k-online',
    messages: [
      {
        role: 'system',
        content: 'You are an artificial intelligence assistant. Provide a concise summary of the most relevant information for the given query.',
      },
      {
        role: 'user',
        content: query,
      },
    ],
  });

  return response.choices[0].message.content || '';
}

// Main generation function
export async function generateContent(
  prompt: string,
  settings: AISettings
): Promise<GenerationResponse> {
  switch (settings.provider) {
    case 'OpenAI':
      return generateWithOpenAI(prompt, settings);
    case 'Claude':
      return generateWithClaude(prompt, settings);
    case 'Gemini':
      return generateWithGemini(prompt, settings);
    default:
      throw new Error(`Unsupported AI provider: ${settings.provider}`);
  }
}
