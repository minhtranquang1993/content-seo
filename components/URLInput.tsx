'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';

export default function URLInput() {
  const { urls, setUrls, setCrawledContent, setLoading, keyword } = useAppStore();
  const [urlText, setUrlText] = useState('');

  const handleCrawl = async () => {
    const urlList = urlText.split('\n').filter(url => url.trim());
    setUrls(urlList);
    setLoading('crawl', true);

    try {
      const response = await fetch('/api/crawl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls: urlList }),
      });

      const data = await response.json();
      if (data.contents) {
        setCrawledContent(data.contents);
        alert('Crawl thành công!');
      }
    } catch (error) {
      alert('Lỗi khi crawl: ' + (error as Error).message);
    } finally {
      setLoading('crawl', false);
    }
  };

  const handleSearchUrls = async () => {
    if (!keyword) {
      alert('Vui lòng nhập keyword trước');
      return;
    }

    setLoading('searchUrls', true);

    try {
      const response = await fetch('/api/search-urls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword }),
      });

      const data = await response.json();
      if (data.urls) {
        setUrlText(data.urls.join('\n'));
        alert(`Tìm thấy ${data.urls.length} URLs`);
      }
    } catch (error) {
      alert('Lỗi khi tìm kiếm URLs: ' + (error as Error).message);
    } finally {
      setLoading('searchUrls', false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">URLs</h3>
      <label className="label">Enter URLs (max 5):</label>
      <textarea
        className="textarea"
        value={urlText}
        onChange={(e) => setUrlText(e.target.value)}
        placeholder="Nhập URLs, mỗi URL một dòng..."
        rows={4}
      />
      <div className="flex gap-2 mt-3">
        <button onClick={handleCrawl} className="btn-primary">
          Crawl
        </button>
        <button onClick={handleSearchUrls} className="btn-secondary">
          Search URL
        </button>
      </div>
    </div>
  );
}
