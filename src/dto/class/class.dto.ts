export interface ClassDto {
  id: string;
  teacherId: string;
  name: string;
  academicYear: string;
  subject?: string;
  gradeLevel?: string;
  joinCode: string;
  whitelist: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateClassDto {
  teacherId: string;
  name: string;
  academicYear: string;
  subject?: string;
  gradeLevel?: string;
}

export interface ClassStudentDto {
  classId: string;
  studentId: string;
}

export interface JoinClassDto {
  code: string;
}

export interface JoinClassResultDto {
  classId: string;
  className: string;
}

export interface UpdateClassWhitelistDto {
  whitelist: string[];
}

export interface AssignmentDto {
  id: string;
  classId: string;
  simulationId: string;
  dueAt?: string;
  createdAt: string;
}

export interface CreateAssignmentDto {
  simulationId: string;
  dueAt?: string;
}
