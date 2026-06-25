import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { successResponse, errorResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return errorResponse('Unauthorized', 401);

    await connectDB();
    const { id } = await params;

    // Allow self-update or admin update
    const isSelf = currentUser.userId === id;
    const isAdmin = currentUser.role === 'admin';
    if (!isSelf && !isAdmin) return errorResponse('Forbidden', 403);

    const body = await req.json();

    // Non-admin users can't change their own role
    if (!isAdmin && body.role) {
      delete body.role;
    }
    // Prevent password changes through this endpoint
    delete body.password;
    delete body.refreshToken;

    const updated = await User.findByIdAndUpdate(id, body, { new: true }).select('-password -refreshToken');
    if (!updated) return errorResponse('User not found', 404);

    return successResponse(updated, 'User updated');
  } catch {
    return errorResponse('Failed to update user', 500);
  }
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return errorResponse('Unauthorized', 401);

    await connectDB();
    const { id } = await params;

    const isSelf = currentUser.userId === id;
    const isAdmin = currentUser.role === 'admin';
    if (!isSelf && !isAdmin) return errorResponse('Forbidden', 403);

    const user = await User.findById(id).select('-password -refreshToken');
    if (!user) return errorResponse('User not found', 404);

    return successResponse(user);
  } catch {
    return errorResponse('Failed to fetch user', 500);
  }
}
