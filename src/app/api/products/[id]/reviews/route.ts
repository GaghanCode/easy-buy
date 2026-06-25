import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import Review from '@/models/Review';
import { successResponse, errorResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');
    if (!productId) return errorResponse('Product ID required', 400);
    const reviews = await Review.find({ product: productId }).populate('user', 'name avatar').sort({ createdAt: -1 }).lean();
    return successResponse(reviews);
  } catch {
    return errorResponse('Failed to fetch reviews', 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse('Unauthorized', 401);
    await connectDB();
    const body = await req.json();
    const existing = await Review.findOne({ user: user.userId, product: body.product });
    if (existing) return errorResponse('You already reviewed this product', 409);
    const review = await Review.create({ ...body, user: user.userId });
    // Update product rating
    await (Review as unknown as { calcAverageRating: (id: string) => Promise<void> }).calcAverageRating(body.product);
    return successResponse(review, 'Review added', 201);
  } catch {
    return errorResponse('Failed to create review', 500);
  }
}
