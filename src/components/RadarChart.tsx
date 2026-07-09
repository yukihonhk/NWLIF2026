import React from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import type { BenefitsScores } from '../types/assessment';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface Props { scores: BenefitsScores; }

export const RadarChart: React.FC<Props> = ({ scores }) => {
  const data = {
    labels: ['Reputation', 'People', 'Cost', 'Environmental\nImpact', 'Efficiency'],
    datasets: [{
      label: 'Benefits Score',
      data: [scores.reputation, scores.people, scores.cost, scores.environmentalImpact, scores.efficiency],
      backgroundColor: 'rgba(13, 148, 136, 0.25)',
      borderColor: 'rgba(13, 148, 136, 1)',
      borderWidth: 2,
      pointBackgroundColor: 'rgba(13, 148, 136, 1)',
      pointRadius: 5,
    }],
  };
  const options = {
    scales: { r: { min: 0, max: 10, ticks: { stepSize: 2, font: { size: 11 } }, pointLabels: { font: { size: 13, weight: 'bold' as const } } } },
    plugins: { legend: { display: false } },
    responsive: true,
    maintainAspectRatio: true,
  };
  return <Radar data={data} options={options} />;
};
