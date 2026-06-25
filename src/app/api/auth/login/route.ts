import { NextRequest } from 'next/server';
import { z } from 'zod';
import connectDB, { isMongoAvailable } from '@/lib/mongodb';
import User from '@/models/User';
import { FallbackStore } from '@/lib/fallback-store';
import { comparePassword, signAccessToken, signRefreshToken, setAuthCookies } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api-utils';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    const useFallback = !isMongoAvailable();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let user: any;

    if (!useFallback) {
      // ─── MongoDB path ───
      await connectDB();
      user = await User.findOne({ email: data.email.toLowerCase() });
    } else {
      // ─── In-memory fallback path ───
      console.log('[Login] Using in-memory fallback (MongoDB not available)');
      await FallbackStore.init();
      user = FallbackStore.findByEmail(data.email);
    }

    if (!user) {
      console.log(`[Login] No user found for email: ${data.email}`);
      return errorResponse('Invalid credentials', 401);
    }

    console.log(`[Login] Found user: ${user.email} (${useFallback ? 'fallback' : 'mongodb'})`);
    const valid = await comparePassword(data.password, user.password);
    if (!valid) {
      console.log(`[Login] Invalid password for: ${user.email}`);
      return errorResponse('Invalid credentials', 401);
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
    return successResponse(userData, 'Login successful');
  } catch (err) {
    if (err instanceof z.ZodError) return errorResponse(err.issues[0].message, 400);
    console.error('[Login] Error:', err instanceof Error ? err.message : err);
    return errorResponse('Login failed: ' + (err instanceof Error ? err.message : 'Unknown error'), 500);
  }
}
