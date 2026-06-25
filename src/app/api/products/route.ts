import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { successResponse, errorResponse, paginatedResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';
import { z } from 'zod';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const minPrice = Number(searchParams.get('minPrice')) || 0;
    const maxPrice = Number(searchParams.get('maxPrice')) || 99999;
    const sort = searchParams.get('sort') || '-createdAt';
    const page = Number(searchParams.get('page')) || 1;
    const limit = Number(searchParams.get('limit')) || 12;
    const featured = searchParams.get('featured');

    const filter: Record<string, unknown> = { isActive: true };
    if (search) filter.$text = { $search: search };
    if (category) filter.category = category;
    if (minPrice || maxPrice < 99999) filter.price = { $gte: minPrice, $lte: maxPrice };
    if (featured === 'true') filter.featured = true;

    const sortObj: Record<string, 1 | -1> = {};
    const sortField = sort.startsWith('-') ? sort.slice(1) : sort;
    sortObj[sortField] = sort.startsWith('-') ? -1 : 1;

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortObj).skip((page - 1) * limit).limit(limit).lean(),
      Product.countDocuments(filter),
    ]);

    return paginatedResponse(products, total, page, limit);
  } catch {
    return errorResponse('Failed to fetch products', 500);
  }
}

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  price: z.number().positive(),
  comparePrice: z.number().positive().optional(),
  images: z.array(z.string()).optional(),
  category: z.string().min(1),
  stock: z.number().int().min(0),
  featured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'admin') return errorResponse('Unauthorized', 403);

    await connectDB();
    const body = await req.json();
    const data = productSchema.parse(body);
    const product = await Product.create(data);
    return successResponse(product, 'Product created', 201);
  } catch (err) {
    if (err instanceof z.ZodError) return errorResponse(err.issues[0].message, 400);
    return errorResponse('Failed to create product', 500);
  }
}
