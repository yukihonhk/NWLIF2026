import type { EvaluationScores, AssessmentResult, RecommendationLevel } from '../types/assessment';

export function calculateResult(scores: EvaluationScores): AssessmentResult {
  const values = [scores.ethicalAlignment, scores.resourceReturn, scores.sustainability, scores.environmentalImpact];
  const compositeScore = values.reduce((a, b) => a + b, 0) / values.length;

  let level: RecommendationLevel;
  if (compositeScore >= 8.0) level = 'STRONGLY_RECOMMENDED';
  else if (compositeScore >= 6.0) level = 'CONDITIONALLY_RECOMMENDED';
  else if (compositeScore >= 4.0) level = 'REVIEW_REQUIRED';
  else level = 'NOT_RECOMMENDED';

  const warnings: string[] = [];
  if (scores.ethicalAlignment < 4) warnings.push('Ethical Alignment score is critically low — review AI ethics policy compliance');
  if (scores.resourceReturn < 4) warnings.push('Resource Return score is critically low — ROI justification needed');
  if (scores.sustainability < 4) warnings.push('Sustainability score is critically low — long-term viability at risk');
  if (scores.environmentalImpact < 4) warnings.push('Environmental Impact score is critically low — environmental risk assessment required');

  return { compositeScore: Math.round(compositeScore * 10) / 10, level, warnings };
}

export const RECOMMENDATION_CONFIG: Record<RecommendationLevel, { label: string; summary: string; color: string; bg: string; icon: string }> = {
  STRONGLY_RECOMMENDED: { label: 'Strongly Recommended', summary: 'Proceed with full implementation', color: 'text-green-800', bg: 'bg-green-100 border-green-400', icon: '✅' },
  CONDITIONALLY_RECOMMENDED: { label: 'Conditionally Recommended', summary: 'Proceed with a mitigation plan in place', color: 'text-yellow-800', bg: 'bg-yellow-100 border-yellow-400', icon: '🟡' },
  REVIEW_REQUIRED: { label: 'Review Required', summary: 'Significant concerns — requires senior review before proceeding', color: 'text-orange-800', bg: 'bg-orange-100 border-orange-400', icon: '⚠️' },
  NOT_RECOMMENDED: { label: 'Not Recommended', summary: 'Do not proceed — framework criteria not met', color: 'text-red-800', bg: 'bg-red-100 border-red-400', icon: '❌' },
};
