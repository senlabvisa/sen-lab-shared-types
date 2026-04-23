import type { Role } from '../../enums/role.enum.js';

export interface CreateUserDto {
  fullName: string;
  identifier: string;
  password: string;
  role: Role;
  phoneNumber?: string;
  schoolId?: string;
  gradeLevel?: string;
}
