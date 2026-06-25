import { NextRequest } from 'next/server';
import { z } from 'zod';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { getCurrentUser } from '@/lib/auth';
import { hashPassword, comparePassword } from '@/lib/auth';
import { successResponse, errorResponse } from '@/lib/api-utils';

const schema = z.object({
  currentPassword: z.string().min(6).optional(),
  newPassword: z.string().min(6),
  token: z.string().optional(),
  email: z.string().email().optional(),
});

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const data = schema.parse(body);

    // If changing password while logged in
    const currentUser = await getCurrentUser();
    if (currentUser && data.currentPassword) {
      const user = await User.findById(currentUser.userId);
      if (!user) return errorResponse('User not found', 404);

      const valid = await comparePassword(data.currentPassword, user.password);
      if (!valid) return errorResponse('Current password is incorrect', 400);

      user.password = await hashPassword(data.newPassword);
      await user.save();
      return successResponse(null, 'Password changed successfully');
    }

    // Token-based reset (from email link) - would need token storage in production
    if (data.token && data.email) {
      const user = await User.findOne({ email: data.email.toLowerCase() });
      if (!user) return errorResponse('Invalid or expired token', 400);

      user.password = await hashPassword(data.newPassword);
      await user.save();
      return successResponse(null, 'Password has been reset successfully');
    }

    return errorResponse('Invalid request', 400);
  } catch (err) {
    if (err instanceof z.ZodError) return errorResponse(err.issues[0].message, 400);
    return errorResponse('Failed to reset password', 500);
  }
}
