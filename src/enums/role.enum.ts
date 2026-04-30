export const ROLE = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  /** Administrateur d'une école (gestion profs/élèves/classes de SON école). */
  ADMIN: 'admin',
  /** Super-administrateur global : crée les écoles, gère le catalogue de simulations. */
  SYSADMIN: 'sysadmin',
} as const;

export type Role = (typeof ROLE)[keyof typeof ROLE];
