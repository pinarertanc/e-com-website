/** @jest-environment node */

import {
  AppRole,
  getRolesFromUser,
  hasRole,
  ROLES_CLAIM,
  tryGetRolesClaimFromIdToken,
  isAdmin,
  getSessionUser,
  requireUser,
  requireAdmin,
  getAdmin,
  requireUserOr401,
  requireAdminOr403,
} from './auth0-utils';
import type { Auth0SessionUser } from './auth0-utils';
import { auth0 } from './auth0';
import { redirect } from 'next/navigation';

jest.mock('./auth0', () => ({
  auth0: {
    getSession: jest.fn(),
  },
}));

jest.mock('next/navigation', () => ({
  redirect: jest.fn(),
}));

function createMockToken(payload: Record<string, unknown>): string {
  const header = Buffer.from(
    JSON.stringify({ alg: 'RS256', typ: 'JWT' }),
  ).toString('base64url');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${header}.${body}.signature`;
}

const mockAdminToken = createMockToken({
  sub: 'admin-user-id',
  name: 'Admin User',
  email: 'admin@example.com',
  [ROLES_CLAIM]: [AppRole.ADMIN],
});
const mockInvalidToken = 'not-a-valid-token';

const mockAdminUserSession: Auth0SessionUser = {
  sub: 'admin-user-id',
  name: 'Admin User',
  email: 'admin@example.com',
  [ROLES_CLAIM]: [AppRole.ADMIN],
};

const mockUserSession: Auth0SessionUser = {
  sub: 'regular-user-id',
  name: 'Regular User',
  email: 'user@example.com',
  [ROLES_CLAIM]: [AppRole.USER],
};

const mockUserWithoutRolesSession: Auth0SessionUser = {
  sub: 'user-without-roles-id',
  name: 'User Without Roles',
  email: 'no-roles@example.com',
};

describe('auth0-utils', () => {
  describe('tryGetRolesClaimFromIdToken', () => {
    it('should return admin role as array for admin user token', () => {
      expect(tryGetRolesClaimFromIdToken(mockAdminToken)).toStrictEqual(['admin']);
    });

    it('should return empty array if token input wasnt a string', () => {
      expect(tryGetRolesClaimFromIdToken(123)).toStrictEqual([]);
    });

    it('should return empty array if token input was in incorrect format', () => {
      expect(tryGetRolesClaimFromIdToken(mockInvalidToken)).toStrictEqual([]);
    });
  });

  describe('getRolesFromUser', () => {
    it.each([null, undefined])('should return an empty array for a %s user', (user) => {
      expect(getRolesFromUser(user)).toStrictEqual([]);
    });

    it('should return an empty array when the roles claim is missing', () => {
      expect(getRolesFromUser(mockUserWithoutRolesSession)).toStrictEqual([]);
    });

    it.each([
      { label: 'undefined', value: undefined },
      { label: 'null', value: null },
      { label: 'a string', value: AppRole.ADMIN },
      { label: 'a number', value: 123 },
      { label: 'a boolean', value: true },
      { label: 'an object', value: { role: AppRole.ADMIN } },
    ])('should return an empty array when the roles claim is $label', ({ value }) => {
      expect(getRolesFromUser({ [ROLES_CLAIM]: value })).toStrictEqual([]);
    });

    it('should return an empty array for an empty roles array', () => {
      expect(getRolesFromUser({ [ROLES_CLAIM]: [] })).toStrictEqual([]);
    });

    it('should preserve multiple string roles in their original order', () => {
      expect(
        getRolesFromUser({
          [ROLES_CLAIM]: [AppRole.ADMIN, AppRole.USER],
        }),
      ).toStrictEqual([AppRole.ADMIN, AppRole.USER]);
    });

    it('should filter non-string entries out of a mixed roles array', () => {
      const user = {
        [ROLES_CLAIM]: [
          AppRole.ADMIN,
          123,
          null,
          undefined,
          true,
          {},
          [AppRole.ADMIN],
          AppRole.USER,
        ],
      };

      expect(getRolesFromUser(user)).toStrictEqual([AppRole.ADMIN, AppRole.USER]);
    });

    it('should return an empty array when every role is a non-string', () => {
      expect(
        getRolesFromUser({
          [ROLES_CLAIM]: [123, null, undefined, false, {}, []],
        }),
      ).toStrictEqual([]);
    });

    it('should preserve string values without validating or normalizing them', () => {
      const roles = ['', ' ', 'ADMIN', 'unknown-role', AppRole.ADMIN, AppRole.ADMIN];

      expect(getRolesFromUser({ [ROLES_CLAIM]: roles })).toStrictEqual(roles);
    });

    it('should return a new array without modifying the original roles', () => {
      const roles = Object.freeze([AppRole.ADMIN, 123, AppRole.USER]);
      const result = getRolesFromUser({ [ROLES_CLAIM]: roles });

      expect(result).toStrictEqual([AppRole.ADMIN, AppRole.USER]);
      expect(result).not.toBe(roles);
      expect(roles).toStrictEqual([AppRole.ADMIN, 123, AppRole.USER]);
    });
  });

  describe('hasRole', () => {
    it('should return true when admin user and role ADMIN is provided', () => {
      expect(hasRole(mockAdminUserSession, AppRole.ADMIN)).toBeTruthy();
    });

    it('should return true when regular user and role USER is provided', () => {
      expect(hasRole(mockUserSession, AppRole.USER)).toBe(true);
    });

    it('should return false for a user without roles', () => {
      expect(hasRole(mockUserWithoutRolesSession, AppRole.USER)).toBe(false);
      expect(hasRole(mockUserWithoutRolesSession, AppRole.ADMIN)).toBe(false);
    });
  });

  describe('isAdmin', () => {
    it('should return true for an admin user', () => {
      expect(isAdmin(mockAdminUserSession)).toBe(true);
    });

    it('should return false for a regular user', () => {
      expect(isAdmin(mockUserSession)).toBe(false);
    });

    it('should return false for a user without roles', () => {
      expect(isAdmin(mockUserWithoutRolesSession)).toBe(false);
    });

    it.each([null, undefined])('should return false for user', (user) => {
      expect(isAdmin(user)).toBe(false);
    });
  });

  const mockedGetSession = auth0.getSession as jest.Mock;
  const mockedRedirect = redirect as unknown as jest.Mock;

  describe('getSessionUser', () => {
    it('should return null when session is null', async () => {
      mockedGetSession.mockResolvedValue(null);
      const user = await getSessionUser();
      expect(user).toBeNull();
    });

    it('should return user as-is when user already has roles claim', async () => {
      mockedGetSession.mockResolvedValue({ user: mockAdminUserSession });
      const user = await getSessionUser();
      expect(user).toEqual(mockAdminUserSession);
    });

    it('should enrich user with roles from idToken if user lacks roles claim', async () => {
      mockedGetSession.mockResolvedValue({
        user: mockUserWithoutRolesSession,
        tokenSet: { idToken: mockAdminToken },
      });
      const user = await getSessionUser();
      expect(user?.[ROLES_CLAIM]).toStrictEqual(['admin']);
    });
  });

  describe('requireUser', () => {
    it('should redirect to /auth/login when there is no session', async () => {
      mockedGetSession.mockResolvedValue(null);
      await requireUser();
      expect(mockedRedirect).toHaveBeenCalledWith('/auth/login');
    });

    it('should return user and not redirect when authenticated', async () => {
      mockedGetSession.mockResolvedValue({ user: mockUserSession });
      const user = await requireUser();
      expect(user).toEqual(mockUserSession);
      expect(mockedRedirect).not.toHaveBeenCalled();
    });
  });

  describe('requireAdmin', () => {
    it('should redirect to /forbidden when user is not an admin', async () => {
      mockedGetSession.mockResolvedValue({ user: mockUserSession });
      await requireAdmin();
      expect(mockedRedirect).toHaveBeenCalledWith('/forbidden');
    });

    it('should return admin user and not redirect when user is an admin', async () => {
      mockedGetSession.mockResolvedValue({ user: mockAdminUserSession });
      const user = await requireAdmin();
      expect(user).toEqual(mockAdminUserSession);
      expect(mockedRedirect).not.toHaveBeenCalled();
    });
  });

  describe('getAdmin', () => {
    it('should return user when user is an admin', async () => {
      mockedGetSession.mockResolvedValue({ user: mockAdminUserSession });
      const user = await getAdmin();
      expect(user).toEqual(mockAdminUserSession);
    });

    it('should return null when there is no session', async () => {
      mockedGetSession.mockResolvedValue(null);
      const user = await getAdmin();
      expect(user).toBeNull();
    });

    it('should return null when user is not an admin', async () => {
      mockedGetSession.mockResolvedValue({ user: mockUserSession });
      const user = await getAdmin();
      expect(user).toBeNull();
    });
  });

  describe('requireUserOr401', () => {
    it('should return user when authenticated', async () => {
      mockedGetSession.mockResolvedValue({ user: mockUserSession });
      const user = await requireUserOr401();
      expect(user).toEqual(mockUserSession);
    });

    it('should return 401 Response when unauthenticated', async () => {
      mockedGetSession.mockResolvedValue(null);
      const result = await requireUserOr401();
      expect(result).toBeInstanceOf(Response);
      expect((result as Response).status).toBe(401);
      await expect((result as Response).json()).resolves.toEqual({
        error: 'Unauthorized',
      });
    });
  });

  describe('requireAdminOr403', () => {
    it('should return user when user is an admin', async () => {
      mockedGetSession.mockResolvedValue({ user: mockAdminUserSession });
      const user = await requireAdminOr403();
      expect(user).toEqual(mockAdminUserSession);
    });

    it('should return 401 Response when unauthenticated', async () => {
      mockedGetSession.mockResolvedValue(null);
      const result = await requireAdminOr403();
      expect(result).toBeInstanceOf(Response);
      expect((result as Response).status).toBe(401);
      await expect((result as Response).json()).resolves.toEqual({
        error: 'Unauthorized',
      });
    });

    it('should return 403 Response when user is not an admin', async () => {
      mockedGetSession.mockResolvedValue({ user: mockUserSession });
      const result = await requireAdminOr403();
      expect((result as Response).status).toBe(403);
      await expect((result as Response).json()).resolves.toEqual({
        error: 'Forbidden',
      });
    });
  });
});