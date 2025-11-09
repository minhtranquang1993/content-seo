'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';

export default function TokenUsageLog() {
  const { tokenUsage, totalInputTokens, totalOutputTokens, totalCost } =
    useAppStore();

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Token Usage Log</h3>

      <div className="output-box h-48">
        {tokenUsage.map((usage, index) => (
          <div key={index} className="mb-2 text-xs">
            <div>Input Tokens: {usage.inputTokens}</div>
            <div>Output Tokens: {usage.outputTokens}</div>
            <div>Cost: ${usage.totalCost.toFixed(4)}</div>
            <div className="border-b border-gray-300 my-1"></div>
          </div>
        ))}
        {tokenUsage.length > 0 && (
          <div className="mt-2 font-bold text-sm">
            <div>Total Input: {totalInputTokens}</div>
            <div>Total Output: {totalOutputTokens}</div>
            <div>Total Cost: ${totalCost.toFixed(4)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
