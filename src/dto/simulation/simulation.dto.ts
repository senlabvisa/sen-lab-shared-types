import type { Subject } from '../../enums/subject.enum.js';

export interface SimulationDto {
  id: string;
  title: string;
  subject: Subject;
  targetGrade: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSimulationDto {
  title: string;
  subject: Subject;
  targetGrade: string;
  slug: string;
}
