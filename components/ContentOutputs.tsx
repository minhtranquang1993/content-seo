'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';

export default function ContentOutputs() {
  const {
    crawledContent,
    outputIdea,
    outputOutline,
    outputContent,
    outputSecondContent,
    combinedContent,
  } = useAppStore();

  return (
    <div className="space-y-4">
      {/* Row 1: Crawled, Idea, Outline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card">
          <h3 className="text-sm font-semibold mb-2">Crawled Content</h3>
          <div className="output-box h-40">
            {crawledContent.map((content, index) => (
              <div key={index} className="mb-4">
                <div className="font-bold text-xs text-primary-600">
                  Content from URL {index + 1}:
                </div>
                <div className="text-xs">{content}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-sm font-semibold mb-2">Idea Log</h3>
          <div className="output-box h-40">{outputIdea}</div>
        </div>

        <div className="card">
          <h3 className="text-sm font-semibold mb-2">Outline Log</h3>
          <div className="output-box h-40">{outputOutline}</div>
        </div>
      </div>

      {/* Row 2: Content, Second Content, Combined */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card">
          <h3 className="text-sm font-semibold mb-2">Content Log</h3>
          <div className="output-box h-40">{outputContent}</div>
        </div>

        <div className="card">
          <h3 className="text-sm font-semibold mb-2">Second Content Log</h3>
          <div className="output-box h-40">{outputSecondContent}</div>
        </div>

        <div className="card">
          <h3 className="text-sm font-semibold mb-2">Combined Content Log</h3>
          <div className="output-box h-40">{combinedContent}</div>
        </div>
      </div>
    </div>
  );
}
