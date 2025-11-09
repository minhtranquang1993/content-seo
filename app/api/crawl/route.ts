import { NextRequest, NextResponse } from 'next/server';
import { crawlMultipleUrls } from '@/lib/crawler';

export const maxDuration = 60; // 60 seconds timeout for Vercel

export async function POST(request: NextRequest) {
  try {
    const { urls } = await request.json();

    if (!urls || !Array.isArray(urls)) {
      return NextResponse.json(
        { error: 'URLs array is required' },
        { status: 400 }
      );
    }

    const contents = await crawlMultipleUrls(urls);

    return NextResponse.json({ contents });
  } catch (error) {
    console.error('Crawl error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Crawling failed' },
      { status: 500 }
    );
  }
}
