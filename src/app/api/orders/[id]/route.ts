import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { successResponse, errorResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse('Unauthorized', 401);
    await connectDB();
    const { id } = await params;
    const order = await Order.findById(id).populate('user', 'name email').lean();
    if (!order) return errorResponse('Order not found', 404);
    if (user.role !== 'admin' && order.user._id.toString() !== user.userId) return errorResponse('Unauthorized', 403);
    return successResponse(order);
  } catch {
    return errorResponse('Failed to fetch order', 500);
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'admin') return errorResponse('Unauthorized', 403);
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const order = await Order.findByIdAndUpdate(id, body, { new: true });
    if (!order) return errorResponse('Order not found', 404);
    return successResponse(order, 'Order updated');
  } catch {
    return errorResponse('Failed to update order', 500);
  }
}
