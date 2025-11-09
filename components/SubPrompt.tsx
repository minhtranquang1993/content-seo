'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';

export default function SubPrompt() {
  const { useSubprompt, subprompt, setUseSubprompt, setSubprompt } = useAppStore();

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Sub-Prompt</h3>

      <div className="space-y-3">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={useSubprompt}
            onChange={(e) => setUseSubprompt(e.target.checked)}
          />
          <span className="text-sm font-medium">Use Sub-Prompt</span>
        </label>

        <textarea
          className="textarea"
          value={subprompt}
          onChange={(e) => setSubprompt(e.target.value)}
          disabled={!useSubprompt}
          placeholder="Nhập sub-prompt bổ sung..."
          rows={3}
        />
      </div>
    </div>
  );
}
