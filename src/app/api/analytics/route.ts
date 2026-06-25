import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import User from '@/models/User';
import Product from '@/models/Product';
import { successResponse, errorResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';

export async function GET(_req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'admin') return errorResponse('Unauthorized', 403);

    await connectDB();

    const [totalRevenue, totalOrders, totalUsers, totalProducts] = await Promise.all([
      Order.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
      Order.countDocuments(),
      User.countDocuments(),
      Product.countDocuments({ isActive: true }),
    ]);

    const revenue = totalRevenue[0]?.total || 0;

    // Monthly revenue for last 12 months
    const monthlyRevenue = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, revenue: { $sum: '$totalAmount' }, orders: { $sum: 1 } } },
      { $sort: { _id: -1 } },
      { $limit: 12 },
    ]);

    // Top products
    const topProducts = await Order.aggregate([
      { $unwind: '$items' },
      { $group: { _id: '$items.name', totalSold: { $sum: '$items.quantity' }, revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } } } },
      { $sort: { revenue: -1 } },
      { $limit: 5 },
    ]);

    return successResponse({
      stats: { totalRevenue: revenue, totalOrders, totalUsers, totalProducts },
      monthlyRevenue: monthlyRevenue.reverse(),
      topProducts,
    });
  } catch {
    return errorResponse('Failed to fetch analytics', 500);
  }
}
