import { NextRequest, NextResponse } from 'next/server';
import { generateContent } from '@/lib/ai-clients';
import { AISettings } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { keyword, settings } = body as {
      keyword: string;
      settings: AISettings;
    };

    const prompt = `Based on ${keyword}, please help me determine if ${keyword} belongs to any of the following keyword types:
Informational Keywords
Commercial Keywords
Navigational Keywords
Transactional Keywords
Local Keywords
Brand Keywords

Remember to answer in the correct text, without writing long, rambling lines. Choose only 1 correct answer.`;

    const response = await generateContent(prompt, settings);

    return NextResponse.json({
      keywordType: response.content.trim(),
    });
  } catch (error) {
    console.error('Determine keyword type error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Determination failed' },
      { status: 500 }
    );
  }
}
