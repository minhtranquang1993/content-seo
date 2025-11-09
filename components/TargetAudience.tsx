'use client';

import React from 'react';
import { useAppStore } from '@/lib/store';

const AGE_OPTIONS = [
  'from 18 to 29 year olds',
  'from 30 to 44 year olds',
  'from 45 year olds or older',
];

const SEX_OPTIONS = ['All genders', 'Male', 'Female'];

const LOCATION_OPTIONS = [
  'Vietnam',
  'Singapore',
  'United States',
  'Australia',
  'China',
  'Japan',
  'Korea',
  'Thailand',
];

const MARRIED_OPTIONS = [
  'Single',
  'In a Relationship',
  'Married',
  'New Parents',
  'Parents of Toddlers',
  'Preschool Parents',
  'Early School Parents',
  'Preteen Parents',
  'Teen Parents',
  'Adult Child Parents',
];

export default function TargetAudience() {
  const { targetAudience, setTargetAudience } = useAppStore();

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Target Audience</h3>

      <div className="space-y-4">
        <div>
          <label className="label">Age:</label>
          <select
            className="input-field"
            value={targetAudience.age || ''}
            onChange={(e) => setTargetAudience({ age: e.target.value })}
          >
            <option value="">Select Age</option>
            {AGE_OPTIONS.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Sex:</label>
          <select
            className="input-field"
            value={targetAudience.sex || ''}
            onChange={(e) => setTargetAudience({ sex: e.target.value })}
          >
            <option value="">Select Sex</option>
            {SEX_OPTIONS.map((sex) => (
              <option key={sex} value={sex}>
                {sex}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Interests:</label>
          <input
            type="text"
            className="input-field"
            value={targetAudience.interests || ''}
            onChange={(e) => setTargetAudience({ interests: e.target.value })}
            placeholder="Sở thích..."
          />
        </div>

        <div>
          <label className="label">Location:</label>
          <select
            className="input-field"
            value={targetAudience.location || ''}
            onChange={(e) => setTargetAudience({ location: e.target.value })}
          >
            <option value="">Select Location</option>
            {LOCATION_OPTIONS.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Married:</label>
          <select
            className="input-field"
            value={targetAudience.married || ''}
            onChange={(e) => setTargetAudience({ married: e.target.value })}
          >
            <option value="">Select Status</option>
            {MARRIED_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
