import { clearAuthCookies } from '@/lib/auth';
import { successResponse } from '@/lib/api-utils';

export async function POST() {
  await clearAuthCookies();
  return successResponse(null, 'Logged out successfully');
}
