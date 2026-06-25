import { clearAuthCookies, getAccessToken, verifyAccessToken, getRefreshToken, verifyRefreshToken, signAccessToken, setAuthCookies } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api-utils';
import connectDB, { isMongoAvailable } from '@/lib/mongodb';
import User from '@/models/User';
import { FallbackStore } from '@/lib/fallback-store';

export async function POST() {
  try {
    await clearAuthCookies();
    return successResponse(null, 'Logged out successfully');
  } catch {
    return errorResponse('Logout failed', 500);
  }
}

export async function GET() {
  try {
    const useFallback = !isMongoAvailable();

    // Try access token first
    const token = await getAccessToken();
    if (token) {
      try {
        const { userId } = verifyAccessToken(token);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let user: any;
        if (!useFallback) {
          await connectDB();
          user = await User.findById(userId);
        } else {
          await FallbackStore.init();
          user = FallbackStore.findById(userId);
        }
        if (user) {
          const userData = typeof user.toJSON === 'function' ? user.toJSON() : { ...user, password: undefined, refreshToken: undefined };
          return successResponse(userData);
        }
      } catch { /* token expired */ }
    }

    // Try refresh token
    const refresh = await getRefreshToken();
    if (refresh) {
      try {
        const { userId } = verifyRefreshToken(refresh);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let user: any;
        if (!useFallback) {
          await connectDB();
          user = await User.findById(userId);
        } else {
          await FallbackStore.init();
          user = FallbackStore.findById(userId);
        }
        if (user && user.refreshToken === refresh) {
          const userIdStr = user._id?.toString() || user._id;
          const userRole = user.role || 'user';
          const newAccess = signAccessToken({ userId: userIdStr, role: userRole });
          await setAuthCookies(newAccess, refresh);
          const userData = typeof user.toJSON === 'function' ? user.toJSON() : { ...user, password: undefined, refreshToken: undefined };
          return successResponse(userData);
        }
      } catch { /* refresh expired */ }
    }

    return errorResponse('Not authenticated', 401);
  } catch (err) {
    console.error('[Auth/me] Error:', err instanceof Error ? err.message : err);
    return errorResponse('Auth check failed', 500);
  }
}
