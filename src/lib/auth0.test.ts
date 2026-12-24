/** @jest-environment node */

jest.mock('@/lib/users', () => ({
  upsertUserFromLogin: jest.fn(),
}));

jest.mock('@auth0/nextjs-auth0/server', () => ({
  Auth0Client: jest.fn(),
}));

import { Auth0Client } from '@auth0/nextjs-auth0/server';
import { upsertUserFromLogin } from '@/lib/users';
import { redirectAfterLogin } from './auth0';

const mockedAuth0Client = Auth0Client as jest.Mock;
const mockedUpsertUser = upsertUserFromLogin as jest.Mock;

const { onCallback } = mockedAuth0Client.mock.calls[0][0];

describe('auth0', () => {
  describe('redirectAfterLogin', () => {
    it('should return 500 NextResponse when appBaseUrl is missing', async () => {
      const result = redirectAfterLogin(undefined, '/cart');
      expect(result.status).toBe(500);
      await expect(result.text()).resolves.toBe(
        'appBaseUrl could not be resolved for the callback redirect.'
      );
    });

    it('should redirect to safe returnTo path', () => {
      const result = redirectAfterLogin('https://example.com', '/cart');

      expect(result.status).toBe(307);
      expect(result.headers.get('location')).toBe('https://example.com/cart');
    });

    it('should redirect to root when returnTo is undefined', () => {
      const result = redirectAfterLogin('https://example.com', undefined);

      expect(result.status).toBe(307);
      expect(result.headers.get('location')).toBe('https://example.com/');
    });

    it('should prevent open redirect and fall back to root', () => {
      const resultDoubleSlash = redirectAfterLogin('https://example.com', '//evil.com');
      expect(resultDoubleSlash.status).toBe(307);
      expect(resultDoubleSlash.headers.get('location')).toBe('https://example.com/');

      const resultExternal = redirectAfterLogin('https://example.com', 'https://evil.com');
      expect(resultExternal.status).toBe(307);
      expect(resultExternal.headers.get('location')).toBe('https://example.com/');
    });

    it('should handle trailing slash in appBaseUrl without double slashes', () => {
      const result = redirectAfterLogin('https://example.com/', '/cart');

      expect(result.status).toBe(307);
      expect(result.headers.get('location')).toBe('https://example.com/cart');
    });
  });

  describe('onCallback', () => {
    beforeEach(() => {
      mockedUpsertUser.mockClear();
    });

    it('should return 500 NextResponse and not upsert user when error is present', async () => {
      const error = new Error('Auth0 login failed');
      const result = await onCallback(error, { appBaseUrl: 'https://example.com' }, null);

      expect(mockedUpsertUser).not.toHaveBeenCalled();
      expect(result.status).toBe(500);
      await expect(result.text()).resolves.toBe('Auth0 login failed');
    });

    it('should upsert user and redirect when session is present', async () => {
      const mockUser = { sub: 'auth0|123', email: 'test@example.com' };
      const result = await onCallback(
        null,
        { appBaseUrl: 'https://example.com', returnTo: '/cart' },
        { user: mockUser }
      );

      expect(mockedUpsertUser).toHaveBeenCalledWith(mockUser);
      expect(result.status).toBe(307);
      expect(result.headers.get('location')).toBe('https://example.com/cart');
    });

    it('should not upsert user and still redirect when session is missing', async () => {
      const result = await onCallback(
        null,
        { appBaseUrl: 'https://example.com', returnTo: '/' },
        null
      );

      expect(mockedUpsertUser).not.toHaveBeenCalled();
      expect(result.status).toBe(307);
      expect(result.headers.get('location')).toBe('https://example.com/');
    });
  });
});