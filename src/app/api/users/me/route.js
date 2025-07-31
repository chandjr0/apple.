import { withAuth } from '@/middleware/auth';
import { getProfile } from '@/controllers/authController';

/**
 * GET /api/users/me
 * Get current user profile
 */
export async function GET(request) {
    return withAuth(getProfile)(request);
} 