import yaml from 'js-yaml';
import { promises as fs } from 'fs';
import path from 'path';
import { ContentRequest } from './types';

export async function loadPrompt(promptType: string, aiProvider: string): Promise<string> {
  try {
    const fileName = `${promptType}-${aiProvider.toLowerCase()}.yaml`;
    const filePath = path.join(process.cwd(), 'prompts', fileName);
    const fileContent = await fs.readFile(filePath, 'utf-8');
    const data = yaml.load(fileContent) as { prompt: string };
    return data.prompt;
  } catch (error) {
    console.error(`Error loading prompt ${promptType}-${aiProvider}:`, error);
    return getDefaultPrompt(promptType);
  }
}

export function formatPrompt(template: string, data: Record<string, any>): string {
  let result = template;

  for (const [key, value] of Object.entries(data)) {
    const regex = new RegExp(`\\{${key}\\}`, 'g');
    const replacement = typeof value === 'object' ? JSON.stringify(value) : String(value || '');
    result = result.replace(regex, replacement);
  }

  return result;
}

export function buildPromptData(request: ContentRequest, additionalData?: Record<string, any>): Record<string, any> {
  return {
    keyword: request.keyword,
    language: request.language,
    sector: request.sector || '',
    content_format: request.contentFormat,
    brand_name: request.brandName || '',
    category_news: request.categoryNews || '',
    style_writer: request.styleWriter || '',
    tone_writer: request.tone || '',
    target_audience: formatTargetAudience(request.targetAudience),
    crawled_content: Array.isArray(request.crawledContent) ? request.crawledContent.join('\n\n') : '',
    referral_info: request.referralInfo ? JSON.stringify(request.referralInfo) : '',
    location: request.targetAudience?.location || '',
    subprompt: request.subprompt || '',
    ...additionalData,
  };
}

function formatTargetAudience(audience?: ContentRequest['targetAudience']): string {
  if (!audience) return '';

  return `Age: ${audience.age || ''}, Gender: ${audience.sex || ''}, Interests: ${audience.interests || ''}, Location: ${audience.location || ''}, Marital Status: ${audience.married || ''}`;
}

// Default prompts for fallback
function getDefaultPrompt(promptType: string): string {
  const defaults: Record<string, string> = {
    idea: `Generate content ideas for the keyword: {keyword}
Language: {language}
Content Format: {content_format}
Sector: {sector}

Please provide creative and SEO-friendly content ideas.`,

    outline: `Create a detailed outline for content about: {keyword}
Language: {language}
Content Format: {content_format}
Brand: {brand_name}
Target Audience: {target_audience}

Based on the following idea:
{output_idea}

Please create a comprehensive outline with main sections and subsections.`,

    content: `Write complete content based on the following:

Keyword: {keyword}
Language: {language}
Outline: {output_outline}
Brand: {brand_name}
Style: {style_writer}
Tone: {tone_writer}
Target Audience: {target_audience}

Reference Information:
{referral_info}

Please write engaging, SEO-optimized content following the outline.`,
  };

  return defaults[promptType] || 'No prompt available';
}
