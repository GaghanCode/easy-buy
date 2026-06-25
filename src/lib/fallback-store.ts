/**
 * In-memory fallback store for when MongoDB is not available.
 * Uses globalThis to persist across HMR reloads in development.
 * Data is lost only when the server process fully restarts.
 */

import { randomUUID } from 'crypto';

interface FallbackUser {
  _id: string;
  name: string;
  email: string;
  password: string; // hashed
  role: 'user' | 'admin';
  avatar: string;
  addresses: unknown[];
  isVerified: boolean;
  refreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
  toJSON: () => Record<string, unknown>;
}

// ─── Persist across HMR using globalThis ───
declare global {
  // eslint-disable-next-line no-var
  var __fallbackUsers: FallbackUser[] | undefined;
  // eslint-disable-next-line no-var
  var __fallbackSeeded: boolean | undefined;
}

function getUsers(): FallbackUser[] {
  if (!globalThis.__fallbackUsers) {
    globalThis.__fallbackUsers = [];
  }
  return globalThis.__fallbackUsers;
}

function createUserObj(data: {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
}): FallbackUser {
  const now = new Date();
  const user: FallbackUser = {
    _id: randomUUID().replace(/-/g, '').slice(0, 24),
    name: data.name,
    email: data.email.toLowerCase(),
    password: data.password,
    role: data.role || 'user',
    avatar: '',
    addresses: [],
    isVerified: true,
    createdAt: now,
    updatedAt: now,
    toJSON() {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _p, refreshToken: _r, toJSON: _t, ...rest } = this;
      return rest as Record<string, unknown>;
    },
  };
  return user;
}

async function seedAdmin() {
  if (globalThis.__fallbackSeeded) return;
  globalThis.__fallbackSeeded = true;

  const users = getUsers();
  try {
    const bcrypt = await import('bcryptjs');
    const hashed = await bcrypt.default.hash('admin123', 12);
    users.push(createUserObj({
      name: 'Admin',
      email: 'admin@store.com',
      password: hashed,
      role: 'admin',
    }));
    console.log('[FallbackStore] Seeded admin user (admin@store.com / admin123)');
  } catch (e) {
    console.error('[FallbackStore] Failed to seed admin:', e);
  }
}

export const FallbackStore = {
  async init() {
    await seedAdmin();
  },

  findByEmail(email: string): FallbackUser | undefined {
    return getUsers().find((u) => u.email === email.toLowerCase());
  },

  findById(id: string): FallbackUser | undefined {
    return getUsers().find((u) => u._id === id);
  },

  create(data: { name: string; email: string; password: string }): FallbackUser {
    const user = createUserObj(data);
    getUsers().push(user);
    console.log(`[FallbackStore] Created user: ${user.email} (total: ${getUsers().length})`);
    return user;
  },

  save(user: FallbackUser): FallbackUser {
    const users = getUsers();
    const idx = users.findIndex((u) => u._id === user._id);
    if (idx !== -1) {
      user.updatedAt = new Date();
      users[idx] = user;
    }
    return user;
  },

  count(): number {
    return getUsers().length;
  },
};
