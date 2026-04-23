export interface ClassDto {
  id: string;
  teacherId: string;
  name: string;
  academicYear: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateClassDto {
  teacherId: string;
  name: string;
  academicYear: string;
}

export interface ClassStudentDto {
  classId: string;
  studentId: string;
}
