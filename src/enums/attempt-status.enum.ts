export const ATTEMPT_STATUS = {
  STARTED: 'started',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export type AttemptStatus = (typeof ATTEMPT_STATUS)[keyof typeof ATTEMPT_STATUS];
