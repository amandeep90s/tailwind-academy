import { beforeEach, describe, expect, it } from 'vitest';
import { authService, DEMO_CREDENTIALS } from '@/services/authService';
import { selectIsAuthenticated, useAuthStore } from '@/store/authStore';
import { resolveTheme } from '@/store/themeStore';
import { utilityService } from '@/services/contentService';

describe('authService', () => {
  it('logs in the seeded demo user without exposing the password hash', async () => {
    const session = await authService.login(DEMO_CREDENTIALS);
    expect(session.user.email).toBe(DEMO_CREDENTIALS.email);
    expect(session.token).toBeTruthy();
    expect(session.user).not.toHaveProperty('passwordHash');
  });

  it('rejects wrong passwords', async () => {
    await expect(
      authService.login({ email: DEMO_CREDENTIALS.email, password: 'nope' }),
    ).rejects.toThrow();
  });

  it('registers new users and prevents duplicates (case-insensitive)', async () => {
    const session = await authService.register({
      name: 'Ada',
      email: 'ada@example.com',
      password: 'Password1',
    });
    expect(session.user.name).toBe('Ada');
    await expect(
      authService.register({ name: 'Ada', email: 'ADA@example.com', password: 'Password1' }),
    ).rejects.toThrow();
  });
});

describe('authStore', () => {
  beforeEach(() => useAuthStore.setState({ user: null, token: null }));

  it('logs in and out', async () => {
    await useAuthStore.getState().login(DEMO_CREDENTIALS);
    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(true);
    useAuthStore.getState().logout();
    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(false);
  });

  it('updates the profile', async () => {
    await useAuthStore.getState().login(DEMO_CREDENTIALS);
    await useAuthStore.getState().updateProfile({ name: 'Renamed' });
    expect(useAuthStore.getState().user?.name).toBe('Renamed');
  });
});

describe('resolveTheme', () => {
  it('honours explicit modes and follows the OS in system mode', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });
});

describe('utilityService.search', () => {
  it('finds justify utilities with prefix matches first', async () => {
    const results = await utilityService.search('justify');
    const names = results.map((u) => u.className);
    expect(names).toEqual(
      expect.arrayContaining(['justify-start', 'justify-center', 'justify-between']),
    );
    expect(names[0].startsWith('justify')).toBe(true);
  });

  it('filters by category', async () => {
    const results = await utilityService.search('', 'Grid');
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((u) => u.category === 'Grid')).toBe(true);
  });

  it('returns nothing for unknown terms', async () => {
    expect(await utilityService.search('zzzz-not-a-class')).toEqual([]);
  });
});
