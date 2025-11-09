import { NextRequest, NextResponse } from 'next/server';
import { generateContent } from '@/lib/ai-clients';
import { loadPrompt, formatPrompt, buildPromptData } from '@/lib/prompts';
import { AISettings, ContentRequest } from '@/lib/types';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { settings, contentRequest, keywordType } = body as {
      settings: AISettings;
      contentRequest: ContentRequest;
      keywordType?: string;
    };

    // Load prompt template
    const promptTemplate = await loadPrompt('idea', settings.provider.toLowerCase());

    // Build prompt data
    const promptData = buildPromptData(contentRequest, {
      list_type_keyword: keywordType || '',
    });

    // Format prompt
    const prompt = formatPrompt(promptTemplate, promptData);

    // Generate content
    const response = await generateContent(prompt, settings);

    // Prepend keyword type if provided
    const finalContent = keywordType
      ? `${keywordType}\n\n${response.content}`
      : response.content;

    return NextResponse.json({
      content: finalContent,
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      cost: response.cost,
    });
  } catch (error) {
    console.error('Generate idea error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Generation failed' },
      { status: 500 }
    );
  }
}
