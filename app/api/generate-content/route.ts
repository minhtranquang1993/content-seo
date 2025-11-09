import { NextRequest, NextResponse } from 'next/server';
import { generateContent } from '@/lib/ai-clients';
import { loadPrompt, formatPrompt, buildPromptData } from '@/lib/prompts';
import { AISettings, ContentRequest } from '@/lib/types';

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { settings, contentRequest, outputIdea, outputOutline } = body as {
      settings: AISettings;
      contentRequest: ContentRequest;
      outputIdea: string;
      outputOutline: string;
    };

    // Load prompt template
    const promptTemplate = await loadPrompt('content', settings.provider.toLowerCase());

    // Build prompt data
    const promptData = buildPromptData(contentRequest, {
      output_idea: outputIdea || '',
      output_outline: outputOutline || '',
    });

    // Format prompt
    const prompt = formatPrompt(promptTemplate, promptData);

    // Generate content
    const response = await generateContent(prompt, settings);

    return NextResponse.json({
      content: response.content,
      inputTokens: response.inputTokens,
      outputTokens: response.outputTokens,
      cost: response.cost,
    });
  } catch (error) {
    console.error('Generate content error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Generation failed' },
      { status: 500 }
    );
  }
}
