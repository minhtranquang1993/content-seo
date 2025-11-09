import axios from 'axios';
import * as cheerio from 'cheerio';

const EXCLUDED_DOMAINS = [
  'youtube.com',
  'wikipedia.org',
  'facebook.com',
  'medium.com',
  'shopee.vn',
  'linkedin.com',
];

export function isValidDomain(url: string): boolean {
  try {
    const urlObj = new URL(url);
    const domain = urlObj.hostname.replace('www.', '');
    return !EXCLUDED_DOMAINS.some(excluded => domain.includes(excluded));
  } catch {
    return false;
  }
}

export async function extractContent(url: string): Promise<string> {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      timeout: 30000,
    });

    const $ = cheerio.load(response.data);

    // Remove unwanted elements
    $('script, style, nav, header, footer, iframe, noscript').remove();

    // Try common content selectors
    const selectors = [
      'div.entry-content',
      'div.post-content',
      'article',
      'main',
      'div.detail-content',
      'div#wordpress-content',
      'div.content-text',
      'div.the-content',
      'div[itemprop="articleBody"]',
      'div.post-body',
      'div.article-content',
      'div.story-body',
      'div#ftwp-postcontent',
      'div.body_content',
      'div.elementor-container',
      'div.post_detail',
      'div.news-detail',
      'post-content-parent',
      'pn-wrapper',
    ];

    let content = '';
    for (const selector of selectors) {
      const element = $(selector);
      if (element.length > 0) {
        content = element.text();
        break;
      }
    }

    // Fallback to body text
    if (!content) {
      content = $('body').text();
    }

    // Clean up whitespace
    return content
      .replace(/\s+/g, ' ')
      .replace(/\n\s*\n/g, '\n\n')
      .trim();
  } catch (error) {
    throw new Error(`Failed to crawl ${url}: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function crawlMultipleUrls(urls: string[]): Promise<string[]> {
  const results: string[] = [];

  for (const url of urls.slice(0, 5)) { // Limit to 5 URLs
    try {
      if (!isValidDomain(url)) {
        results.push(`Skipped invalid domain: ${url}`);
        continue;
      }
      const content = await extractContent(url);
      results.push(content);
    } catch (error) {
      results.push(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  return results;
}

// Google Custom Search
export async function searchUrls(keyword: string): Promise<string[]> {
  const apiKey = process.env.GOOGLE_SEARCH_API_KEY;
  const searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;

  if (!apiKey || !searchEngineId) {
    throw new Error('Google Search API credentials not configured');
  }

  try {
    const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
      params: {
        key: apiKey,
        cx: searchEngineId,
        q: keyword,
        num: 10,
        lr: 'lang_vi',
      },
    });

    if (response.data.items) {
      return response.data.items
        .map((item: any) => item.link)
        .filter((url: string) => isValidDomain(url));
    }

    return [];
  } catch (error) {
    throw new Error(`Google Search failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Google Custom Search for info
export async function searchInfo(queries: string[]): Promise<Record<string, string[]>> {
  const apiKey = process.env.GOOGLE_SEARCH_API_KEY;
  const searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;

  if (!apiKey || !searchEngineId) {
    throw new Error('Google Search API credentials not configured');
  }

  const results: Record<string, string[]> = {};

  for (const query of queries) {
    try {
      const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
        params: {
          key: apiKey,
          cx: searchEngineId,
          q: query,
        },
      });

      if (response.data.items) {
        results[query] = response.data.items
          .slice(0, 3)
          .map((item: any) => item.snippet);
      } else {
        results[query] = ['No results found.'];
      }
    } catch (error) {
      results[query] = [`Error: ${error instanceof Error ? error.message : 'Unknown error'}`];
    }
  }

  return results;
}
