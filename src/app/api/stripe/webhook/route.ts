import { NextRequest } from 'next/server';
import { successResponse } from '@/lib/api-utils';

export async function POST(req: NextRequest) {
  // Stripe webhook handler
  // In production: verify signature, handle events
  const body = await req.text();
  void body;

  return successResponse(null, 'Webhook received');
}
