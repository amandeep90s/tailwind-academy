import { STORAGE_KEYS } from '@/constants/app';
import type { AuthSession, Credentials, RegisterPayload, User } from '@/types';
import { createId } from '@/utils/id';
import { ApiError } from './httpClient';
import { delay } from './repository';

/**
 * Mock authentication service. Users are stored in localStorage with SHA-256 hashed passwords.
 * Replace with real endpoints (POST /auth/login …) when a backend is available — the
 * interface stays the same, so stores and components do not change.
 */

interface StoredUser extends User {
  passwordHash: string;
}

const AVATAR_COLORS = [
  'bg-sky-600',
  'bg-indigo-600',
  'bg-emerald-600',
  'bg-violet-600',
  'bg-rose-600',
];

export const DEMO_CREDENTIALS = { email: 'demo@tailwind.academy', password: 'Tailwind123' };

async function hash(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function readUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) ?? '[]') as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function toPublicUser({ passwordHash: _passwordHash, ...user }: StoredUser): User {
  return user;
}

async function ensureDemoUser() {
  const users = readUsers();
  if (users.some((u) => u.email === DEMO_CREDENTIALS.email)) return;
  users.push({
    id: 'user_demo',
    name: 'Demo Learner',
    email: DEMO_CREDENTIALS.email,
    bio: 'Exploring Tailwind CSS one utility at a time.',
    avatarColor: 'bg-sky-600',
    createdAt: new Date().toISOString(),
    passwordHash: await hash(DEMO_CREDENTIALS.password),
  });
  writeUsers(users);
}

const sessionFor = (user: StoredUser): AuthSession => ({
  user: toPublicUser(user),
  token: `mock.${btoa(user.id)}.${Date.now()}`,
});

export const authService = {
  async login({ email, password }: Credentials): Promise<AuthSession> {
    await ensureDemoUser();
    await delay();
    const user = readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.passwordHash !== (await hash(password))) {
      throw new ApiError('Invalid email or password', 401);
    }
    return sessionFor(user);
  },

  async register({ name, email, password }: RegisterPayload): Promise<AuthSession> {
    await ensureDemoUser();
    await delay();
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new ApiError('An account with this email already exists', 409);
    }
    const user: StoredUser = {
      id: createId('user'),
      name,
      email,
      avatarColor: AVATAR_COLORS[users.length % AVATAR_COLORS.length],
      createdAt: new Date().toISOString(),
      passwordHash: await hash(password),
    };
    writeUsers([...users, user]);
    return sessionFor(user);
  },

  /** Always resolves to avoid leaking which emails are registered. */
  async requestPasswordReset(email: string): Promise<{ email: string }> {
    await delay();
    return { email };
  },

  async updateProfile(
    id: string,
    patch: Partial<Pick<User, 'name' | 'email' | 'bio'>>,
  ): Promise<User> {
    await delay();
    const users = readUsers();
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) throw new ApiError('User not found', 404);
    if (
      patch.email &&
      users.some((u, i) => i !== index && u.email.toLowerCase() === patch.email!.toLowerCase())
    ) {
      throw new ApiError('Email is already in use', 409);
    }
    users[index] = { ...users[index], ...patch };
    writeUsers(users);
    return toPublicUser(users[index]);
  },
};
