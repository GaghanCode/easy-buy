import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { successResponse, errorResponse, paginatedResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';
import { z } from 'zod';

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse('Unauthorized', 401);

    await connectDB();
    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 10;
    const status = searchParams.get('status');

    const filter: Record<string, unknown> = {};
    if (user.role !== 'admin') filter.user = user.userId;
    if (status) filter.orderStatus = status;

    const [orders, total] = await Promise.all([
      Order.find(filter).populate('user', 'name email').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Order.countDocuments(filter),
    ]);

    return paginatedResponse(orders, total, page, limit);
  } catch {
    return errorResponse('Failed to fetch orders', 500);
  }
}

const orderSchema = z.object({
  items: z.array(z.object({
    product: z.string(),
    name: z.string(),
    price: z.number(),
    quantity: z.number(),
    image: z.string(),
  })),
  totalAmount: z.number(),
  shippingAddress: z.object({
    fullName: z.string(),
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zipCode: z.string(),
    country: z.string(),
  }),
  paymentIntentId: z.string().optional(),
  paymentStatus: z.enum(['pending', 'paid', 'failed', 'refunded']).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse('Unauthorized', 401);

    await connectDB();
    const body = await req.json();
    const data = orderSchema.parse(body);

    // Check stock availability and deduct inventory
    for (const item of data.items) {
      const product = await Product.findById(item.product);
      if (!product) return errorResponse(`Product not found: ${item.name}`, 404);
      if (product.stock < item.quantity) {
        return errorResponse(`Insufficient stock for "${item.name}". Available: ${product.stock}`, 400);
      }
    }

    // Deduct stock for each item
    for (const item of data.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    const order = await Order.create({ ...data, user: user.userId });
    return successResponse(order, 'Order created', 201);
  } catch (err) {
    if (err instanceof z.ZodError) return errorResponse(err.issues[0].message, 400);
    return errorResponse('Failed to create order', 500);
  }
}
