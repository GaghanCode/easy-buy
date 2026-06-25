import { NextRequest } from 'next/server';
import connectDB, { isMongoAvailable } from '@/lib/mongodb';
import User from '@/models/User';
import { FallbackStore } from '@/lib/fallback-store';
import { getRefreshToken, verifyRefreshToken, signAccessToken, signRefreshToken, setAuthCookies } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api-utils';

export async function POST(_req: NextRequest) {
  try {
    const refresh = await getRefreshToken();
    if (!refresh) return errorResponse('No refresh token', 401);

    const { userId } = verifyRefreshToken(refresh);
    const useFallback = !isMongoAvailable();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let user: any;

    if (!useFallback) {
      await connectDB();
      user = await User.findById(userId);
    } else {
      await FallbackStore.init();
      user = FallbackStore.findById(userId);
    }

    if (!user || user.refreshToken !== refresh) return errorResponse('Invalid refresh token', 401);

    const userIdStr = user._id?.toString() || user._id;
    const userRole = user.role || 'user';

    const newAccess = signAccessToken({ userId: userIdStr, role: userRole });
    const newRefresh = signRefreshToken({ userId: userIdStr });

    if (!useFallback) {
      user.refreshToken = newRefresh;
      await user.save();
    } else {
      user.refreshToken = newRefresh;
      FallbackStore.save(user);
    }

    await setAuthCookies(newAccess, newRefresh);

    const userData = typeof user.toJSON === 'function' ? user.toJSON() : { ...user, password: undefined, refreshToken: undefined };
    return successResponse(userData);
  } catch {
    return errorResponse('Token refresh failed', 401);
  }
}
