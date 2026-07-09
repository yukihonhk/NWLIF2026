import React from 'react';

interface Props {
  label: string;
  tooltip: string;
  value: number;
  onChange: (v: number) => void;
}

export const ScoreSlider: React.FC<Props> = ({ label, tooltip, value, onChange }) => {
  const color = value >= 7 ? 'text-green-600' : value >= 4 ? 'text-yellow-600' : 'text-red-600';
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-1">
        <label className="font-semibold text-slate-700">{label}</label>
        <span className={`text-2xl font-bold ${color}`}>{value}</span>
      </div>
      <p className="text-xs text-slate-500 mb-2">{tooltip}</p>
      <input
        type="range" min={1} max={10} step={1} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
      />
      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>1 — Low</span><span>10 — High</span>
      </div>
    </div>
  );
};
