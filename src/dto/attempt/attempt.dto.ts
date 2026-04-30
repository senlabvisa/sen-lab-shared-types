import type { AttemptStatus } from '../../enums/attempt-status.enum.js';

/** Score par critère évalué par le prof. Clé = id du critère dans la rubric. */
export type RubricEvaluation = Record<string, number>;

export interface AttemptDto {
  id: string;
  studentId: string;
  simulationId: string;
  assignmentId?: string;
  status: AttemptStatus;
  score: number | null;
  dataJson: Record<string, unknown>;
  teacherComment?: string;
  teacherRubric?: RubricEvaluation;
  publishedAt?: string;
  createdAt: string;
  syncedAt: string | null;
}

export interface StartAttemptDto {
  simulationId: string;
  assignmentId?: string;
}

export interface CompleteAttemptDto {
  score: number;
  dataJson: Record<string, unknown>;
}

export interface EvaluateAttemptDto {
  teacherComment?: string;
  teacherRubric?: RubricEvaluation;
}
