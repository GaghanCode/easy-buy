import { NextRequest } from 'next/server';
import Stripe from 'stripe';
import { successResponse, errorResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse('Unauthorized', 401);

    const { amount, currency = 'usd' } = await req.json();
    if (!amount || amount <= 0) return errorResponse('Invalid amount', 400);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency,
      automatic_payment_methods: { enabled: true },
      metadata: { userId: user.userId },
    });

    return successResponse({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Payment failed';
    return errorResponse(message, 500);
  }
}
