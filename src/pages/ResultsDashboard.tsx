import React from 'react';
import { useNavigate } from 'react-router-dom';
import { RadarChart } from '../components/RadarChart';
import { ScoreCard } from '../components/ScoreCard';
import { RecommendationBanner } from '../components/RecommendationBanner';
import type { Assessment } from '../types/assessment';

export const ResultsDashboard: React.FC = () => {
  const navigate = useNavigate();
  const raw = sessionStorage.getItem('current_assessment');
  const assessment: Assessment | null = raw ? JSON.parse(raw) : null;

  if (!assessment || !assessment.result) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-500 mb-4">No assessment data found.</p>
          <button onClick={() => navigate('/assess')} className="bg-teal-600 text-white px-6 py-2 rounded-lg">Start Assessment</button>
        </div>
      </div>
    );
  }

  const { name, businessUnit, date, benefits, evaluation, result } = assessment;

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-slate-50 print:bg-white">
      <header className="bg-slate-900 text-white py-4 px-8 flex items-center gap-4 print:hidden">
        <div className="bg-teal-500 text-white font-black text-xl w-10 h-10 rounded-lg flex items-center justify-center">IS</div>
        <div>
          <h1 className="text-lg font-bold">IS AI Assessment Framework</h1>
          <p className="text-slate-400 text-xs">Assessment Results</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h2 className="text-2xl font-black text-slate-800">{name}</h2>
          <p className="text-slate-500 text-sm mt-1">{businessUnit} · Assessed {date}</p>
        </div>

        <RecommendationBanner result={result} />

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-700 mb-4">Part A — Benefits Radar</h3>
            <RadarChart scores={benefits} />
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-700 mb-4">Part B — Evaluation Criteria</h3>
            <div className="grid grid-cols-2 gap-3">
              <ScoreCard label="Ethical Alignment" score={evaluation.ethicalAlignment} tooltip="Alignment with responsible AI principles" />
              <ScoreCard label="Resource Return" score={evaluation.resourceReturn} tooltip="ROI and resource justification" />
              <ScoreCard label="Sustainability" score={evaluation.sustainability} tooltip="Long-term operational sustainability" />
              <ScoreCard label="Environmental Impact" score={evaluation.environmentalImpact} tooltip="Environmental harm minimisation" />
            </div>
          </div>
        </div>

        <div className="flex gap-4 print:hidden">
          <button onClick={() => navigate('/assess')} className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition-colors">+ New Assessment</button>
          <button onClick={handlePrint} className="flex-1 border-2 border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-colors">🖨️ Print / Save PDF</button>
          <button onClick={() => navigate('/')} className="flex-1 border-2 border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-3 rounded-xl transition-colors">🏠 Home</button>
        </div>
      </main>
    </div>
  );
};
