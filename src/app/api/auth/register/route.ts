import { NextRequest } from 'next/server';
import { z } from 'zod';
import connectDB, { isMongoAvailable } from '@/lib/mongodb';
import User from '@/models/User';
import { FallbackStore } from '@/lib/fallback-store';
import { hashPassword, signAccessToken, signRefreshToken, setAuthCookies } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api-utils';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const hashed = await hashPassword(data.password);
    const useFallback = !isMongoAvailable();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let user: any;

    if (!useFallback) {
      // ─── MongoDB path ───
      await connectDB();
      const existing = await User.findOne({ email: data.email.toLowerCase() });
      if (existing) return errorResponse('Email already registered', 409);
      user = await User.create({ ...data, password: hashed });
    } else {
      // ─── In-memory fallback path ───
      console.log('[Register] Using in-memory fallback (MongoDB not available)');
      await FallbackStore.init();
      const existing = FallbackStore.findByEmail(data.email);
      if (existing) return errorResponse('Email already registered', 409);
      user = FallbackStore.create({ name: data.name, email: data.email, password: hashed });
    }

    const userId = user._id?.toString() || user._id;
    const userRole = user.role || 'user';

    const accessToken = signAccessToken({ userId, role: userRole });
    const refreshToken = signRefreshToken({ userId });

    // Save refresh token
    if (!useFallback) {
      user.refreshToken = refreshToken;
      await user.save();
    } else {
      user.refreshToken = refreshToken;
      FallbackStore.save(user);
    }

    await setAuthCookies(accessToken, refreshToken);

    const userData = typeof user.toJSON === 'function' ? user.toJSON() : { ...user, password: undefined, refreshToken: undefined };
    return successResponse(userData, 'Registration successful', 201);
  } catch (err) {
    if (err instanceof z.ZodError) return errorResponse(err.issues[0].message, 400);
    console.error('[Register] Error:', err instanceof Error ? err.message : err);
    return errorResponse('Registration failed: ' + (err instanceof Error ? err.message : 'Unknown error'), 500);
  }
}
