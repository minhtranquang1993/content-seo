'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { AIProvider } from '@/lib/types';

const AI_MODELS = {
  OpenAI: ['gpt-4o-mini', 'gpt-4o-2024-08-06'],
  Claude: [
    'claude-3-haiku-20240307',
    'claude-3-5-sonnet-20241022',
    'claude-3-opus-20240229',
    'claude-3-5-sonnet-20240620',
    'claude-3-7-sonnet-20250219',
  ],
  Gemini: ['gemini-1.5-pro', 'gemini-1.5-flash'],
};

export default function AISettings() {
  const { aiSettings, setAISettings } = useAppStore();

  const handleProviderChange = (provider: AIProvider) => {
    const defaultModel = AI_MODELS[provider][AI_MODELS[provider].length - 1];
    setAISettings({ provider, model: defaultModel });
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">AI Settings</h3>

      <div className="space-y-4">
        <div>
          <label className="label">Select AI:</label>
          <select
            className="input-field"
            value={aiSettings.provider}
            onChange={(e) => handleProviderChange(e.target.value as AIProvider)}
          >
            <option value="OpenAI">OpenAI</option>
            <option value="Claude">Claude</option>
            <option value="Gemini">Gemini</option>
          </select>
        </div>

        <div>
          <label className="label">Model:</label>
          <select
            className="input-field"
            value={aiSettings.model}
            onChange={(e) => setAISettings({ model: e.target.value })}
          >
            {AI_MODELS[aiSettings.provider].map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Temperature:</label>
          <input
            type="number"
            className="input-field"
            value={aiSettings.temperature}
            onChange={(e) =>
              setAISettings({ temperature: parseFloat(e.target.value) })
            }
            step="0.1"
            min="0"
            max="2"
          />
        </div>

        <div>
          <label className="label">Top P:</label>
          <input
            type="number"
            className="input-field"
            value={aiSettings.topP}
            onChange={(e) => setAISettings({ topP: parseFloat(e.target.value) })}
            step="0.1"
            min="0"
            max="1"
          />
        </div>

        <div>
          <label className="label">Max Tokens:</label>
          <input
            type="number"
            className="input-field"
            value={aiSettings.maxTokens}
            onChange={(e) => setAISettings({ maxTokens: parseInt(e.target.value) })}
            step="100"
            min="100"
          />
        </div>
      </div>
    </div>
  );
}
