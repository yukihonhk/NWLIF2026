import React from 'react';
import type { AssessmentResult } from '../types/assessment';
import { RECOMMENDATION_CONFIG } from '../utils/scoring';

export const RecommendationBanner: React.FC<{ result: AssessmentResult }> = ({ result }) => {
  const cfg = RECOMMENDATION_CONFIG[result.level];
  return (
    <div className={`border-2 rounded-2xl p-6 ${cfg.bg}`}>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-4xl">{cfg.icon}</span>
        <div>
          <p className={`text-sm font-medium uppercase tracking-wide opacity-70 ${cfg.color}`}>IS Framework Recommendation</p>
          <h2 className={`text-2xl font-bold ${cfg.color}`}>{cfg.label}</h2>
        </div>
        <div className="ml-auto text-center">
          <div className={`text-5xl font-black ${cfg.color}`}>{result.compositeScore}</div>
          <div className={`text-xs font-medium ${cfg.color}`}>Composite Score</div>
        </div>
      </div>
      <p className={`text-sm mt-1 ${cfg.color}`}>{cfg.summary}</p>
      {result.warnings.length > 0 && (
        <ul className="mt-3 space-y-1">
          {result.warnings.map((w, i) => (
            <li key={i} className="text-sm flex gap-2"><span>⚠️</span><span>{w}</span></li>
          ))}
        </ul>
      )}
    </div>
  );
};
