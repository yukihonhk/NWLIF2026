import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScoreSlider } from '../components/ScoreSlider';
import { calculateResult } from '../utils/scoring';
import { saveAssessment } from '../utils/storage';
import type { Assessment } from '../types/assessment';

const BENEFIT_TIPS: Record<string, string> = {
  reputation: 'How much does this AI initiative improve public trust, brand image, or stakeholder confidence?',
  people: 'What is the benefit to employees, customers, or wider society? Consider wellbeing, fairness, and inclusion.',
  cost: 'What financial savings or revenue opportunities does this create? Consider TCO and ROI.',
  environmentalImpact: 'Does this AI use case produce positive environmental outcomes? (e.g., reduced emissions, waste reduction)',
  efficiency: 'How much does this improve speed, quality, or eliminate manual effort in processes?',
};

const EVAL_TIPS: Record<string, string> = {
  ethicalAlignment: 'Does this comply with responsible AI principles? Consider bias, transparency, accountability, and privacy.',
  resourceReturn: 'Is the resource investment (time, money, infrastructure) justified by expected returns?',
  sustainability: 'Can this be maintained and scaled sustainably over the long term? Consider technical debt and ongoing costs.',
  environmentalImpact: 'Does this minimise environmental harm? Consider compute energy, data centre usage, and carbon footprint.',
};

export const AssessmentForm: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState({ name: '', description: '', businessUnit: '' });
  const [benefits, setBenefits] = useState({ reputation: 5, people: 5, cost: 5, environmentalImpact: 5, efficiency: 5 });
  const [evaluation, setEvaluation] = useState({ ethicalAlignment: 5, resourceReturn: 5, sustainability: 5, environmentalImpact: 5 });

  const handleSubmit = () => {
    const result = calculateResult(evaluation);
    const assessment: Assessment = {
      id: Date.now().toString(),
      ...details,
      date: new Date().toLocaleDateString('en-GB'),
      benefits,
      evaluation,
      result,
    };
    saveAssessment(assessment);
    sessionStorage.setItem('current_assessment', JSON.stringify(assessment));
    navigate('/results');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-900 text-white py-4 px-8 flex items-center gap-4">
        <div className="bg-teal-500 text-white font-black text-xl w-10 h-10 rounded-lg flex items-center justify-center">IS</div>
        <div>
          <h1 className="text-lg font-bold">IS AI Assessment Framework</h1>
          <p className="text-slate-400 text-xs">New Use Case Assessment</p>
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-6 py-10">
        <div className="flex gap-2 mb-8">
          {[1,2,3].map(s => (
            <div key={s} className={`flex-1 h-2 rounded-full ${s <= step ? 'bg-teal-500' : 'bg-slate-200'}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Use Case Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Use Case Name *</label>
                <input value={details.name} onChange={e => setDetails({...details, name: e.target.value})} className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="e.g. AI-powered customer query routing" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
                <textarea value={details.description} onChange={e => setDetails({...details, description: e.target.value})} rows={3} className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Brief description of the AI use case..." />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Business Unit / Owner</label>
                <input value={details.businessUnit} onChange={e => setDetails({...details, businessUnit: e.target.value})} className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="e.g. Digital Services" />
              </div>
            </div>
            <button disabled={!details.name} onClick={() => setStep(2)} className="mt-8 w-full bg-teal-600 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl transition-colors">Next: Benefits Scoring →</button>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Part A — Benefits Scoring</h2>
            <p className="text-slate-500 text-sm mb-6">Score each benefit dimension from 1 (very low) to 10 (very high).</p>
            {Object.entries(benefits).map(([key, val]) => (
              <ScoreSlider key={key} label={key.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())} tooltip={BENEFIT_TIPS[key]} value={val} onChange={v => setBenefits({...benefits, [key]: v})} />
            ))}
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(1)} className="flex-1 border border-slate-300 text-slate-700 font-bold py-3 rounded-xl">← Back</button>
              <button onClick={() => setStep(3)} className="flex-1 bg-teal-600 text-white font-bold py-3 rounded-xl">Next: Evaluation →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Part B — Evaluation Criteria</h2>
            <p className="text-slate-500 text-sm mb-6">IS framework gates: score each criterion 1–10. These determine the recommendation.</p>
            {Object.entries(evaluation).map(([key, val]) => (
              <ScoreSlider key={key} label={key.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())} tooltip={EVAL_TIPS[key]} value={val} onChange={v => setEvaluation({...evaluation, [key]: v})} />
            ))}
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(2)} className="flex-1 border border-slate-300 text-slate-700 font-bold py-3 rounded-xl">← Back</button>
              <button onClick={handleSubmit} className="flex-1 bg-teal-600 text-white font-bold py-3 rounded-xl">View Results →</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
