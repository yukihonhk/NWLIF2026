export interface Assessment {
  id: string;
  name: string;
  description: string;
  businessUnit: string;
  date: string;
  benefits: BenefitsScores;
  evaluation: EvaluationScores;
  result?: AssessmentResult;
}

export interface BenefitsScores {
  reputation: number;
  people: number;
  cost: number;
  environmentalImpact: number;
  efficiency: number;
}

export interface EvaluationScores {
  ethicalAlignment: number;
  resourceReturn: number;
  sustainability: number;
  environmentalImpact: number;
}

export type RecommendationLevel = 'STRONGLY_RECOMMENDED' | 'CONDITIONALLY_RECOMMENDED' | 'REVIEW_REQUIRED' | 'NOT_RECOMMENDED';

export interface AssessmentResult {
  compositeScore: number;
  level: RecommendationLevel;
  warnings: string[];
}
