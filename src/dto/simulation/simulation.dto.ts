import type { Subject } from '../../enums/subject.enum.js';

/**
 * Critère pédagogique défini sur le TP (par sysadmin) ou customisé par le prof.
 */
export interface RubricCriterion {
  /** identifiant stable au sein du gabarit, ex: "demarche", "calculs" */
  id: string;
  /** label affiché à l'élève / au prof */
  label: string;
  /** note maximale sur ce critère */
  maxScore: number;
  /** description optionnelle de ce qu'on évalue */
  description?: string;
}

export interface RubricTemplate {
  /** Liste ordonnée des critères. */
  criteria: RubricCriterion[];
}

export interface SimulationDto {
  id: string;
  title: string;
  subject: Subject;
  targetGrade: string;
  slug: string;
  rubricTemplate?: RubricTemplate;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSimulationDto {
  title: string;
  subject: Subject;
  targetGrade: string;
  slug: string;
  rubricTemplate?: RubricTemplate;
}

export interface UpdateSimulationDto {
  title?: string;
  subject?: Subject;
  targetGrade?: string;
  rubricTemplate?: RubricTemplate;
}
