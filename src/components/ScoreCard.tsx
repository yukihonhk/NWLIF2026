import React from 'react';

interface Props {
  label: string;
  score: number;
  tooltip?: string;
}

export const ScoreCard: React.FC<Props> = ({ label, score, tooltip }) => {
  const color = score >= 7 ? 'border-green-400 bg-green-50 text-green-700'
    : score >= 4 ? 'border-yellow-400 bg-yellow-50 text-yellow-700'
    : 'border-red-400 bg-red-50 text-red-700';
  return (
    <div className={`border-2 rounded-xl p-4 flex flex-col items-center ${color}`} title={tooltip}>
      <span className="text-3xl font-bold">{score}</span>
      <span className="text-sm font-medium mt-1 text-center">{label}</span>
      <span className="text-xs mt-1">/10</span>
    </div>
  );
};
