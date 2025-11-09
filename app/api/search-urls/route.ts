import { NextRequest, NextResponse } from 'next/server';
import { searchUrls } from '@/lib/crawler';

export async function POST(request: NextRequest) {
  try {
    const { keyword } = await request.json();

    if (!keyword) {
      return NextResponse.json(
        { error: 'Keyword is required' },
        { status: 400 }
      );
    }

    const urls = await searchUrls(keyword);

    return NextResponse.json({ urls });
  } catch (error) {
    console.error('Search URLs error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Search failed' },
      { status: 500 }
    );
  }
}
