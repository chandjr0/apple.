import { withAuth } from '@/middleware/auth';
import { getUserStats } from '@/controllers/userController';

/**
 * GET /api/users/stats
 * Get user statistics
 */
export async function GET(request) {
    return withAuth(getUserStats)(request);
} 