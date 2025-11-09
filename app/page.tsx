'use client';

import React from 'react';
import URLInput from '@/components/URLInput';
import SubPrompt from '@/components/SubPrompt';
import ContentForm from '@/components/ContentForm';
import AISettings from '@/components/AISettings';
import ReferralInfo from '@/components/ReferralInfo';
import TargetAudience from '@/components/TargetAudience';
import TokenUsageLog from '@/components/TokenUsageLog';
import GenerationButtons from '@/components/GenerationButtons';
import ContentOutputs from '@/components/ContentOutputs';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-[1600px] mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            AI Content Generator
          </h1>
          <p className="text-gray-600">
            Tạo nội dung SEO chuyên nghiệp với AI
          </p>
        </header>

        {/* URL and Sub-Prompt Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <URLInput />
          <SubPrompt />
        </div>

        {/* Main Settings Row */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
          <ContentForm />
          <AISettings />
          <ReferralInfo />
          <div className="space-y-4">
            <TargetAudience />
            <TokenUsageLog />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mb-6">
          <GenerationButtons />
        </div>

        {/* Content Outputs */}
        <ContentOutputs />

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-gray-500">
          <p>© 2025 AI Content Generator - Powered by OpenAI, Claude & Gemini</p>
        </footer>
      </div>
    </div>
  );
}
