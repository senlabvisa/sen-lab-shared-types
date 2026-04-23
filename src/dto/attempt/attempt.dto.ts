import type { AttemptStatus } from '../../enums/attempt-status.enum.js';

export interface AttemptDto {
  id: string;
  studentId: string;
  simulationId: string;
  status: AttemptStatus;
  score: number | null;
  dataJson: Record<string, unknown>;
  createdAt: string;
  syncedAt: string | null;
}

export interface StartAttemptDto {
  simulationId: string;
}

export interface CompleteAttemptDto {
  score: number;
  dataJson: Record<string, unknown>;
}
