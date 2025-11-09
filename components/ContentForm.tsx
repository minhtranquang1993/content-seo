'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';
import { ContentFormat, StyleWriter } from '@/lib/types';

const CONTENT_FORMATS: ContentFormat[] = [
  'Blog Post',
  'Article',
  'Product Description',
  'How-to Guide',
  'List Post',
  'News Report',
  'Case Study',
  'Comparison Post',
  'Interview',
  'Expert Roundup',
  'Review',
  'Opinion Piece',
];

const STYLE_WRITERS: StyleWriter[] = [
  'Descriptive Writing',
  'Narrative Writing',
  'Expository Writing',
  'Persuasive Writing',
  'Creative Writing',
  'Technical Writing',
  'Analytical Writing',
  'Reflective Writing',
  'Journalistic Writing',
  'Academic Writing',
];

export default function ContentForm() {
  const {
    keyword,
    language,
    contentFormat,
    brandName,
    categoryNews,
    sector,
    styleWriter,
    tone,
    setKeyword,
    setLanguage,
    setContentFormat,
    setBrandName,
    setCategoryNews,
    setSector,
    setStyleWriter,
    setTone,
  } = useAppStore();

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">My Information</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Keyword:</label>
          <input
            type="text"
            className="input-field"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Nhập từ khóa..."
          />
        </div>

        <div>
          <label className="label">Language:</label>
          <select
            className="input-field"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="Vietnamese">Vietnamese</option>
            <option value="English">English</option>
          </select>
        </div>

        <div>
          <label className="label">Content Format:</label>
          <select
            className="input-field"
            value={contentFormat}
            onChange={(e) => setContentFormat(e.target.value as ContentFormat)}
          >
            {CONTENT_FORMATS.map((format) => (
              <option key={format} value={format}>
                {format}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Brand Name:</label>
          <input
            type="text"
            className="input-field"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="Tên thương hiệu..."
          />
        </div>

        <div>
          <label className="label">Category News:</label>
          <input
            type="text"
            className="input-field"
            value={categoryNews}
            onChange={(e) => setCategoryNews(e.target.value)}
            placeholder="Danh mục tin tức..."
          />
        </div>

        <div>
          <label className="label">Sector:</label>
          <input
            type="text"
            className="input-field"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            placeholder="Lĩnh vực..."
          />
        </div>

        <div>
          <label className="label">Style Writer:</label>
          <select
            className="input-field"
            value={styleWriter}
            onChange={(e) => setStyleWriter(e.target.value as StyleWriter)}
          >
            <option value="">Choose Style</option>
            {STYLE_WRITERS.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Tone:</label>
          <input
            type="text"
            className="input-field"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            placeholder="Giọng điệu..."
          />
        </div>
      </div>
    </div>
  );
}
