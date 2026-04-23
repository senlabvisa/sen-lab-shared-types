export const SUBJECT = {
  MATHS: 'Maths',
  PHYSIQUE_CHIMIE: 'Physique-Chimie',
  SVT: 'SVT',
} as const;

export type Subject = (typeof SUBJECT)[keyof typeof SUBJECT];
