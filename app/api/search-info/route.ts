import { NextRequest, NextResponse } from 'next/server';
import { searchInfo } from '@/lib/crawler';
import { searchWithPerplexity } from '@/lib/ai-clients';

export async function POST(request: NextRequest) {
  try {
    const { queries, searchType = 'google' } = await request.json();

    if (!queries || !Array.isArray(queries)) {
      return NextResponse.json(
        { error: 'Queries array is required' },
        { status: 400 }
      );
    }

    if (searchType === 'perplexity') {
      const results: Record<string, string[]> = {};

      for (const query of queries) {
        const result = await searchWithPerplexity(query);
        results[query] = [result];
      }

      return NextResponse.json({ results });
    } else {
      // Google search
      const results = await searchInfo(queries);
      return NextResponse.json({ results });
    }
  } catch (error) {
    console.error('Search info error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Search failed' },
      { status: 500 }
    );
  }
}
