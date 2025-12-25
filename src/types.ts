export enum TestId {
  DEPRESSION = 'depression',
  HAPPINESS = 'happiness',
  ANGER = 'anger',
  RELATIONSHIP = 'relationship',
  ADDICTION = 'addiction',
  WILLINGNESS = 'willingness',
}

export interface Question {
  id: number;
  text: string;
}

export interface ScoringRange {
  min: number;
  max: number;
  label: string;
  color?: string; // Optional hex color for UI emphasis
}

export interface TestConfig {
  id: TestId;
  name: string;
  description: string;
  questions: Question[];
  scoring: ScoringRange[];
}

export interface AssessmentRecord {
  id: string;
  testId: TestId;
  timestamp: number; // Stored as epoch
  dateStr: string; // Stored as YYYY-MM-DD for grouping
  scores: number[]; // Array of scores matching question indices
  totalScore: number;
  resultLabel: string;
}
