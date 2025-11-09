'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';

export default function ReferralInfo() {
  const {
    searchQueries,
    searchType,
    referralInfo,
    setSearchQueries,
    setSearchType,
    setReferralInfo,
    setLoading,
  } = useAppStore();

  const [queriesText, setQueriesText] = useState('');

  const handleSearchInfo = async () => {
    const queries = queriesText.split(',').map((q) => q.trim()).filter(Boolean);

    if (queries.length === 0) {
      alert('Vui lòng nhập ít nhất một truy vấn');
      return;
    }

    setSearchQueries(queries);
    setLoading('searchInfo', true);

    try {
      const response = await fetch('/api/search-info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ queries, searchType }),
      });

      const data = await response.json();
      if (data.results) {
        setReferralInfo(data.results);
        alert('Tìm kiếm thông tin thành công!');
      }
    } catch (error) {
      alert('Lỗi khi tìm kiếm: ' + (error as Error).message);
    } finally {
      setLoading('searchInfo', false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Referral Information</h3>

      <div className="space-y-4">
        <div>
          <label className="label">Search Queries (comma-separated):</label>
          <input
            type="text"
            className="input-field"
            value={queriesText}
            onChange={(e) => setQueriesText(e.target.value)}
            placeholder="query1, query2, query3..."
          />
        </div>

        <div>
          <label className="label">Info News from Google:</label>
          <textarea
            className="output-box"
            value={JSON.stringify(referralInfo, null, 2)}
            readOnly
          />
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="google"
              checked={searchType === 'google'}
              onChange={(e) => setSearchType(e.target.value as 'google')}
            />
            <span>Google</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="perplexity"
              checked={searchType === 'perplexity'}
              onChange={(e) => setSearchType(e.target.value as 'perplexity')}
            />
            <span>Perplexity</span>
          </label>
        </div>

        <button onClick={handleSearchInfo} className="btn-primary">
          Search Info
        </button>
      </div>
    </div>
  );
}
