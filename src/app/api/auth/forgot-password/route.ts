import { NextRequest } from 'next/server';
import { successResponse } from '@/lib/api-utils';

export async function POST(_req: NextRequest) {
  // In production, send email with reset token
  return successResponse(null, 'If the email exists, a reset link has been sent');
}
