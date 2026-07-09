import React from 'react';
import { useNavigate } from 'react-router-dom';
import { loadAssessments } from '../utils/storage';
import { RECOMMENDATION_CONFIG } from '../utils/scoring';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const assessments = loadAssessments();
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-900 text-white py-6 px-8 flex items-center gap-4">
        <div className="bg-teal-500 text-white font-black text-xl w-12 h-12 rounded-lg flex items-center justify-center">IS</div>
        <div>
          <h1 className="text-xl font-bold">IS AI Assessment Framework</h1>
          <p className="text-slate-400 text-sm">Responsible AI Use Case Evaluation</p>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-800 mb-4">AI Use Case Assessment Dashboard</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">Evaluate your AI initiative against IS's framework covering ethical alignment, resource return, sustainability, and environmental impact using a 1–10 scoring model.</p>
          <button onClick={() => navigate('/assess')} className="mt-8 bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-10 rounded-xl text-lg transition-colors shadow-lg">Start New Assessment</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[['Ethical Alignment','⚖️'],['Resource Return','💰'],['Sustainability','🌱'],['Env. Impact','🌍']].map(([label, icon]) => (
            <div key={label} className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-100">
              <div className="text-3xl mb-2">{icon}</div>
              <div className="text-sm font-semibold text-slate-700">{label}</div>
            </div>
          ))}
        </div>
        {assessments.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-slate-700 mb-4">Recent Assessments</h3>
            <div className="space-y-3">
              {assessments.slice(0,5).map(a => {
                const cfg = a.result ? RECOMMENDATION_CONFIG[a.result.level] : null;
                return (
                  <div key={a.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-slate-800">{a.name}</div>
                      <div className="text-sm text-slate-500">{a.businessUnit} · {a.date}</div>
                    </div>
                    {cfg && <span className={`text-sm font-bold px-3 py-1 rounded-full border ${cfg.bg} ${cfg.color}`}>{cfg.icon} {cfg.label}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
