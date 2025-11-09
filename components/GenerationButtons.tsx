'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { ContentRequest } from '@/lib/types';

export default function GenerationButtons() {
  const {
    keyword,
    language,
    contentFormat,
    brandName,
    categoryNews,
    sector,
    styleWriter,
    tone,
    targetAudience,
    crawledContent,
    referralInfo,
    useSubprompt,
    subprompt,
    aiSettings,
    outputIdea,
    outputOutline,
    outputContent,
    setOutputIdea,
    setOutputOutline,
    setOutputContent,
    setOutputSecondContent,
    setCombinedContent,
    addTokenUsage,
    setLoading,
    isLoading,
    clearAll,
    clearOutputs,
  } = useAppStore();

  const buildContentRequest = (): ContentRequest => ({
    keyword,
    language,
    contentFormat,
    brandName,
    categoryNews,
    sector,
    styleWriter,
    tone,
    targetAudience,
    crawledContent,
    referralInfo,
    subprompt: useSubprompt ? subprompt : undefined,
  });

  const handleRunIdea = async () => {
    if (!keyword) {
      alert('Vui lòng nhập keyword');
      return;
    }

    setLoading('idea', true);

    try {
      // Determine keyword type
      const keywordTypeResponse = await fetch('/api/determine-keyword-type', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword, settings: aiSettings }),
      });
      const { keywordType } = await keywordTypeResponse.json();

      // Generate idea
      const response = await fetch('/api/generate-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settings: aiSettings,
          contentRequest: buildContentRequest(),
          keywordType,
        }),
      });

      const data = await response.json();
      if (data.content) {
        setOutputIdea(data.content);
        if (data.inputTokens && data.outputTokens) {
          addTokenUsage({
            inputTokens: data.inputTokens,
            outputTokens: data.outputTokens,
            totalCost: data.cost || 0,
          });
        }
        alert('Idea generation complete!');
      }
    } catch (error) {
      alert('Lỗi: ' + (error as Error).message);
    } finally {
      setLoading('idea', false);
    }
  };

  const handleRunOutline = async () => {
    if (!outputIdea) {
      alert('Vui lòng chạy Idea trước');
      return;
    }

    setLoading('outline', true);

    try {
      const response = await fetch('/api/generate-outline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settings: aiSettings,
          contentRequest: buildContentRequest(),
          outputIdea,
        }),
      });

      const data = await response.json();
      if (data.content) {
        setOutputOutline(data.content);
        if (data.inputTokens && data.outputTokens) {
          addTokenUsage({
            inputTokens: data.inputTokens,
            outputTokens: data.outputTokens,
            totalCost: data.cost || 0,
          });
        }
        alert('Outline generation complete!');
      }
    } catch (error) {
      alert('Lỗi: ' + (error as Error).message);
    } finally {
      setLoading('outline', false);
    }
  };

  const handleRunContent = async () => {
    if (!outputOutline) {
      alert('Vui lòng chạy Outline trước');
      return;
    }

    setLoading('content', true);

    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settings: aiSettings,
          contentRequest: buildContentRequest(),
          outputIdea,
          outputOutline,
        }),
      });

      const data = await response.json();
      if (data.content) {
        setOutputContent(data.content);
        if (data.inputTokens && data.outputTokens) {
          addTokenUsage({
            inputTokens: data.inputTokens,
            outputTokens: data.outputTokens,
            totalCost: data.cost || 0,
          });
        }
        alert('Content generation complete!');
      }
    } catch (error) {
      alert('Lỗi: ' + (error as Error).message);
    } finally {
      setLoading('content', false);
    }
  };

  const handleCombineContent = () => {
    if (!outputContent) {
      alert('Không có content để kết hợp');
      return;
    }

    // Find and remove last heading
    const headingPattern = /<h([234])>(.*?)<\/h\1>/g;
    const headings = [...outputContent.matchAll(headingPattern)];

    let combinedText = outputContent;
    if (headings.length > 0) {
      const lastHeading = headings[headings.length - 1][0];
      const lastHeadingIndex = outputContent.lastIndexOf(lastHeading);
      combinedText = outputContent.substring(0, lastHeadingIndex).trim();
    }

    const combined = `${combinedText}\n\n${outputSecondContent}`;
    setCombinedContent(combined);
    alert('Content combined successfully!');
  };

  const handleSaveContent = (format: 'txt' | 'docx') => {
    const content = combinedContent || outputContent;
    if (!content) {
      alert('Không có nội dung để lưu');
      return;
    }

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${keyword || 'content'}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <div className="flex flex-wrap gap-3">
        <button onClick={handleRunIdea} className="btn-primary" disabled={isLoading.idea}>
          {isLoading.idea ? 'Running...' : 'Run Idea'}
        </button>

        <button
          onClick={handleRunOutline}
          className="btn-primary"
          disabled={!outputIdea || isLoading.outline}
        >
          {isLoading.outline ? 'Running...' : 'Run Outline'}
        </button>

        <button
          onClick={handleRunContent}
          className="btn-primary"
          disabled={!outputOutline || isLoading.content}
        >
          {isLoading.content ? 'Running...' : 'Run Content'}
        </button>

        <button
          onClick={handleCombineContent}
          className="btn-secondary"
          disabled={!outputContent || !outputSecondContent}
        >
          Combine Content
        </button>

        <button onClick={() => handleSaveContent('txt')} className="btn-secondary">
          Save TXT
        </button>

        <button onClick={clearOutputs} className="btn-secondary">
          Delete Outputs
        </button>

        <button onClick={clearAll} className="btn-secondary">
          Clear All
        </button>
      </div>
    </div>
  );
}
