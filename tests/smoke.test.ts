import { describe, it, expect } from 'vitest';
import { ROLE, SUBJECT, ATTEMPT_STATUS } from '../src/index.js';
import type { LoginDto, UserDto, AuthTokensDto } from '../src/index.js';

describe('shared-types smoke', () => {
  it('exposes ROLE values', () => {
    expect(ROLE.STUDENT).toBe('student');
    expect(ROLE.TEACHER).toBe('teacher');
    expect(ROLE.ADMIN).toBe('admin');
    expect(ROLE.SYSADMIN).toBe('sysadmin');
  });

  it('exposes SUBJECT values', () => {
    expect(SUBJECT.MATHS).toBe('Maths');
    expect(SUBJECT.PHYSIQUE_CHIMIE).toBe('Physique-Chimie');
    expect(SUBJECT.SVT).toBe('SVT');
  });

  it('exposes ATTEMPT_STATUS values', () => {
    expect(ATTEMPT_STATUS.STARTED).toBe('started');
    expect(ATTEMPT_STATUS.COMPLETED).toBe('completed');
    expect(ATTEMPT_STATUS.FAILED).toBe('failed');
  });

  it('allows typed DTO construction', () => {
    const login: LoginDto = { identifier: 'school-001/admin', password: 'pwd' };
    const tokens: AuthTokensDto = { accessToken: 'a', refreshToken: 'r', expiresIn: 900 };
    const user: UserDto = {
      id: '00000000-0000-0000-0000-000000000000',
      fullName: 'Admin',
      identifier: 'school-001/admin',
      role: ROLE.ADMIN,
      xpPoints: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    expect(login.identifier).toContain('admin');
    expect(tokens.expiresIn).toBeGreaterThan(0);
    expect(user.role).toBe('admin');
  });
});
