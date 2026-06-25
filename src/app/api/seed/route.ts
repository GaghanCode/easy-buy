import { successResponse, errorResponse } from '@/lib/api-utils';
import { getCurrentUser } from '@/lib/auth';

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== 'admin') return errorResponse('Unauthorized - Admin only', 403);

    // Dynamic import to avoid bundling seed in client
    const { exec } = await import('child_process');
    const { promisify } = await import('util');
    const execAsync = promisify(exec);

    const { stdout, stderr } = await execAsync('npx tsx src/lib/seed.ts', {
      cwd: process.cwd(),
      timeout: 60000,
    });

    if (stderr) console.error('Seed stderr:', stderr);

    return successResponse({ output: stdout }, 'Seed completed');
  } catch (err) {
    return errorResponse('Seed failed: ' + (err instanceof Error ? err.message : 'Unknown error'), 500);
  }
}
