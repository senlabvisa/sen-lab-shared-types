import type { Role } from '../../enums/role.enum.js';

export interface UserDto {
  id: string;
  fullName: string;
  identifier: string;
  role: Role;
  phoneNumber?: string;
  schoolId?: string;
  gradeLevel?: string;
  xpPoints: number;
  createdAt: string;
  updatedAt: string;
}
